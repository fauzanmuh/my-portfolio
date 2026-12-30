"use client";

import { useTheme } from "next-themes";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Menu, Moon, Sun, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";

const navLinks = [
  { id: "home", label: "Home", href: "/" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "career", label: "Career", href: "#career" },
  { id: "certificates", label: "Certificates", href: "#certificates" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "contact", label: "Contact", href: "#contact" },
];

function ThemeToggle({ mobile = false }: { mobile?: boolean }) {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const transitionRef = useRef(false);

  useEffect(() => setMounted(true), []);

  function changeTheme(nextTheme: "light" | "dark" | "system") {
    if (!mounted || transitionRef.current) return;

    const targetTheme =
      nextTheme === "system"
        ? window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light"
        : nextTheme;
    if (
      targetTheme === resolvedTheme ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setTheme(nextTheme);
      return;
    }

    const rect = buttonRef.current?.getBoundingClientRect();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const y = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );
    const root = document.documentElement;
    transitionRef.current = true;

    const finish = () => {
      transitionRef.current = false;
      root.classList.remove("theme-changing", "theme-view-transition");
      root.style.removeProperty("--theme-reveal-x");
      root.style.removeProperty("--theme-reveal-y");
      root.style.removeProperty("--theme-reveal-radius");
    };

    if (typeof document.startViewTransition === "function") {
      root.style.setProperty("--theme-reveal-x", `${x}px`);
      root.style.setProperty("--theme-reveal-y", `${y}px`);
      root.style.setProperty("--theme-reveal-radius", `${radius}px`);
      root.classList.add("theme-view-transition");
      try {
        const transition = document.startViewTransition(() => {
          flushSync(() => setTheme(nextTheme));
        });
        void transition.finished.catch(() => {}).finally(finish);
      } catch {
        finish();
        setTheme(nextTheme);
      }
      return;
    }

    // Browsers without View Transitions still get a circular wash and color morph.
    root.classList.add("theme-changing");
    const overlay = document.createElement("div");
    overlay.className = "theme-reveal-fallback";
    overlay.style.backgroundColor =
      targetTheme === "dark" ? "#0C1B2A" : "#FFF8ED";
    overlay.style.setProperty("--theme-reveal-x", `${x}px`);
    overlay.style.setProperty("--theme-reveal-y", `${y}px`);
    overlay.style.setProperty("--theme-reveal-radius", `${radius}px`);
    document.body.appendChild(overlay);
    setTheme(nextTheme);
    const animation = overlay.animate(
      [
        { clipPath: `circle(0px at ${x}px ${y}px)`, opacity: 0.65 },
        {
          clipPath: `circle(${radius}px at ${x}px ${y}px)`,
          opacity: 0.25,
          offset: 0.7,
        },
        { clipPath: `circle(${radius}px at ${x}px ${y}px)`, opacity: 0 },
      ],
      { duration: 550, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
    void animation.finished
      .catch(() => {})
      .finally(() => {
        overlay.remove();
        finish();
      });
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          ref={buttonRef}
          variant="outline"
          size="icon"
          disabled={!mounted}
          className={
            mobile
              ? "relative rounded-full text-[#44444E] dark:text-white bg-amber-300 cursor-pointer"
              : "relative text-[#44444E] hover:text-[#44444E] rounded-full bg-amber-300 dark:bg-amber-300 dark:hover:bg-amber-300 hover:bg-amber-300 cursor-pointer"
          }
        >
          <Sun
            aria-hidden="true"
            className="theme-icon theme-icon-sun h-[1.2rem] w-[1.2rem]"
          />
          <Moon
            aria-hidden="true"
            className="theme-icon theme-icon-moon absolute h-[1.2rem] w-[1.2rem]"
          />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem
          onSelect={() => changeTheme("light")}
          className="cursor-pointer"
        >
          Light
        </DropdownMenuItem>
        <DropdownMenuItem
          onSelect={() => changeTheme("dark")}
          className="cursor-pointer"
        >
          Dark
        </DropdownMenuItem>
        <DropdownMenuItem
          onSelect={() => changeTheme("system")}
          className="cursor-pointer"
        >
          System
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const updateActiveSection = () => {
      const scrollPosition = window.scrollY + 140;

      if (window.scrollY < window.innerHeight * 0.35) {
        setActiveSection("home");
        return;
      }

      let currentSection = "home";

      for (const link of navLinks) {
        if (link.id === "home") continue;

        const element = document.getElementById(link.id);

        if (!element) continue;

        if (scrollPosition >= element.offsetTop) {
          currentSection = link.id;
        }
      }

      setActiveSection(currentSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <nav
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[90%] md:w-[75%] lg:w-[90%] xl:w-[70%] bg-[#E5E7EB]/90 dark:bg-[#234C6A]/80 backdrop-blur-md shadow-lg lg:px-6 transition-transform duration-300 ease-out ${
        isOpen
          ? "scale-y-100 rounded-2xl lg:rounded-full"
          : "scale-y-[0.95] rounded-full"
      }`}
    >
      <div className="px-4 flex items-center justify-between h-14 md:h-20">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <Image
            src="/assets/logo-me.png"
            alt="Logo"
            width={48}
            height={48}
            className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl"
          />
          <p className="hidden lg:block text-[#374151] dark:text-[#EBE1D1] font-bold text-md md:text-xl">
            Muhammad Fauzan
          </p>
        </div>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center justify-center gap-2 text-[#374151] dark:text-[#EBE1D1] font-medium">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;

            return (
              <Link
                key={link.id}
                href={link.href}
                className={`relative rounded-full px-4 py-2 transition-colors duration-300 ${
                  isActive
                    ? "text-[#1F2937] dark:text-[#111827]"
                    : "hover:text-[#FEB05D]"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="active-nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-[#FEB05D] shadow-[0_10px_24px_rgba(254,176,93,0.28)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                ) : null}
                {link.label}
              </Link>
            );
          })}
          <ThemeToggle />
        </div>

        {/* Mobile Hamburger */}
        <div className="lg:hidden flex items-center gap-2">
          <ThemeToggle mobile />
          <motion.div
            layout
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="relative bg-white dark:bg-black rounded-full 
             flex items-center gap-1 overflow-hidden"
          >
            {/* MENU TEXT */}
            <AnimatePresence>
              {!isOpen && (
                <motion.h2
                  key="menu-text"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="text-black dark:text-white px-4 whitespace-nowrap"
                >
                  Menu
                </motion.h2>
              )}
            </AnimatePresence>

            {/* BUTTON */}
            <motion.button
              layout
              onClick={() => setIsOpen(!isOpen)}
              className="rounded-full bg-yellow-400 p-3"
            >
              <AnimatePresence mode="wait">
                {isOpen ? (
                  <motion.div
                    key="close"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X size={20} className="text-[#44444E]" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu size={20} className="text-[#44444E]" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden flex flex-col items-center gap-4 pb-6 pt-2 text-[#547792] dark:text-white rounded-2xl">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;

            return (
              <Link
                key={link.id}
                href={link.href}
                className={`rounded-full px-4 py-2 transition-colors duration-300 ${
                  isActive
                    ? "bg-[#FEB05D] text-[#1F2937]"
                    : "hover:text-[#FEB05D]"
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      )}
    </nav>
  );
}
