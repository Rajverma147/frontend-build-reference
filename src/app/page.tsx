"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { NavDrawer } from "@/components/layout/NavDrawer";
import { HeroSection } from "@/components/sections/HeroSection";
import { FootwearGridSection } from "@/components/sections/FootwearGridSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { FeaturedSection } from "@/components/sections/FeaturedSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { Footer } from "@/components/layout/Footer";

export default function HomePage() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [focusSearch, setFocusSearch] = useState(false);

  const handleOpenDrawer = (shouldFocusSearch = false) => {
    setFocusSearch(shouldFocusSearch);
    setDrawerOpen(true);
  };

  return (
    <div className="min-h-screen bg-page text-ink">
      <Header onOpenDrawer={handleOpenDrawer} />
      <NavDrawer
        isOpen={drawerOpen}
        focusSearch={focusSearch}
        onClose={() => setDrawerOpen(false)}
      />

      <main>
        <HeroSection />
        <FootwearGridSection />
        <AboutSection />
        <FeaturedSection />
        <GallerySection />
      </main>

      <Footer />
    </div>
  );
}
