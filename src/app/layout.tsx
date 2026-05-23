import type { Metadata } from "next";
import { Atma, Nunito } from "next/font/google";
import { AuthProvider } from "@/context/AuthContext";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
});

const atma = Atma({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-atma",
});

export const metadata: Metadata = {
  title: "PetPal",
  description: "Your pet's digital companion",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${nunito.variable} ${atma.variable}`}>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
