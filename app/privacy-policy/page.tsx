
import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "Privacy Policy | Music For God",
  description:
    "Read the Music For God Privacy Policy to understand how we handle information, cookies, and advertising.",
};

export default function PrivacyPolicyPage() {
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

      {/* Privacy Policy Content */}
      <section className="mx-auto max-w-4xl px-5 py-16 sm:py-20">
        <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-12">
          <p className="font-bold uppercase tracking-widest text-amber-600">
            Your Privacy Matters
          </p>

          <h1 className="mt-3 text-4xl font-extrabold text-blue-950">
            Privacy Policy
          </h1>

          <p className="mt-4 text-sm text-slate-500">
            Last updated: December 4, 2026
          </p>

          <div className="mt-10 space-y-8 leading-7 text-slate-600">
            <div>
              <h2 className="text-xl font-bold text-blue-950">
                1. Introduction
              </h2>
              <p className="mt-3">
                Welcome to Music For God. We respect your privacy and are
                committed to protecting any information collected through
                our website. This Privacy Policy explains how information
                may be collected and used when you visit our website.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-blue-950">
                2. Information We Collect
              </h2>
              <p className="mt-3">
                Music For God does not currently require visitors to create
                accounts or provide personal information to browse songs
                and download available PDF resources.
              </p>
              <p className="mt-3">
                If you contact us by email, we may receive your email
                address and any information you choose to include in
                your message.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-blue-950">
                3. Cookies and Web Technologies
              </h2>
              <p className="mt-3">
                Our website and third-party services may use cookies or
                similar technologies to support website functionality,
                understand visitor activity, and provide relevant
                advertising where enabled.
              </p>
              <p className="mt-3">
                You can manage or disable cookies through your browser
                settings. Some website features may not work as expected
                if cookies are disabled.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-blue-950">
                4. Google AdSense and Advertising
              </h2>
              <p className="mt-3">
                We may use Google AdSense to display advertisements
                on our website.
              </p>
              <p className="mt-3">
                Google and its advertising partners may use cookies or
                similar technologies to show advertisements based on
                visits to this website and other websites, subject to
                applicable settings and consent requirements.
              </p>
              <p className="mt-3">
                Visitors can learn more about how Google uses information
                from sites that use its services by visiting:
                {" "}
                <a
                  href="https://policies.google.com/technologies/partner-sites"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-blue-800 underline"
                >
                  How Google uses information from sites or apps that
                  use our services
                </a>.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-blue-950">
                5. Third-Party Services and Links
              </h2>
              <p className="mt-3">
                Our website may contain links to third-party websites
                and services. We are not responsible for the privacy
                practices or content of those external websites.
                Please review their privacy policies separately.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-blue-950">
                6. PDF Downloads
              </h2>
              <p className="mt-3">
                Visitors can download available Christian song resources,
                including chords and keyboard notes, in PDF format.
                Downloading these resources does not require account
                registration on our website.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-blue-950">
                7. Data Security
              </h2>
              <p className="mt-3">
                We take reasonable steps to maintain the security of
                our website. However, no method of internet transmission
                or electronic storage is completely secure.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-blue-950">
                8. Children's Privacy
              </h2>
              <p className="mt-3">
                Our website is intended for a general audience.
                We do not knowingly collect personal information
                directly from children.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-blue-950">
                9. Changes to This Privacy Policy
              </h2>
              <p className="mt-3">
                We may update this Privacy Policy from time to time.
                Any changes will be published on this page along
                with an updated revision date.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-blue-950">
                10. Contact Us
              </h2>
              <p className="mt-3">
                If you have questions about this Privacy Policy,
                please contact us:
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
      </footer>
    </main>
  );
}
