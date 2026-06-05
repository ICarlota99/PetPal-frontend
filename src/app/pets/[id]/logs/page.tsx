"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { api } from "@/lib/api";
import type { LogEntry, Pet } from "@/types";

export default function LogsPage() {
  const { id } = useParams<{ id: string }>();
  const petId = Number(id);
  const [pet, setPet] = useState<Pet | null>(null);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [showForm, setShowForm] = useState(false);

  function load() {
    api.getPet(petId).then(setPet);
    api.getLogs(petId).then(setLogs);
  }

  useEffect(() => { load(); }, [petId]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    await api.createLog(petId, {
      title: form.get("title") || null,
      content: form.get("content"),
      date_uploaded: form.get("date_uploaded"),
    });
    setShowForm(false);
    load();
  }

  async function handleDelete(logId: number) {
    if (!confirm("Delete this entry?")) return;
    await api.deleteLog(petId, logId);
    load();
  }

  return (
    <ProtectedRoute>
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <Link href={`/pets/${petId}`} className="text-sm text-primary-dark hover:underline">
              ← {pet?.name}
            </Link>
            <h1 className="font-display text-3xl font-bold">Journal</h1>
          </div>
          <button onClick={() => setShowForm(!showForm)} className="btn-primary">
            + New Entry
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} className="card mb-6 space-y-4">
            <input name="title" placeholder="Title (optional)" />
            <textarea name="content" rows={4} required placeholder="Write about your pet..." />
            <input name="date_uploaded" type="date" required defaultValue={new Date().toISOString().slice(0, 10)} />
            <button type="submit" className="btn-primary">Save Entry</button>
          </form>
        )}

        <div className="space-y-4">
          {logs.map((log) => (
            <article key={log.id} className="card">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="font-display text-xl font-semibold">
                    {log.title || "Untitled"}
                  </h2>
                  <p className="text-sm opacity-70">{log.date_uploaded}</p>
                </div>
                <button onClick={() => handleDelete(log.id)} className="text-sm text-red-600">
                  Delete
                </button>
              </div>
              <p className="mt-3 whitespace-pre-wrap">{log.content}</p>
            </article>
          ))}
        </div>
      </main>
    </ProtectedRoute>
  );
}
