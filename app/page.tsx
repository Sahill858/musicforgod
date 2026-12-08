
"use client";
import Image from "next/image";
import Link from "next/link";
import { songs } from "@/data/songs";
import { useState } from "react";

export default function Home() {
  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState("All");

  const filteredSongs = songs.filter((song) => {
    const matchesSearch = song.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesLanguage =
      language === "All" || song.language === language;

    return matchesSearch && matchesLanguage;
  });

  return (
    <main className="min-h-screen bg-[#f8f9fc] text-slate-900">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/95 backdrop-blur">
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

          <div className="flex items-center gap-5 text-sm font-semibold sm:gap-8">
            <Link href="/" className="text-blue-950">Home</Link>
            <Link href="#songs" className="text-slate-600 transition hover:text-blue-900">Songs</Link>
            <Link href="/about" className="text-slate-600 transition hover:text-blue-900">About</Link>
            <Link href="/contact" className="rounded-full border border-amber-400 px-5 py-2 text-sm font-semibold text-amber-400 transition hover:bg-amber-400 hover:text-blue-950">Contact Us</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#071936] via-[#102e5c] to-[#173e70] px-5 py-24 text-center text-white sm:py-32">
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl" />
        <div className="absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-amber-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-4xl">
          <span className="inline-block rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs font-semibold tracking-widest text-amber-300">
            MUSIC • WORSHIP • PRAISE
          </span>

          <h1 className="mt-8 text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
            Let Your Music
            <br />
            <span className="text-amber-400">Glorify God.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-blue-100 sm:text-lg">
            Discover Christian worship songs with chords and keyboard notes.
            Everything you need to make your worship music journey easier.
          </p>

          <a
            href="#songs"
            className="mt-9 inline-block rounded-xl bg-amber-400 px-8 py-4 font-bold text-blue-950 shadow-lg shadow-black/20 transition hover:-translate-y-1 hover:bg-amber-300"
          >
            Explore Songs ↓
          </a>

          <div className="mx-auto mt-12 max-w-2xl">
            <input
              type="text"
              aria-label="Search worship songs"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search your favourite worship song..."
              className="w-full rounded-2xl border border-white/20 bg-white px-6 py-5 text-base text-slate-900 shadow-2xl outline-none transition placeholder:text-slate-400 focus:ring-4 focus:ring-amber-400/30"
            />
          </div>
        </div>
      </section>

      {/* Songs */}
      <section id="songs" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 sm:px-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-amber-600">
              Find your next song
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-blue-950 sm:text-4xl">
              Explore Worship Songs
            </h2>
            <p className="mt-3 text-slate-500">
              Chords and keyboard notes in one convenient PDF.
            </p>
          </div>

          <p className="text-sm font-semibold text-slate-500">
            {filteredSongs.length} songs available
          </p>
        </div>

        {/* Language filters */}
        <div className="mt-9 flex flex-wrap gap-3">
          {["All", "Hindi", "English"].map((lang) => (
            <button
              key={lang}
              onClick={() => setLanguage(lang)}
              className={`rounded-full px-6 py-2.5 text-sm font-bold transition ${
                language === lang
                  ? "bg-blue-950 text-white shadow-md"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-blue-900 hover:text-blue-900"
              }`}
            >
              {lang}
            </button>
          ))}
        </div>

        {/* Song cards */}
        <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSongs.map((song) => (
            <div
              key={song.id}
              className="group rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-900">
                  {song.language}
                </span>

                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {song.category}
                </span>
              </div>

              <div className="mt-7">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-2xl">
                  ♪
                </div>

                <h3 className="text-xl font-extrabold text-blue-950 transition group-hover:text-blue-700">
                  {song.name}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Chords and keyboard notes available in one PDF.
                </p>
              </div>

              <Link
                href={`/songs/${song.slug}`}
                className="mt-7 block rounded-xl bg-blue-950 px-5 py-3.5 text-center text-sm font-bold text-white transition hover:bg-blue-800 song-card animate-fade-in"
              
              >
                View Song →
              </Link>
            </div>
          ))}
        </div>

        {filteredSongs.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center">
            <p className="text-lg font-bold text-slate-700">
              No songs found
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Try another song name or select a different language.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setLanguage("All");
              }}
              className="mt-5 font-bold text-blue-900 hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}
      </section>

      {/* About */}
      <section id="about" className="scroll-mt-24 bg-white px-5 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-amber-600">
            Our Purpose
          </p>

          <h2 className="mt-3 text-3xl font-extrabold text-blue-950">
            Music for His Glory
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-600">
            MusicForGod is a free resource for Christian musicians,
            worship leaders and keyboard players. Our goal is to help
            musicians learn songs and serve God through music.
          </p>
        </div>
      </section>

      {/* Footer */}
      

{/* Footer */}
<footer className="bg-[#071936] px-5 py-10 text-center text-blue-200">
  <div className="mx-auto max-w-7xl">
    <p className="text-lg font-bold text-white">
      Music For God
    </p>

    <p className="mt-2 text-sm text-blue-200">
      Helping worship musicians grow through chords and keyboard notes.
    </p>

    {/* Website Links */}
    <div className="mt-6 flex flex-wrap justify-center gap-6 text-sm">
      <Link href="/about" className="transition hover:text-amber-400">
        About Us
      </Link>

      <Link href="/contact" className="transition hover:text-amber-400">
        Contact Us
      </Link>

      <Link href="/privacy-policy" className="transition hover:text-amber-400">
        Privacy Policy
      </Link>

      <Link href="/terms-and-conditions" className="transition hover:text-amber-400">
        Terms & Conditions
      </Link>
    </div>

    {/* Social Media Links */}
    <div className="mt-8">
      <h3 className="mb-4 text-lg font-semibold text-white">
        Follow Music For God
      </h3>

      <div className="flex justify-center gap-6 text-sm font-semibold">
        <a
          href="https://youtube.com/@musicforgod8008"
          target="_blank"
          rel="noopener noreferrer"
          className="transition hover:text-amber-400"
        >
          YouTube ↗
        </a>

        <a
          href="https://www.instagram.com/music_for_god_official/"
          target="_blank"
          rel="noopener noreferrer"
          className="transition hover:text-amber-400"
        >
          Instagram ↗
        </a>
      </div>
    </div>

    {/* Copyright */}
    <div className="mt-8 border-t border-white/10 pt-6 text-xs text-blue-300">
      © 2026 MusicForGod. All rights reserved.
    </div>
  </div>
</footer>


    </main>
  );
}
