import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { PanelGrid } from "@/components/sections/PanelGrid";
import { PhotoList, ReasonCard } from "@/components/sections/TrustGrid";
import { Section } from "@/components/sections/Section";
import { SectionHead } from "@/components/sections/SectionHead";
import { AssistChip } from "@/components/ui/AssistChip";
import { Button } from "@/components/ui/Button";
import { EventBriefForm } from "@/components/ui/EventBriefForm";
import { assistDoes, assistNever } from "@/lib/content";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Assist",
  description: "Assist reads your request, matches venues and explains every match. It never books for you.",
};

export default function AssistPage() {
  return (
    <>
      <PageHero
        label="Assist"
        lead="The Assistant That"
        accent="Shows Its Work"
        lede="Assist is the part of Venuelink that reads your request and finds rooms that fit. It always says what it did and why, and it never books for you."
        image={{ src: "/images/people/planner-tablet-bench.webp", alt: "An organizer reading Assist suggestions on a tablet", position: "60% center" }}
        moment={<AssistChip float title="Removed The Glasshouse" meta="Seats 90, your list is 180" />}
      >
        <Button href="#describe" variant="light">
          Describe Your Event
        </Button>
        <Button href="/how-it-works" variant="subtle">
          How It Works
        </Button>
      </PageHero>

      <Section id="describe" labelledBy="describe-title">
        <div className={styles.split}>
          <div className={styles.copy}>
            <SectionHead id="describe-title" label="Describe" lead="Write It the Way You" accent="Would Say It" />
            <p className={styles.body}>
              A few lines is enough. Tell us the date, the guest count, a rough budget and the feel you want, and the Venuelink team
              will reply by email with rooms that fit.
            </p>
            <ul className={styles.helps}>
              <li>Your date, and how firm it is</li>
              <li>Guests, seated or standing</li>
              <li>A budget range and the feel you want</li>
            </ul>
          </div>
          <EventBriefForm className={styles.form} />
        </div>
      </Section>

      <PhotoList
        id="does-title"
        label="What Assist Does"
        lead="Four Jobs,"
        accent="Named"
        tail="Every Time"
        intro="Whenever Assist acts, it labels the action in plain words, like Matched to Your Date and Budget, and lists the reasons."
        items={assistDoes}
        image={{ src: "/images/people/hands-laptop.webp", alt: "Hands typing an event request on a laptop", position: "center 55%" }}
        overlay={
          <ReasonCard
            title="What Assist Understood"
            reasons={["Product launch", "180 guests, seated", "Saturday, 14 Nov 2026"]}
            action="Correct a Detail"
          />
        }
        flip
      />

      <Section labelledBy="never-title" theme="indigo">
        <SectionHead id="never-title" label="What Assist Never Does" live lead="Some Decisions Stay" accent="With People" />
        <PanelGrid items={assistNever} columns={3} standalone />
      </Section>

      <CtaBand
        label="See It for Yourself"
        lead="Write Your Request,"
        accent="Check Every Match"
        primary={{ label: "Describe Your Event", href: "#describe" }}
        secondary={{ label: "Find a Venue", href: "/venues" }}
      />
    </>
  );
}
