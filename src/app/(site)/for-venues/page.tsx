import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/CtaBand";
import { venueMoments } from "@/components/sections/moments";
import { PageHero } from "@/components/sections/PageHero";
import { PhotoList, ReasonCard } from "@/components/sections/TrustGrid";
import { VenueStepsStage } from "@/components/sections/VenueSteps";
import { AssistChip } from "@/components/ui/AssistChip";
import { Button } from "@/components/ui/Button";
import { venuePoints, venueSteps } from "@/lib/content";

export const metadata: Metadata = {
  title: "For Venues",
  description: "Receive event requests that already fit your rooms, dates and price range, with the full brief up front.",
};

export default function ForVenuesPage() {
  return (
    <>
      <PageHero
        label="For Venues"
        lead="Requests That"
        accent="Already Fit"
        tail="Your Rooms"
        lede="Assist checks capacity, dates and price range before a request reaches you, and every request arrives with the full brief. Your team decides what to accept."
        image={{ src: "/images/people/venue-manager-walking.webp", alt: "A venue manager reading a new request on her laptop as she walks through the building", position: "center" }}
        moment={<AssistChip float title="Quote Viewed by the Organizer" meta="Main Hall · date held 7 days" />}
      >
        <Button href="#list" variant="light">
          List Your Venue
        </Button>
        <Button href="/how-it-works" variant="subtle">
          How It Works
        </Button>
      </PageHero>

      <PhotoList
        id="benefits-title"
        label="Why List With Us"
        lead="Less Back and Forth,"
        accent="Better Fits"
        intro="Spend your time on events that suit your spaces, not on requests that never could."
        items={venuePoints}
        image={{ src: "/images/people/venue-hosts-walking.webp", alt: "Two venue managers walking and talking along a colonnade", position: "50% 70%" }}
        overlayAt="top"
        overlay={
          <ReasonCard
            title="Why This Request Reached You"
            reasons={["Main Hall seats 180", "Saturday, 14 Nov 2026 is open", "Within your price range"]}
            action="Reply With a Quote"
          />
        }
        flip
      />

      <VenueStepsStage id="list" label="How It Works for Venues" lead="Four Steps to Your" accent="Next Booking" steps={venueSteps} moments={venueMoments} />

      <CtaBand
        label="List Your Venue"
        lead="Your Rooms,"
        accent="Matched"
        tail="to the Right Events."
        primary={{ label: "List Your Venue", href: "#list" }}
        secondary={{ label: "How It Works", href: "/how-it-works" }}
      />
    </>
  );
}
