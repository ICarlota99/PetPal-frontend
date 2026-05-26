import Link from "next/link";

export default function WelcomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <h1 className="font-display text-5xl font-bold text-primary-dark">
        🐾 PetPal
      </h1>
      <p className="mt-4 max-w-lg text-lg">
        Organize and track essential information about your furry friends — medical
        records, weight, photos, and more.
      </p>
      <div className="mt-8 flex gap-4">
        <Link href="/login" className="btn-primary">
          Login
        </Link>
        <Link
          href="/register"
          className="rounded-lg border border-primary-dark px-4 py-2 font-semibold hover:bg-secondary"
        >
          Register
        </Link>
      </div>
    </main>
  );
}
