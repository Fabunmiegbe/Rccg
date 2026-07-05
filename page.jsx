"use client";
import { useEffect, useState } from "react";
import { getHomepageContent } from "@/lib/firestore";

export default function AboutPage() {
  const [content, setContent] = useState(null);

  useEffect(() => {
    getHomepageContent().then(setContent);
  }, []);

  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold text-royal">About Us</h1>
      <p className="mt-6 whitespace-pre-line text-gray-600 leading-relaxed">
        {content?.aboutText || "Loading..."}
      </p>
    </section>
  );
}
