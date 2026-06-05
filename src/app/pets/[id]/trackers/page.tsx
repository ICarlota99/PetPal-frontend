"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Navbar } from "@/components/Navbar";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { api } from "@/lib/api";
import type { Pet, WeightChart, WeightEntry } from "@/types";

const TRACKERS = [
  { key: "weight", label: "Weight", fields: ["weight_in_kg", "date", "notes"] },
  { key: "vaccine", label: "Vaccines", fields: ["vaccine_name", "date", "next_dosis", "administered_by", "notes"] },
  { key: "internal_deworming", label: "Internal Deworming", fields: ["product_name", "date", "next_dosis", "notes"] },
  { key: "external_deworming", label: "External Deworming", fields: ["product_name", "date", "next_dosis", "notes"] },
  { key: "medication", label: "Medication", fields: ["product_name", "date", "next_dosis", "notes"] },
] as const;

export default function TrackersPage() {
  const { id } = useParams<{ id: string }>();
  const petId = Number(id);
  const [pet, setPet] = useState<Pet | null>(null);
  const [active, setActive] = useState<string>("weight");
  const [entries, setEntries] = useState<Record<string, unknown[]>>({});
  const [chart, setChart] = useState<WeightChart | null>(null);
  const [showForm, setShowForm] = useState(false);

  function loadEntries(type: string) {
    api.getTracker(petId, type).then((data) =>
      setEntries((prev) => ({ ...prev, [type]: data })),
    );
    if (type === "weight") {
      api.getWeightChart(petId).then(setChart);
    }
  }

  useEffect(() => {
    api.getPet(petId).then(setPet);
    TRACKERS.forEach((t) => loadEntries(t.key));
  }, [petId]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const body: Record<string, unknown> = {};
    form.forEach((value, key) => {
      if (value) body[key] = key === "weight_in_kg" ? Number(value) : value;
    });

    if (active === "weight") await api.addWeight(petId, body);
    else if (active === "vaccine") await api.addVaccine(petId, body);
    else if (active.includes("deworming")) await api.addDeworming(petId, active, body);
    else await api.addMedication(petId, body);

    setShowForm(false);
    loadEntries(active);
  }

  async function handleDelete(entryId: number) {
    if (!confirm("Delete this entry?")) return;
    await api.deleteTracker(petId, active, entryId);
    loadEntries(active);
  }

  const chartData = chart?.points
    .filter((p) => p.weight_in_kg !== null)
    .map((p) => ({
      day: p.date.slice(8, 10),
      weight: p.weight_in_kg,
    })) ?? [];

  return (
    <ProtectedRoute>
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-8">
        <div className="mb-6">
          <Link href={`/pets/${petId}`} className="text-sm text-primary-dark hover:underline">
            ← {pet?.name}
          </Link>
          <h1 className="font-display text-3xl font-bold">Health Trackers</h1>
        </div>

        <div className="mb-4 flex flex-wrap gap-2">
          {TRACKERS.map((t) => (
            <button
              key={t.key}
              onClick={() => { setActive(t.key); setShowForm(false); }}
              className={`rounded-lg px-3 py-1 text-sm ${
                active === t.key ? "bg-primary text-white" : "bg-secondary"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="mb-4">
          <button onClick={() => setShowForm(!showForm)} className="btn-primary">
            + Add Entry
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} className="card mb-6 grid gap-4 sm:grid-cols-2">
            {active === "weight" && (
              <div>
                <label className="mb-1 block text-sm">Weight (kg)</label>
                <input name="weight_in_kg" type="number" step="0.1" required />
              </div>
            )}
            {active === "vaccine" && (
              <>
                <div>
                  <label className="mb-1 block text-sm">Vaccine Name</label>
                  <input name="vaccine_name" required />
                </div>
                <div>
                  <label className="mb-1 block text-sm">Administered By</label>
                  <input name="administered_by" />
                </div>
              </>
            )}
            {(active.includes("deworming") || active === "medication") && (
              <div>
                <label className="mb-1 block text-sm">Product Name</label>
                <input name="product_name" required />
              </div>
            )}
            <div>
              <label className="mb-1 block text-sm">Date</label>
              <input name="date" type="date" required defaultValue={new Date().toISOString().slice(0, 10)} />
            </div>
            {active !== "weight" && (
              <div>
                <label className="mb-1 block text-sm">Next Dose</label>
                <input name="next_dosis" type="date" />
              </div>
            )}
            <div className="sm:col-span-2">
              <label className="mb-1 block text-sm">Notes</label>
              <input name="notes" />
            </div>
            <button type="submit" className="btn-primary sm:col-span-2">Save</button>
          </form>
        )}

        {active === "weight" && chartData.length > 0 && (
          <div className="card mb-6 h-64">
            <h2 className="mb-2 font-display text-lg">
              Weight — {chart?.month_name} {chart?.year}
            </h2>
            <ResponsiveContainer width="100%" height="90%">
              <LineChart data={chartData}>
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="weight" stroke="#22BF8A" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        <div className="space-y-3">
          {(entries[active] ?? []).map((entry) => {
            const e = entry as WeightEntry & { id: number };
            return (
              <div key={e.id} className="card flex items-center justify-between">
                <div className="text-sm">
                  <p className="font-semibold">{e.date}</p>
                  {"weight_in_kg" in e && <p>{e.weight_in_kg} kg</p>}
                  {"vaccine_name" in e && <p>{(e as { vaccine_name: string }).vaccine_name}</p>}
                  {"product_name" in e && <p>{(e as { product_name: string }).product_name}</p>}
                  {e.notes && <p className="opacity-70">{e.notes}</p>}
                </div>
                <button onClick={() => handleDelete(e.id)} className="text-sm text-red-600">
                  Delete
                </button>
              </div>
            );
          })}
        </div>
      </main>
    </ProtectedRoute>
  );
}
