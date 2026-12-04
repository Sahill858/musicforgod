
import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "About Us | Music For God",
  description:
    "Learn about Music For God, a resource helping Christian musicians, worship leaders, and keyboard players with worship song chords and keyboard notes.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#f8f9fc] text-slate-900">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <Link href="/" className="flex items-center">
            <Image
              src="/logo.png"
              alt="Music For God"
              width={180}
              height={60}
              priority
              className="h-12 w-auto object-contain"
            />
          </Link>

          <div className="flex items-center gap-5">
            <Link
              href="/#songs"
              className="text-sm font-semibold text-slate-600 transition hover:text-blue-900"
            >
              Songs
            </Link>

            <Link
              href="/contact"
              className="rounded-full bg-blue-950 px-5 py-2 text-sm font-semibold text-white transition hover:bg-blue-800"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-br from-[#071936] via-[#102e5c] to-[#173e70] px-5 py-20 text-center text-white">
        <div className="mx-auto max-w-4xl">
          <p className="font-bold uppercase tracking-widest text-amber-300">
            Our Story & Purpose
          </p>

          <h1 className="mt-4 text-4xl font-extrabold sm:text-5xl">
            About Music For God
          </h1>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-blue-100">
            Helping Christian musicians learn, grow, and serve
            through worship music.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-4xl px-5 py-16 sm:py-20">
        <div className="space-y-10 rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-12">
          <div>
            <h2 className="text-2xl font-extrabold text-blue-950">
              Who We Are
            </h2>

            <p className="mt-4 leading-8 text-slate-600">
              Music For God is a Christian worship music resource
              created to support musicians, worship leaders, church
              keyboard players, and anyone who wants to improve
              their musical skills for worship.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              We believe music is a beautiful way to express faith,
              praise, and gratitude to God. Our aim is to make
              learning worship songs easier and more accessible.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold text-blue-950">
              What We Offer
            </h2>

            <p className="mt-4 leading-8 text-slate-600">
              Our website provides Christian worship song resources
              in convenient PDF format.
            </p>

            <ul className="mt-5 space-y-3 text-slate-600">
              <li>✓ Christian worship song chords</li>
              <li>✓ Keyboard notes for worship songs</li>
              <li>✓ Combined song PDFs for convenient learning</li>
              <li>✓ Hindi and English worship song resources</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold text-blue-950">
              Our Mission
            </h2>

            <p className="mt-4 leading-8 text-slate-600">
              Our mission is to help musicians of different skill
              levels learn Christian songs and participate more
              confidently in worship. We want to make useful
              musical resources easy to discover and access.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold text-blue-950">
              Who Can Use This Website?
            </h2>

            <ul className="mt-5 space-y-3 text-slate-600">
              <li>✓ Church keyboard players</li>
              <li>✓ Worship team members</li>
              <li>✓ Beginner and intermediate musicians</li>
              <li>✓ Worship leaders and music learners</li>
              <li>✓ Anyone interested in Christian worship music</li>
            </ul>
          </div>
           

{/* Follow Music For God */}
<div className="rounded-2xl bg-[#071936] px-6 py-10 text-center">
  <h2 className="text-2xl font-bold text-white">
    Follow Music For God
  </h2>

  <p className="mx-auto mt-3 max-w-xl leading-7 text-blue-200">
    Stay connected with us for worship music, keyboard tutorials,
    and new songs.
  </p>

  <div className="mt-6 flex flex-wrap justify-center gap-4">
    <a
      href="https://youtube.com/@musicforgod8008"
      target="_blank"
      rel="noopener noreferrer"
      className="rounded-lg bg-red-600 px-5 py-3 font-semibold text-white transition hover:bg-red-700"
    >
      Subscribe on YouTube ↗
    </a>

    <a
      href="https://www.instagram.com/music_for_god_official/"
      target="_blank"
      rel="noopener noreferrer"
      className="rounded-lg bg-pink-600 px-5 py-3 font-semibold text-white transition hover:bg-pink-700"
    >
      Follow on Instagram ↗
    </a>
  </div>
</div>


          <div className="rounded-2xl bg-blue-50 p-7">
            <h2 className="text-2xl font-extrabold text-blue-950">
              Get in Touch
            </h2>

            <p className="mt-3 leading-7 text-slate-600">
              Have suggestions, questions, or feedback?
              We would love to hear from you.
            </p>

            <Link
              href="/contact"
              className="mt-5 inline-block rounded-xl bg-blue-950 px-6 py-3 font-bold text-white transition hover:bg-blue-800"
            >
              Contact Us →
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#071936] px-5 py-8 text-center text-sm text-blue-200">
        © 2026 MusicForGod. All rights reserved.

        <div className="mt-4 flex flex-wrap justify-center gap-6">
          <Link href="/" className="hover:text-amber-400">
            Home
          </Link>

          <Link href="/contact" className="hover:text-amber-400">
            Contact
          </Link>

          <Link href="/privacy-policy" className="hover:text-amber-400">
            Privacy Policy
          </Link>
          <Link href="/terms-and-conditions" className="hover:text-amber-400">
  Terms & Conditions
</Link>
        </div>
      </footer>
    </main>
  );
}
