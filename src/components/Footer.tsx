import { ArrowUpRight, Sparkles } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#1F2937] px-5 text-[#F8FAFC] dark:bg-[#08131F]">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-[#FEB05D]/80 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-28 size-64 rounded-full bg-[#DE802B]/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl">
        <div className="flex flex-col gap-8 py-8 sm:flex-row sm:items-start sm:justify-between sm:py-10">
          <div>
            <p className="mt-4 max-w-sm font-comic-neue text-2xl font-bold leading-snug text-white sm:text-3xl">
              Building things for the web,
              <br /> one idea at a time.
            </p>
          </div>
          <a
            href="#home"
            className="group inline-flex w-fit items-center gap-3 rounded-full border border-[#FEB05D]/30 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FFE2B4] transition-colors hover:border-[#FEB05D] hover:bg-[#FEB05D] hover:text-[#1F2937] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FEB05D]"
          >
            Back to top{" "}
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
            />
          </a>
        </div>
        <div className="border-t border-white/10 py-5 text-sm text-white/65">
          <p className="text-center">© {currentYear} fauzan.dev</p>
        </div>
      </div>
    </footer>
  );
}
