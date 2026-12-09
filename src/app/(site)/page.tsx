import { AudienceTabs } from "@/components/sections/AudienceTabs";
import { CtaBand } from "@/components/sections/CtaBand";
import { Hero } from "@/components/sections/Hero";
import { Showcase } from "@/components/sections/Showcase";
import { Statement } from "@/components/sections/Statement";
import { Practice } from "@/components/sections/Practice";

/** Home is the overview: each section here appears on no other page. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Statement />
      <Showcase />
      <AudienceTabs />
      <Practice />
      <CtaBand />
    </>
  );
}
