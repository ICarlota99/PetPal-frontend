"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import type { Pet } from "@/types";

export function Navbar({ pets = [] }: { pets?: Pet[] }) {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <nav className="sticky top-0 z-50 bg-primary-dark text-white shadow-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/dashboard" className="font-display text-2xl font-semibold">
          🐾 PetPal
        </Link>
        <div className="flex items-center gap-4 text-sm">
          <Link href="/dashboard" className="hover:underline">
            All Pets
          </Link>
          {pets.map((pet) => (
            <Link
              key={pet.id}
              href={`/pets/${pet.id}`}
              className="hidden hover:underline sm:inline"
            >
              {pet.name}
            </Link>
          ))}
          <span className="text-secondary">{user.username}</span>
          <button
            onClick={logout}
            className="rounded bg-white/10 px-3 py-1 hover:bg-white/20"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
