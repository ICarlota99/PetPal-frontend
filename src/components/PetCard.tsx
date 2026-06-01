import Image from "next/image";
import Link from "next/link";
import type { Pet } from "@/types";

export function PetCard({ pet }: { pet: Pet }) {
  return (
    <Link
      href={`/pets/${pet.id}`}
      className="group overflow-hidden rounded-xl border border-primary/20 bg-white shadow-sm transition hover:shadow-md dark:border-primary-dark dark:bg-dark"
    >
      <div className="relative h-48 bg-secondary">
        {pet.pet_profile_photo ? (
          <Image
            src={pet.pet_profile_photo}
            alt={pet.name}
            fill
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-5xl">🐾</div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-display text-xl font-semibold group-hover:text-primary-dark">
          {pet.name}
        </h3>
        <p className="text-sm opacity-70">
          {pet.species_name}
          {pet.breed_name ? ` · ${pet.breed_name}` : ""}
        </p>
        {pet.age !== null && (
          <p className="mt-1 text-sm">{pet.age} years old</p>
        )}
      </div>
    </Link>
  );
}
