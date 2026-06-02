"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { api, ApiError } from "@/lib/api";
import type { Breed, Species } from "@/types";

export default function NewPetPage() {
  const router = useRouter();
  const [species, setSpecies] = useState<Species[]>([]);
  const [breeds, setBreeds] = useState<Breed[]>([]);
  const [speciesId, setSpeciesId] = useState<number | "">("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [loadingSpecies, setLoadingSpecies] = useState(true);

  useEffect(() => {
    api.getSpecies()
      .then(setSpecies)
      .catch((err) =>
        setError(err instanceof ApiError ? err.message : "Failed to load species"),
      )
      .finally(() => setLoadingSpecies(false));
  }, []);

  useEffect(() => {
    if (speciesId) {
      api.getBreeds(speciesId).then(setBreeds);
    } else {
      setBreeds([]);
    }
  }, [speciesId]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const form = new FormData(e.currentTarget);

    // Empty file inputs break photo upload when Cloudinary is not configured
    const photo = form.get("photo");
    if (photo instanceof File && !photo.size) {
      form.delete("photo");
    }

    // Disabled breed select is not submitted by the browser
    if (!form.get("breed_id")) {
      form.delete("breed_id");
    }

    try {
      const pet = await api.createPet(form);
      router.push(`/pets/${pet.id}`);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to create pet");
    } finally {
      setLoading(false);
    }
  }

  return (
    <ProtectedRoute>
      <Navbar />
      <main className="mx-auto max-w-2xl px-4 py-8">
        <h1 className="font-display mb-6 text-3xl font-bold">Register New Pet</h1>
        <form onSubmit={handleSubmit} className="card space-y-4">
          {error && (
            <p className="rounded-lg bg-red-100 px-3 py-2 text-sm text-red-700 dark:bg-red-900/30 dark:text-red-300">
              {error}
            </p>
          )}
          <div>
            <label className="mb-1 block text-sm">Photo (optional)</label>
            <input name="photo" type="file" accept="image/*" />
            <p className="mt-1 text-xs opacity-70">
              Photo upload requires Cloudinary. Leave empty for local testing.
            </p>
          </div>
          <div>
            <label className="mb-1 block text-sm">Name *</label>
            <input name="name" required />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm">Birth Date</label>
              <input name="birth_date" type="date" />
            </div>
            <div>
              <label className="mb-1 block text-sm">Adoption Date</label>
              <input name="adoption_date" type="date" />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-sm">Sex *</label>
            <select name="sex" required defaultValue="">
              <option value="" disabled>Select</option>
              <option value="M">Male</option>
              <option value="F">Female</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm">Species *</label>
            <select
              name="species_id"
              required
              value={speciesId}
              disabled={loadingSpecies || species.length === 0}
              onChange={(e) => setSpeciesId(Number(e.target.value))}
            >
              <option value="" disabled>
                {loadingSpecies ? "Loading species..." : "Select species"}
              </option>
              {species.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm">Breed</label>
            <select name="breed_id" disabled={!speciesId}>
              <option value="">Mixed / Unknown</option>
              {breeds.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>
          <label className="flex items-center gap-2">
            <input name="sterilized" type="checkbox" value="true" />
            Sterilized
          </label>
          <div>
            <label className="mb-1 block text-sm">Microchip</label>
            <input name="microchip_number" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm">Insurance Company</label>
              <input name="insurance_company" />
            </div>
            <div>
              <label className="mb-1 block text-sm">Insurance Number</label>
              <input name="insurance_number" />
            </div>
          </div>
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? "Saving..." : "Register Pet"}
          </button>
        </form>
      </main>
    </ProtectedRoute>
  );
}
