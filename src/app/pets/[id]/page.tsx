"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { api } from "@/lib/api";
import type { Pet } from "@/types";

export default function PetDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [pet, setPet] = useState<Pet | null>(null);
  const [pets, setPets] = useState<Pet[]>([]);

  useEffect(() => {
    const petId = Number(id);
    api.getPet(petId).then(setPet).catch(() => router.push("/dashboard"));
    api.getPets().then(setPets);
  }, [id, router]);

  async function handleDelete() {
    if (!pet || !confirm(`Delete ${pet.name}?`)) return;
    await api.deletePet(pet.id);
    router.push("/dashboard");
  }

  if (!pet) {
    return (
      <ProtectedRoute>
        <div className="flex min-h-screen items-center justify-center">Loading...</div>
      </ProtectedRoute>
    );
  }

  const sections = [
    { href: `/pets/${pet.id}/gallery`, label: "Gallery", icon: "📸" },
    { href: `/pets/${pet.id}/trackers`, label: "Health Trackers", icon: "🏥" },
    { href: `/pets/${pet.id}/logs`, label: "Journal", icon: "📝" },
  ];

  return (
    <ProtectedRoute>
      <Navbar pets={pets} />
      <main className="mx-auto max-w-4xl px-4 py-8">
        <div className="card flex flex-col gap-6 sm:flex-row">
          <div className="relative mx-auto h-48 w-48 shrink-0 overflow-hidden rounded-full bg-secondary">
            {pet.pet_profile_photo ? (
              <Image src={pet.pet_profile_photo} alt={pet.name} fill className="object-cover" />
            ) : (
              <div className="flex h-full items-center justify-center text-5xl">🐾</div>
            )}
          </div>
          <div className="flex-1">
            <h1 className="font-display text-3xl font-bold">{pet.name}</h1>
            <p className="mt-1 opacity-70">
              {pet.species_name}
              {pet.breed_name ? ` · ${pet.breed_name}` : ""}
              {pet.age !== null ? ` · ${pet.age} years` : ""}
            </p>
            <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
              <div><dt className="font-semibold">Sex</dt><dd>{pet.sex === "M" ? "Male" : "Female"}</dd></div>
              <div><dt className="font-semibold">Sterilized</dt><dd>{pet.sterilized ? "Yes" : "No"}</dd></div>
              {pet.birth_date && <div><dt className="font-semibold">Birth</dt><dd>{pet.birth_date}</dd></div>}
              {pet.adoption_date && <div><dt className="font-semibold">Adoption</dt><dd>{pet.adoption_date}</dd></div>}
              {pet.microchip_number && <div><dt className="font-semibold">Microchip</dt><dd>{pet.microchip_number}</dd></div>}
            </dl>
            <button onClick={handleDelete} className="mt-4 text-sm text-red-600 hover:underline">
              Delete pet
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {sections.map((s) => (
            <Link key={s.href} href={s.href} className="card text-center transition hover:shadow-md">
              <span className="text-3xl">{s.icon}</span>
              <p className="mt-2 font-display text-lg font-semibold">{s.label}</p>
            </Link>
          ))}
        </div>
      </main>
    </ProtectedRoute>
  );
}
