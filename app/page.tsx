import { Suspense, ReactNode } from 'react';
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Solution from "@/components/Solution";
import ValueProposition from "@/components/ValueProposition";
import ProductShowcase from "@/components/ProductShowcase";
import Testimonials3 from "@/components/Testimonials3";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import { Metadata } from 'next';

// Add metadata for SEO
export const metadata: Metadata = {
  title: 'Apex Focus - Clean, Sustained Energy for Peak Performance',
  description: 'Apex Focus delivers clean, sustained energy and razor-sharp mental clarity for high-performers. Experience the transformation from constant fatigue to effortless productivity. No jitters, no crash, just sustained excellence.',
  keywords: 'energy drink, mental clarity, nootropics, sustained energy, focus, productivity, clean energy, performance enhancement, L-Theanine, Rhodiola Rosea',
};

export default function Home(): JSX.Element {
  return (
    <>
      <Suspense fallback={<div>Loading...</div>}>
        <Header />
      </Suspense>
      <main>
        {/* Apex Focus - Clean, sustained energy and mental clarity for high-performers */}
        <Hero />
        <Problem />
        <Solution />
        <ValueProposition />
        <ProductShowcase />
        <Testimonials3 />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
