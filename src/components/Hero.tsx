import Link from "next/link";
import Squares from "./Squares";
import {
  ArrowDownRight,
  ArrowUpRight,
  Code2,
  Github,
  Instagram,
  Linkedin,
  Sparkles,
} from "lucide-react";

const socialLinks = [
  { name: "GitHub", href: "https://github.com/fauzanmuh", icon: Github },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/fauzanmuh/",
    icon: Linkedin,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/fauzanmuh__/",
    icon: Instagram,
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[#FFF8ED] px-5 pb-20 pt-36 text-[#1F2937] sm:px-8 lg:flex lg:min-h-screen lg:items-center lg:pb-24 lg:pt-40 dark:bg-[#0C1B2A] dark:text-[#F8FAFC]"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-40 dark:opacity-30"
      >
        <Squares
          speed={0.35}
          squareSize={100}
          direction="diagonal"
          borderColor="#DE802B"
          hoverFillColor="#FEB05D"
          gradientColor="transparent"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-28 h-80 w-80 rounded-full bg-[#FEB05D]/20 blur-3xl dark:bg-[#DE802B]/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 bottom-0 h-96 w-96 rounded-full bg-[#FEB05D]/25 blur-3xl dark:bg-[#234C6A]/40"
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="motion-safe:animate-[hero-enter_700ms_ease-out_both] relative z-10">
          <h1 className="mt-7 max-w-2xl font-comic-neue text-[clamp(3.15rem,7vw,5.8rem)] font-bold leading-[0.98] tracking-[-0.045em]">
            Building digital experiences that{" "}
            <span className="relative inline-block whitespace-nowrap text-[#C96D20] dark:text-[#FEB05D]">
              <span className="sr-only">feel good.</span>
              <span
                aria-hidden="true"
                className="inline-block motion-safe:animate-[hero-typing_1.8s_steps(10,end)_0.5s_both]"
              >
                feel good.
              </span>
              <span
                aria-hidden="true"
                className="absolute -bottom-2 left-0 h-1.5 w-full rounded-full bg-[#FEB05D]/60"
              />
            </span>
          </h1>
          <p className="mt-7 max-w-lg text-base leading-7 text-[#5B6472] sm:text-lg sm:leading-8 dark:text-[#CBD5E1]">
            From a simple idea to a working website - I enjoy bringing things to
            life on the web.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="#projects"
              className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-[#DE802B] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(222,128,43,0.28)] transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DE802B] motion-reduce:transition-none"
            >
              Explore My Work{" "}
              <ArrowDownRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5 motion-reduce:transition-none" />
            </Link>
            <Link
              href="#contact"
              className="group inline-flex min-h-12 items-center gap-3 rounded-full border border-[#B9681D]/30 bg-white/60 px-6 py-3 text-sm font-semibold text-[#1F2937] transition-colors hover:bg-white dark:border-white/20 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
            >
              Let&apos;s Talk <ArrowUpRight className="size-4" />
            </Link>
          </div>

          <div className="mt-10 flex items-center gap-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9A5A1C] dark:text-[#FFD08A]">
              Find me on
            </span>
            <span aria-hidden="true" className="h-px w-8 bg-[#DE802B]/40" />
            <div className="flex gap-2">
              {socialLinks.map(({ name, href, icon: Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={name}
                  className="grid size-10 place-items-center rounded-full border border-[#DE802B]/20 bg-white/60 text-[#9A5A1C] transition-colors hover:bg-[#FEB05D] hover:text-[#1F2937] dark:border-white/10 dark:bg-white/5 dark:text-[#FFD08A] dark:hover:bg-[#FEB05D] dark:hover:text-[#1F2937]"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="motion-safe:animate-[hero-enter_800ms_100ms_ease-out_both] relative mx-auto w-full max-w-125 px-3 pb-8 pt-6 sm:px-6">
          <div
            aria-hidden="true"
            className="absolute inset-8 rotate-6 rounded-[36px] border border-[#DE802B]/25 bg-[#FEB05D]/20 dark:border-[#FEB05D]/15 dark:bg-[#FEB05D]/10"
          />
          <div className="motion-safe:animate-[hero-float_6s_ease-in-out_infinite] relative -rotate-2 overflow-hidden rounded-[28px] border border-white/70 bg-[#142436] shadow-[0_28px_70px_rgba(109,69,31,0.18)] dark:border-white/10 dark:shadow-[0_28px_70px_rgba(0,0,0,0.3)]">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div aria-hidden="true" className="flex gap-1.5">
                <span className="size-2 rounded-full bg-[#F48C73]" />
                <span className="size-2 rounded-full bg-[#F4C46B]" />
                <span className="size-2 rounded-full bg-[#8EC9A1]" />
              </div>
              <span className="font-mono text-[10px] tracking-wide text-[#A8B7C5]">
                creative-workspace.tsx
              </span>
              <Sparkles aria-hidden="true" className="size-4 text-[#FEB05D]" />
            </div>

            <div className="grid gap-5 p-5 sm:grid-cols-2 sm:items-center sm:p-6">
              <div
                className="min-w-0 font-mono text-[11px] leading-loose sm:text-xs"
                aria-label="A code illustration about building thoughtful web experiences"
              >
                <p className="text-[#8497A8]">// a little about my work</p>
                <p>
                  <span className="text-[#D9A7F8]">const</span>{" "}
                  <span className="text-[#8FD4E6]">experience</span>{" "}
                  <span className="text-[#F8FAFC]">= {"{"}</span>
                </p>
                <p className="pl-4">
                  <span className="text-[#FEB05D]">design</span>
                  <span className="text-[#F8FAFC]">: </span>
                  <span className="text-[#A8DBA8]">&quot;thoughtful&quot;</span>
                  <span className="text-[#F8FAFC]">,</span>
                </p>
                <p className="pl-4">
                  <span className="text-[#FEB05D]">code</span>
                  <span className="text-[#F8FAFC]">: </span>
                  <span className="text-[#A8DBA8]">&quot;purposeful&quot;</span>
                  <span className="text-[#F8FAFC]">,</span>
                </p>
                <p className="pl-4">
                  <span className="text-[#FEB05D]">builtFor</span>
                  <span className="text-[#F8FAFC]">: </span>
                  <span className="text-[#A8DBA8]">&quot;people&quot;</span>
                </p>
                <p className="text-[#F8FAFC]">{"}"};</p>
              </div>

              <div className="relative rounded-[20px] bg-[#FFF8ED] p-4 text-[#1F2937] shadow-[0_12px_30px_rgba(0,0,0,0.2)] sm:rotate-3">
                <div className="flex items-center justify-between">
                  <span className="grid size-8 place-items-center rounded-xl bg-[#FEB05D] text-sm font-bold">
                    ?
                  </span>
                  <span className="h-1.5 w-8 rounded-full bg-[#E7D8C4]" />
                </div>
                <p className="mt-6 font-comic-neue text-xl font-bold leading-tight">
                  Ideas into
                  <br />
                  <span className="text-[#C96D20]">something real.</span>
                </p>
                <div aria-hidden="true" className="mt-3 space-y-1.5">
                  <div className="h-1.5 w-full rounded-full bg-[#E9DDCC]" />
                  <div className="h-1.5 w-3/4 rounded-full bg-[#E9DDCC]" />
                </div>
                <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#1F2937] px-3 py-2 text-[9px] font-semibold text-white">
                  Made with care <ArrowUpRight className="size-3" />
                </div>
                <div
                  aria-hidden="true"
                  className="absolute -right-2 -top-2 grid size-8 place-items-center rounded-full bg-[#FEB05D] text-[#9A5A1C] shadow-md"
                >
                  <Sparkles className="size-4" />
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-white/10 px-5 py-3 text-[10px] font-medium text-[#A8B7C5]">
              <span>Where code meets creativity</span>
              <span className="text-[#FEB05D]">Made for the web</span>
            </div>
          </div>
          <div className="motion-safe:animate-[hero-float_7s_1s_ease-in-out_infinite] absolute -right-1 top-0 flex items-center gap-2 rounded-2xl border border-[#F2D6AE] bg-[#FFF8ED] px-4 py-3 text-xs font-semibold text-[#9A5A1C] shadow-lg sm:-right-3 dark:border-white/10 dark:bg-[#1F3547] dark:text-[#FFD08A]">
            <Code2 className="size-4" /> Built for the web
          </div>
        </div>
      </div>
    </section>
  );
}
