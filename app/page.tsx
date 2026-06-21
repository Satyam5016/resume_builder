"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { GeneratorWorkspace } from "@/components/GeneratorWorkspace";
import { Footer } from "@/components/Footer";

export default function Home() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("resumeboost-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const shouldUseDark = saved ? saved === "dark" : prefersDark;
    setDark(shouldUseDark);
    document.documentElement.classList.toggle("dark", shouldUseDark);
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("resumeboost-theme", next ? "dark" : "light");
  };

  return (
    <main className="min-h-screen overflow-hidden">
      <Header dark={dark} onToggle={toggleTheme} />
      <Hero />
      <GeneratorWorkspace />
      <Footer />
    </main>
  );
}
