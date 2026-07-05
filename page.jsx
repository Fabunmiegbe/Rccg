"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { getHomepageContent } from "@/lib/firestore";

export default function HomePage() {
  const [content, setContent] = useState(null);

  useEffect(() => {
    getHomepageContent().then(setContent);
  }, []);

  if (!content) {
    return (
      <div className="flex h-96 items-center justify-center text-royal">
        Loading...
      </div>
    );
  }

  return (
    <div>
      {/* Hero Section */}
      <section
        className="relative flex min-h-[80vh] items-center justify-center bg-cover bg-center text-center text-white"
        style={{ backgroundImage: `url(${content.heroImageUrl})` }}
      >
        <div className="absolute inset-0 bg-royal-dark/70" />
        <div className="relative z-10 mx-auto max-w-3xl px-4">
          <h1 className="text-3xl font-extrabold leading-tight sm:text-5xl">
            {content.heroTagline}
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-white/90 sm:text-lg">
            {content.heroSubtext}
          </p>
          <Link
            href="/connect#visitor"
            className="mt-8 inline-block rounded-full bg-gold px-8 py-3 font-semibold text-royal-dark shadow-lg transition hover:bg-gold-light"
          >
            {content.ctaText || "Join Us This Sunday"}
          </Link>
        </div>
      </section>

      {/* Service Times & Location */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-center text-2xl font-bold text-royal sm:text-3xl">
          Service Times &amp; Location
        </h2>
        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          <div className="grid gap-4 sm:grid-cols-2">
            {(content.serviceTimes || []).map((s, i) => (
              <div
                key={i}
                className="rounded-xl border border-royal/10 bg-white p-5 shadow-sm transition hover:shadow-md"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-gold-dark">
                  {s.day}
                </p>
                <p className="mt-1 text-xl font-bold text-royal">{s.time}</p>
                <p className="mt-1 text-sm text-gray-500">{s.label}</p>
              </div>
            ))}
          </div>
          <div className="overflow-hidden rounded-xl border border-royal/10 shadow-sm">
            <iframe
              title="Church location map"
              src={content.mapEmbedUrl}
              className="h-72 w-full lg:h-full"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
        <p className="mt-6 text-center text-sm text-gray-500">{content.address}</p>
      </section>

      {/* Announcements */}
      <section className="bg-royal/[0.03] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold text-royal sm:text-3xl">
            Latest News &amp; Announcements
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {(content.announcements || []).length === 0 && (
              <p className="col-span-full text-center text-gray-500">
                No announcements yet. Check back soon!
              </p>
            )}
            {(content.announcements || []).map((a, i) => (
              <div
                key={i}
                className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-royal/10"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-gold-dark">
                  {a.date}
                </p>
                <h3 className="mt-2 font-bold text-royal">{a.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{a.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
