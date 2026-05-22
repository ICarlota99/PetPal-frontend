const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
  }
}

function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("petpal_token");
}

export function setToken(token: string) {
  localStorage.setItem("petpal_token", token);
}

export function clearToken() {
  localStorage.removeItem("petpal_token");
}

async function request<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    ...(options.headers as Record<string, string>),
  };

  if (!(options.body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_URL}${path}`, { ...options, headers }).catch(() => {
    throw new ApiError(
      "Cannot reach the API. Is the backend running on http://localhost:8000?",
      0,
    );
  });

  if (res.status === 204) {
    return undefined as T;
  }

  let data: Record<string, unknown> = {};
  try {
    data = await res.json();
  } catch {
    if (!res.ok) {
      throw new ApiError(`Request failed (${res.status})`, res.status);
    }
  }

  if (!res.ok) {
    const detail = data.detail;
    const message =
      typeof detail === "string"
        ? detail
        : Array.isArray(detail)
          ? detail.map((d: { msg?: string }) => d.msg).join(", ")
          : "Request failed";
    throw new ApiError(message, res.status);
  }

  return data as T;
}

export const api = {
  register: (body: { username: string; email: string; password: string }) =>
    request<{ access_token: string }>("/auth/register", {
      method: "POST",
      body: JSON.stringify(body),
    }),

  login: (body: { email: string; password: string }) =>
    request<{ access_token: string }>("/auth/login", {
      method: "POST",
      body: JSON.stringify(body),
    }),

  me: () => request<import("@/types").User>("/auth/me"),

  getSpecies: () => request<import("@/types").Species[]>("/species"),

  getBreeds: (speciesId: number) =>
    request<import("@/types").Breed[]>(`/species/${speciesId}/breeds`),

  getPets: () => request<import("@/types").Pet[]>("/pets"),

  getPet: (id: number) => request<import("@/types").Pet>(`/pets/${id}`),

  createPet: (formData: FormData) =>
    request<import("@/types").Pet>("/pets", { method: "POST", body: formData }),

  deletePet: (id: number) =>
    request<void>(`/pets/${id}`, { method: "DELETE" }),

  getPhotos: (petId: number) =>
    request<import("@/types").Photo[]>(`/pets/${petId}/photos`),

  uploadPhoto: (petId: number, formData: FormData) =>
    request<import("@/types").Photo>(`/pets/${petId}/photos`, {
      method: "POST",
      body: formData,
    }),

  deletePhoto: (petId: number, photoId: number) =>
    request<void>(`/pets/${petId}/photos/${photoId}`, { method: "DELETE" }),

  getLogs: (petId: number) =>
    request<import("@/types").LogEntry[]>(`/pets/${petId}/logs`),

  createLog: (petId: number, body: object) =>
    request<import("@/types").LogEntry>(`/pets/${petId}/logs`, {
      method: "POST",
      body: JSON.stringify(body),
    }),

  deleteLog: (petId: number, logId: number) =>
    request<void>(`/pets/${petId}/logs/${logId}`, { method: "DELETE" }),

  getTracker: <T>(petId: number, type: string) =>
    request<T[]>(`/pets/${petId}/trackers/${type}`),

  addWeight: (petId: number, body: object) =>
    request(`/pets/${petId}/trackers/weight`, {
      method: "POST",
      body: JSON.stringify(body),
    }),

  addVaccine: (petId: number, body: object) =>
    request(`/pets/${petId}/trackers/vaccine`, {
      method: "POST",
      body: JSON.stringify(body),
    }),

  addDeworming: (petId: number, type: string, body: object) =>
    request(`/pets/${petId}/trackers/${type}`, {
      method: "POST",
      body: JSON.stringify(body),
    }),

  addMedication: (petId: number, body: object) =>
    request(`/pets/${petId}/trackers/medication`, {
      method: "POST",
      body: JSON.stringify(body),
    }),

  deleteTracker: (petId: number, type: string, entryId: number) =>
    request<void>(`/pets/${petId}/trackers/${type}/${entryId}`, {
      method: "DELETE",
    }),

  getWeightChart: (petId: number, month?: number, year?: number) => {
    const params = new URLSearchParams();
    if (month) params.set("month", String(month));
    if (year) params.set("year", String(year));
    const qs = params.toString();
    return request<import("@/types").WeightChart>(
      `/pets/${petId}/trackers/weight/chart${qs ? `?${qs}` : ""}`,
    );
  },
};
