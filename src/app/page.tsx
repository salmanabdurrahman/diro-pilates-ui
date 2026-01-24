"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  HeroSection,
  FeaturesSection,
  StudiosSection,
  HowItWorksSection,
  CTASection,
} from "@/components/section";

export default function HomePage() {
  return (
    <>
      <Header />
      <HeroSection />
      <FeaturesSection />
      <StudiosSection />
      <HowItWorksSection />
      <CTASection />
      <Footer />
    </>
  );
}
