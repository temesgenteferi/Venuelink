import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { RequestTipsPractice } from "@/components/sections/RequestTips";
import { Section } from "@/components/sections/Section";
import { SectionHead } from "@/components/sections/SectionHead";
import { PhotoList, ReasonCard } from "@/components/sections/TrustGrid";
import { VenueBrowser } from "@/components/sections/VenueBrowser";
import { Button } from "@/components/ui/Button";
import { QuoteCard } from "@/components/ui/QuoteCard";
import { organizerPoints } from "@/lib/content";

export const metadata: Metadata = {
  title: "Find a Venue",
  description:
    "Browse venues for launches, dinners, talks and conferences, or describe your event once and compare quotes from the rooms that fit. The final call stays yours.",
};

/** Organizers and venues on one page: why it helps, the rooms themselves, then how it plays out. */
export default function FindAVenuePage() {
  return (
    <>
      <PageHero
        label="For Organizers"
        lead="Less Searching,"
        accent="More Hosting"
        lede="Browse the rooms on Venuelink, or describe your event once and get a shortlist that fits your date, guests and budget. You stay in charge of every decision."
        image={{ src: "/images/people/planner-blue-pencil.webp", alt: "An event planner smiling as she talks through venue options with a colleague", position: "100% center" }}
        moment={<QuoteCard date="The Glasshouse, Amsterdam" team="Dinner · 90 seated" status="Date Open" />}
      >
        <Button href="/assist#describe" variant="light">
          Describe Your Event
        </Button>
        <Button href="#browse" variant="subtle">
          Browse Venues
        </Button>
      </PageHero>

      <PhotoList
        id="why-title"
        label="Why Venuelink"
        lead="Built for the"
        accent="People Who Plan"
        intro="Whether it is a summit, a launch or a team dinner, the hard part is the back and forth. Venuelink keeps it in one place."
        items={organizerPoints}
        image={{ src: "/images/people/planner-laughing.webp", alt: "A planner laughing during a conversation about her event", position: "40% 30%" }}
        overlay={
          <ReasonCard
            title="Your Quotes, Side by Side"
            reasons={["Harbor Hall · date held 7 days", "The Foundry Stage · date held 3 days", "Both include staging and sound"]}
            action="Compare Quotes"
          />
        }
      />

      <Section id="browse" labelledBy="browse-title">
        <SectionHead
          id="browse-title"
          label="Venues"
          lead="Find a Room That"
          accent="Fits"
          intro="Filter by the kind of event you are planning. Each card shows capacity and what the room is best for."
        />
        <VenueBrowser />
      </Section>

      <Section id="tips" labelledBy="tips-title" theme="dark">
        <SectionHead
          id="tips-title"
          label="Before You Write"
          live
          lead="What to Put in"
          accent="Your Request"
          intro="Four details that help venues reply quickly and help Assist sort the rooms."
        />
        <RequestTipsPractice />
      </Section>

      <CtaBand
        label="Not Sure Where to Start"
        lead="Know What You Need?"
        accent="Send One Request."
        primary={{ label: "Describe Your Event", href: "/assist#describe" }}
        secondary={{ label: "How It Works", href: "/how-it-works" }}
      />
    </>
  );
}
