"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { PetCard } from "@/components/PetCard";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { api } from "@/lib/api";
import type { Pet } from "@/types";

export default function DashboardPage() {
  const [pets, setPets] = useState<Pet[]>([]);

  useEffect(() => {
    api.getPets().then(setPets).catch(console.error);
  }, []);

  return (
    <ProtectedRoute>
      <Navbar pets={pets} />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="font-display text-3xl font-bold">My Pets</h1>
          <Link href="/pets/new" className="btn-primary">
            + Add Pet
          </Link>
        </div>
        {pets.length === 0 ? (
          <div className="card text-center">
            <p className="mb-4">No pets yet. Add your first companion!</p>
            <Link href="/pets/new" className="btn-primary inline-block">
              Add Pet
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pets.map((pet) => (
              <PetCard key={pet.id} pet={pet} />
            ))}
          </div>
        )}
      </main>
    </ProtectedRoute>
  );
}
