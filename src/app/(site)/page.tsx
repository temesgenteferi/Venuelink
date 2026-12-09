import { AudienceTabs } from "@/components/sections/AudienceTabs";
import { CtaBand } from "@/components/sections/CtaBand";
import { Hero } from "@/components/sections/Hero";
import { Showcase } from "@/components/sections/Showcase";
import { Statement } from "@/components/sections/Statement";
import { Testimonial } from "@/components/sections/Testimonial";

/** Home is the overview: each section here appears on no other page. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Statement />
      <Showcase />
      <AudienceTabs />
      <Testimonial />
      {/* Comparing: closing band as a photo card (above) and with lines (below). Keep one. */}
      <CtaBand variant="photo" />
      <CtaBand />
    </>
  );
}
