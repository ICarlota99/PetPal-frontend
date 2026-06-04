"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { api } from "@/lib/api";
import type { Pet, Photo } from "@/types";

export default function GalleryPage() {
  const { id } = useParams<{ id: string }>();
  const petId = Number(id);
  const [pet, setPet] = useState<Pet | null>(null);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [showForm, setShowForm] = useState(false);

  function load() {
    api.getPet(petId).then(setPet);
    api.getPhotos(petId).then(setPhotos);
  }

  useEffect(() => { load(); }, [petId]);

  async function handleUpload(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    await api.uploadPhoto(petId, form);
    setShowForm(false);
    load();
  }

  async function handleDelete(photoId: number) {
    if (!confirm("Delete this photo?")) return;
    await api.deletePhoto(petId, photoId);
    load();
  }

  return (
    <ProtectedRoute>
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <Link href={`/pets/${petId}`} className="text-sm text-primary-dark hover:underline">
              ← {pet?.name}
            </Link>
            <h1 className="font-display text-3xl font-bold">Photo Gallery</h1>
          </div>
          <button onClick={() => setShowForm(!showForm)} className="btn-primary">
            + Upload
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleUpload} className="card mb-6 space-y-4">
            <input name="image" type="file" accept="image/*" required />
            <input name="title" placeholder="Title (optional)" />
            <input name="date_uploaded" type="date" required defaultValue={new Date().toISOString().slice(0, 10)} />
            <button type="submit" className="btn-primary">Upload Photo</button>
          </form>
        )}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo) => (
            <div key={photo.id} className="card overflow-hidden p-0">
              <div className="relative h-48">
                <Image src={photo.image_url} alt={photo.title || "Pet photo"} fill className="object-cover" />
              </div>
              <div className="p-3">
                <p className="font-semibold">{photo.title || "Untitled"}</p>
                <p className="text-sm opacity-70">{photo.date_uploaded}</p>
                <button onClick={() => handleDelete(photo.id)} className="mt-2 text-sm text-red-600">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </ProtectedRoute>
  );
}
