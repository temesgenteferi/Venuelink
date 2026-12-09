import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/CtaBand";
import { Faq } from "@/components/sections/Faq";
import { flowMoments } from "@/components/sections/moments";
import { PageHero } from "@/components/sections/PageHero";
import { Walkthrough } from "@/components/sections/Walkthrough";
import { AssistChip } from "@/components/ui/AssistChip";
import { Button } from "@/components/ui/Button";
import { flowDetail } from "@/lib/content";

export const metadata: Metadata = {
  title: "How It Works",
  description: "Describe, Match, Request, Quote, Confirm, Host. How one request becomes the right room, with people deciding at every step.",
};

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        label="How It Works"
        lead="From First Idea"
        accent="to the Evening"
        tail="Itself"
        lede="One request moves through six steps. Each one shows who is acting, and you decide at every turn."
        image={{ src: "/images/people/planner-tablet-table.webp", alt: "An organizer writing an event request on a tablet", position: "58% center" }}
        moment={<AssistChip float title="Step 2 of 6: Matching" meta="Checking dates, capacity and budget" />}
      >
        <Button href="/assist#describe" variant="light">
          Describe Your Event
        </Button>
        <Button href="#steps" variant="subtle">
          See the Steps
        </Button>
      </PageHero>

      <Walkthrough id="steps" label="Step by Step" lead="Who Does What," accent="at Every Step" steps={flowDetail} moments={flowMoments} />


      <Faq />

      <CtaBand
        flushTop
        label="Try the First Step"
        lead="Start With"
        accent="One Request"
        primary={{ label: "Describe Your Event", href: "/assist#describe" }}
        secondary={{ label: "Find a Venue", href: "/venues" }}
      />
    </>
  );
}
