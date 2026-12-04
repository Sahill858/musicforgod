
import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "Contact Us | Music For God",
  description:
    "Contact Music For God for questions, song suggestions, corrections, or other enquiries.",
};

export default function ContactPage() {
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

          <Link
            href="/"
            className="text-sm font-semibold text-slate-600 transition hover:text-blue-900"
          >
            ← Home
          </Link>
        </div>
      </nav>

      {/* Contact Header */}
      <section className="mx-auto max-w-3xl px-5 py-16 sm:py-20">
        <div className="text-center">
          <p className="font-bold uppercase tracking-widest text-amber-600">
            Get in touch
          </p>

          <h1 className="mt-3 text-4xl font-extrabold text-blue-950">
            Contact Us
          </h1>

          <p className="mt-5 leading-7 text-slate-600">
            Have a question, suggestion, or correction?
            We'd love to hear from you!
          </p>
        </div>

        {/* Contact Card */}
        <div className="mt-12 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
          <h2 className="text-2xl font-bold text-blue-950">
            How can we help?
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            You can contact us regarding:
          </p>

          <ul className="mt-5 space-y-3 text-slate-600">
            <li>✓ Song chords and keyboard notes</li>
            <li>✓ PDF corrections or download issues</li>
            <li>✓ Song suggestions and requests</li>
            <li>✓ Copyright and content-related enquiries</li>
            <li>✓ General feedback and collaboration</li>
          </ul>

          {/* Email Box */}
          <div className="mt-9 rounded-2xl bg-blue-50 p-6">
            <h3 className="font-bold text-blue-950">
              Email Us
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              For any enquiries, please send us an email.
              We will try our best to respond.
            </p>

            <p className="mt-4 break-all font-semibold text-blue-950">
              sahilsahu.tech@gmail.com
            </p>

            <a
              href="mailto:sahilsahu.tech@gmail.com"
              className="mt-5 inline-block rounded-xl bg-blue-950 px-6 py-3 font-bold text-white transition hover:bg-blue-800"
            >
              Send an Email →
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#071936] px-5 py-8 text-center text-sm text-blue-200">
        © 2026 MusicForGod. All rights reserved.
      </footer>
    </main>
  );
}
