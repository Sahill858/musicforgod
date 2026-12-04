
import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "Terms and Conditions | Music For God",
  description:
    "Read the Terms and Conditions for using Music For God and accessing its Christian worship song resources.",
};

export default function TermsAndConditionsPage() {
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

      {/* Terms Content */}
      <section className="mx-auto max-w-4xl px-5 py-16 sm:py-20">
        <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-12">
          <p className="font-bold uppercase tracking-widest text-amber-600">
            Website Guidelines
          </p>

          <h1 className="mt-3 text-4xl font-extrabold text-blue-950">
            Terms and Conditions
          </h1>

          <p className="mt-4 text-sm text-slate-500">
            Last updated: December 4, 2026
          </p>

          <div className="mt-10 space-y-8 leading-7 text-slate-600">
            <div>
              <h2 className="text-xl font-bold text-blue-950">
                1. Acceptance of Terms
              </h2>
              <p className="mt-3">
                By accessing and using Music For God, you agree to
                follow these Terms and Conditions. If you do not agree
                with these terms, please discontinue using the website.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-blue-950">
                2. About Our Website
              </h2>
              <p className="mt-3">
                Music For God provides Christian worship music
                resources, including song chords and keyboard notes
                in PDF format. These resources are intended to support
                musicians, worship leaders, and music learners.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-blue-950">
                3. Permitted Use
              </h2>
              <p className="mt-3">
                You may access and download resources made available
                on this website for personal learning and worship
                practice, subject to the rights and permissions
                applicable to each resource.
              </p>
              <p className="mt-3">
                You must not misuse the website, interfere with its
                operation, or attempt to gain unauthorized access
                to its systems.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-blue-950">
                4. Copyright and Intellectual Property
              </h2>
              <p className="mt-3">
                Website design, original text, and original materials
                published by Music For God may be protected by
                applicable intellectual property laws.
              </p>
              <p className="mt-3">
                Song lyrics, compositions, recordings, and other
                third-party materials may belong to their respective
                copyright owners. Their use or distribution is
                subject to applicable rights and permissions.
              </p>
              <p className="mt-3">
                You must not reproduce, redistribute, or commercially
                exploit materials from this website without the
                necessary permission from the relevant rights holders.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-blue-950">
                5. Accuracy of Information
              </h2>
              <p className="mt-3">
                We aim to provide helpful and accurate chords,
                keyboard notes, and other musical resources.
                However, musical arrangements may vary, and we
                cannot guarantee that every resource will be
                completely free of errors.
              </p>
              <p className="mt-3">
                If you find an error, please contact us so we
                can review it.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-blue-950">
                6. Third-Party Links and Advertising
              </h2>
              <p className="mt-3">
                Our website may contain links to third-party websites
                and display advertisements through services such as
                Google AdSense, if enabled.
              </p>
              <p className="mt-3">
                We do not control third-party websites, services,
                or their content. Your interactions with them are
                subject to their own terms and policies.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-blue-950">
                7. Website Availability
              </h2>
              <p className="mt-3">
                We aim to keep Music For God accessible, but we
                cannot guarantee uninterrupted availability.
                Website features and resources may occasionally
                be changed, updated, or temporarily unavailable.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-blue-950">
                8. Disclaimer
              </h2>
              <p className="mt-3">
                The website and its resources are provided for
                general educational and worship-related purposes.
                Users are responsible for ensuring that their
                use of downloaded materials complies with
                applicable copyright laws and permissions.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-blue-950">
                9. Changes to These Terms
              </h2>
              <p className="mt-3">
                We may update these Terms and Conditions from
                time to time. Updated terms will be published
                on this page with a revised date.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-blue-950">
                10. Contact Us
              </h2>
              <p className="mt-3">
                If you have questions about these Terms and
                Conditions, please contact us:
              </p>

              <p className="mt-3 font-semibold text-blue-950">
                sahilsahu.tech@gmail.com
              </p>

              <Link
                href="/contact"
                className="mt-3 inline-block font-semibold text-blue-800 hover:underline"
              >
                Visit our Contact page →
              </Link>
            </div>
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

          <Link href="/about" className="hover:text-amber-400">
            About
          </Link>

          <Link href="/contact" className="hover:text-amber-400">
            Contact
          </Link>

          <Link href="/privacy-policy" className="hover:text-amber-400">
            Privacy Policy
          </Link>
        </div>
      </footer>
    </main>
  );
}
