"use client";

import { CometCard } from "@/components/ui/comet-card";
import Image from "next/image";

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#FFF8ED] px-4 py-20 text-[#1F2937] dark:bg-[#102437] dark:text-[#F8FAFC]"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div className="flex justify-center lg:justify-start">
          <CometCard className="w-full max-w-sm">
            <div
              className="rounded-[18px] border border-[#FEB05D]/40 bg-[#1D1F24] p-3 shadow-[0_24px_80px_rgba(222,128,43,0.2)]"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="relative overflow-hidden rounded-[22px] border border-white/10">
                <Image
                  src="/assets/me.jpeg"
                  alt="Portrait of Muhammad Fauzan"
                  className="h-110 w-full object-cover"
                  width={1200}
                  height={440}
                />
                <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[#111827] via-[#111827]/70 to-transparent p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#FEB05D]">
                    Web Developer
                  </p>
                  <h3 className="mt-2 font-comic-neue text-3xl font-bold text-white">
                    Muhammad Fauzan
                  </h3>
                </div>
              </div>
            </div>
          </CometCard>
        </div>

        <div className="space-y-6">
          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#DE802B] dark:text-[#FEB05D]">
              A little introduction
            </p>
            <h2 className="font-comic-neue text-4xl font-bold lg:text-5xl">
              The person behind the code.
            </h2>
          </div>

          <div className="space-y-4 leading-8 text-[#4B5563] dark:text-[#D1D5DB]">
            <p>
              I&apos;m Fauzan, a web developer based in Malang. I enjoy turning
              ideas into websites and applications that are useful, easy to use,
              and enjoyable to explore.
            </p>
            <p>
              I work across frontend and backend, mainly with Laravel and
              Next.js. Whether I&apos;m building an interface or figuring out
              how everything works behind the scenes, I like keeping things
              clear, practical, and well-crafted.
            </p>
          </div>

          <div aria-label="About highlights" className="flex flex-wrap gap-2">
            {["Based in Malang", "Frontend & Backend", "Laravel / Next.js"].map(
              (highlight) => (
                <span
                  key={highlight}
                  className="rounded-full border border-[#DE802B]/25 bg-white/60 px-4 py-2 text-xs font-semibold text-[#9A5A1C] dark:border-[#FEB05D]/20 dark:bg-white/5 dark:text-[#FFD08A]"
                >
                  {highlight}
                </span>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
