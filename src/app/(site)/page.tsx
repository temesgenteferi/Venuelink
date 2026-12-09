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
      {/* Comparing: the same section in the dark theme. Keep one. */}
      <Testimonial theme="dark" />
      <CtaBand />
      {/* Comparing: the closing band in the light theme. Keep one. */}
      <CtaBand theme="light" />
    </>
  );
}
