"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { TestimonialCard } from "./TestimonialCard";

const TESTIMONIALS = [
  {
    name: "Brian Houston",
    role: "E-commerce Owner",
    quote:
      "Quik Pay transformed our payment process. Zero fees and instant settlements mean more profit for our business.",
  },
  {
    name: "Rados Noelene",
    role: "Freelance Developer",
    quote:
      "Getting paid internationally was always a hassle. With Quik Pay, I receive payments instantly without any fees.",
  },
  {
    name: "Hilan Buston",
    role: "Coffee Shop Owner",
    quote:
      "Our customers love the QR code payments. It's fast, secure, and we don't pay transaction fees anymore.",
  },
  {
    name: "Briana Cole",
    role: "E-commerce Founder",
    quote:
      "Quik Pay makes accepting global payments simple. Settlements are instant and our team loves the experience.",
  },
];

const AUTO_SLIDE_INTERVAL = 6000; // 6 seconds

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, AUTO_SLIDE_INTERVAL);
    return () => clearInterval(id);
  }, []);

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const visible = [
    TESTIMONIALS[index],
    TESTIMONIALS[(index + 1) % TESTIMONIALS.length],
    TESTIMONIALS[(index + 2) % TESTIMONIALS.length],
  ];

  return (
    <section id="testimonials" className="bg-white py-20">
      <div className="mx-auto w-full max-w-[1300px] px-4 lg:px-10">
        <div className="mb-10 text-center">
          <h2 className="mb-2 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            Trusted by Thousands
          </h2>
          <p className="mx-auto max-w-2xl text-sm text-slate-600 md:text-base">
            See what our users have to say about Quik Pay.
          </p>
        </div>

        <div className="relative flex items-center gap-4">
          {/* Left arrow */}
          <button
            type="button"
            onClick={handlePrev}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white shadow-sm hover:bg-slate-50"
            aria-label="Previous testimonials"
          >
            <Image src="/Button.svg" alt="Previous" width={20} height={20} />
          </button>

          {/* Slider content */}
          <div className="flex-1 overflow-hidden">
            <div className="grid gap-4 md:grid-cols-3">
              {visible.map((t) => (
                <TestimonialCard
                  key={t.name}
                  name={t.name}
                  role={t.role}
                  quote={t.quote}
                />
              ))}
            </div>
          </div>

          {/* Right arrow */}
          <button
            type="button"
            onClick={handleNext}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#6ee7b7] text-white shadow-md hover:bg-[#34d399]"
            aria-label="Next testimonials"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10">
              <Image src="/Button.svg" alt="Next" width={20} height={20} />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
