
import Image from "next/image";
import { songs } from "@/data/songs";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export const instant = false;

export function generateStaticParams() {
  return songs.map((song) => ({
    slug: song.slug,
  }));
}

// Dynamic SEO metadata for every song
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const song = songs.find((item) => item.slug === slug);

  if (!song) {
    notFound();
  }

  const title = `${song.name} - ${song.language} Christian Song Chords & Keyboard Notes`;

  const description = `${song.description} Download chords and keyboard notes in one convenient PDF for free from Music For God.`;

  return {
    title,
    description,

    keywords: [
      song.name,
      `${song.name} chords`,
      `${song.name} keyboard notes`,
      `${song.language} Christian songs`,
      "Christian worship song chords",
      "Christian keyboard notes PDF",
    ],

    alternates: {
      canonical: `/songs/${song.slug}`,
    },

    openGraph: {
      title,
      description,
      type: "article",
      url: `/songs/${song.slug}`,
      siteName: "Music For God",
    },

    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

export default async function SongPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const song = songs.find((item) => item.slug === slug);

  if (!song) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#f8f9fc] text-slate-900">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <Link href="/" className="flex items-center">
            <Image
              src="/logo.png"
              alt="MusicForGod"
              width={180}
              height={60}
              priority
              className="h-12 w-auto object-contain"
            />
          </Link>

          <div className="flex items-center gap-3 sm:gap-6">
            <Link
              href="/#songs"
              className="text-sm font-semibold text-slate-600 transition hover:text-blue-900"
            >
              Browse Songs
            </Link>

            <Link
              href="/contact"
              className="rounded-full bg-blue-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-800 sm:px-5"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </nav>

      {/* Song Header */}
      <section className="bg-gradient-to-br from-[#071936] via-[#102e5c] to-[#173e70] px-5 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/#songs"
            className="text-sm font-medium text-blue-200 transition hover:text-white"
          >
            ← Back to All Songs
          </Link>

          <div className="mt-10 flex flex-wrap gap-3">
            <span className="rounded-full bg-white/10 px-4 py-2 text-xs font-bold text-amber-300">
              {song.language}
            </span>

            <span className="rounded-full bg-white/10 px-4 py-2 text-xs font-bold text-blue-100">
              {song.category}
            </span>
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl">
            {song.name}
          </h1>

          <p className="mt-5 max-w-2xl leading-7 text-blue-100">
            {song.description}
          </p>
        </div>
      </section>

      {/* Download Section */}
      <section className="mx-auto max-w-4xl px-5 py-16">
        <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-50 text-4xl">
            ♪
          </div>

          <h2 className="mt-7 text-2xl font-extrabold text-blue-950">
            Chords & Keyboard Notes
          </h2>

          <p className="mt-3 leading-7 text-slate-500">
            Get the complete song PDF containing chords and keyboard notes
            to help you play this song during worship.
          </p>

          <div className="mt-7 rounded-xl bg-blue-50 p-5">
            <p className="font-bold text-blue-950">
              Your PDF includes:
            </p>

            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>✓ Song chords</li>
              <li>✓ Keyboard notes</li>
              <li>✓ Convenient combined PDF</li>
            </ul>
          </div>

          <a
            href={song.pdf}
            download
            className="mt-8 block rounded-xl bg-blue-950 px-6 py-4 text-center font-bold text-white transition hover:bg-blue-800"
          >
            ↓ Download Complete PDF
          </a>

          <p className="mt-4 text-center text-xs text-slate-400">
            Free PDF download • MusicForGod
          </p>
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/#songs"
            className="font-semibold text-blue-900 transition hover:underline"
          >
            ← Explore More Worship Songs
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#071936] px-5 py-8 text-center text-sm text-blue-200">
        © 2026 MusicForGod. All rights reserved.
      </footer>
    </main>
  );
}
