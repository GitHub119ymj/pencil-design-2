"use client";

import { useState } from "react";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import BentoGrid from "./components/BentoGrid";
import AppPreview from "./components/AppPreview";
import BrandStory from "./components/BrandStory";
import Reviews from "./components/Reviews";
import DownloadCTA from "./components/DownloadCTA";
import Subscribe from "./components/Subscribe";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";

export default function Home() {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <>
      <Navigation onCartOpen={() => setCartOpen(true)} />
      <main>
        <Hero />
        <BentoGrid />
        <AppPreview />
        <BrandStory />
        <Reviews />
        <DownloadCTA />
        <Subscribe />
      </main>
      <Footer />
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
