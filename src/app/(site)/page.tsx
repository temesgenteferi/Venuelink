import { Audiences } from "@/components/sections/Audiences";
import { CtaBand } from "@/components/sections/CtaBand";
import { Hero } from "@/components/sections/Hero";
import { Showcase } from "@/components/sections/Showcase";
import { Statement } from "@/components/sections/Statement";
import { Story } from "@/components/sections/Story";

/** Home is the overview: each section here appears on no other page. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Statement />
      <Showcase />
      <Audiences />
      <Story />
      <CtaBand />
    </>
  );
}
