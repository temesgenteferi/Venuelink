/*
 * Site copy and sample data. Brand rules: Title Case headings, sentence case body,
 * no em dashes, no invented statistics. Venue listings below are sample data for
 * layout only and must be replaced with real listings before launch.
 */

export type NavItem = { label: string; href: string };

export type FlowStep = {
  step: string;
  title: string;
  body: string;
};

export type Point = { title: string; body: string };

export type Venue = {
  slug: string;
  name: string;
  city: string;
  kind: string;
  seated: number;
  standing: number;
  tags: string[];
  /** Why Assist would surface it, in the brand's "name what AI did" voice. */
  fit: string;
  /** Photo in public/images/venues, cropped 4:3, and what it shows. */
  photo: string;
  alt: string;
};

export const nav: NavItem[] = [
  { label: "How It Works", href: "/how-it-works" },
  { label: "Find a Venue", href: "/venues" },
  { label: "For Venues", href: "/for-venues" },
  { label: "Assist", href: "/assist" },
];

export const footerLinks: { heading: string; links: NavItem[] }[] = [
  {
    heading: "Platform",
    links: [
      { label: "How It Works", href: "/how-it-works" },
      { label: "Assist", href: "/assist" },
    ],
  },
  {
    heading: "For You",
    links: [
      { label: "Find a Venue", href: "/venues" },
      { label: "For Venues", href: "/for-venues" },
      { label: "Contact", href: "/assist#describe" },
    ],
  },
];

/** Longer copy for the How It Works page, one entry per flow step. */
export const flowDetail: { step: string; title: string; body: string; who: string }[] = [
  {
    step: "01 Describe",
    title: "Tell Us About the Event Once",
    body: "Write it in plain words: a product launch for 180 guests on Saturday, 14 Nov 2026, somewhere with daylight and a stage. Assist reads the date, guest count, budget and style from what you wrote, and shows you what it understood before anything else happens.",
    who: "You write, Assist reads",
  },
  {
    step: "02 Match",
    title: "See Venues That Actually Fit",
    body: "Assist checks availability, capacity and budget, then shortlists the rooms that fit. Every match comes with its reasons, like the date being open or the room seating 180, so you can see why it is there and remove it if it is not right.",
    who: "Assist suggests",
  },
  {
    step: "03 Request",
    title: "Choose Who to Ask",
    body: "You decide which venues receive your request. Venue teams get the full brief in one message, so nobody needs to ask the same questions twice.",
    who: "You decide",
  },
  {
    step: "04 Quote",
    title: "Compare Every Quote in One View",
    body: "Quotes arrive in the same format: price, what is included and how long the date is held. Assist lines them up side by side and points out the differences, without choosing for you.",
    who: "Venues reply, Assist organizes",
  },
  {
    step: "05 Confirm",
    title: "Confirm the Room That Feels Right",
    body: "When you are ready, you confirm one venue and the others are told politely. Nothing is booked until a person says yes, on both sides.",
    who: "You and the venue confirm",
  },
  {
    step: "06 Host",
    title: "Keep Every Detail Together",
    body: "Contacts, timings, floor plans and notes stay with the booking, shared with you and the venue team, from the first message to the evening itself.",
    who: "Everyone stays in step",
  },
];

export const assistDoes: Point[] = [
  { title: "Reads Your Request", body: "Picks out the date, guest count, budget and style from the words you write, and shows you what it understood." },
  { title: "Matches Venues", body: "Checks availability, capacity and price against your brief and shortlists the rooms that fit." },
  { title: "Explains Every Match", body: "Each suggestion lists its reasons, so you can check them and remove anything that is wrong." },
  { title: "Keeps Quotes Together", body: "Lines up replies in one format and points out the differences between them." },
];

export const assistNever: Point[] = [
  { title: "Books for You", body: "Confirming a venue is always a person's decision." },
  { title: "Sends Without Asking", body: "Your request only reaches the venues you pick." },
  { title: "Hides Its Reasons", body: "If Assist cannot explain a match, it does not show it." },
];

export const organizerPoints: Point[] = [
  { title: "One Brief, Not Ten Emails", body: "Describe the event once. Every venue you choose gets the same complete request." },
  { title: "Matches You Can Check", body: "Each suggested venue shows why it fits your date, guests and budget." },
  { title: "Quotes in the Same Format", body: "Compare price, inclusions and holds side by side instead of across inboxes." },
  { title: "Your Decision, Always", body: "Assist does the sorting. You choose who to ask and which room to book." },
];

export const venuePoints: Point[] = [
  { title: "Requests That Already Fit", body: "Organizers reach you after Assist has checked your capacity, dates and price range." },
  { title: "The Full Brief, Up Front", body: "Date, guests, budget and style arrive in one message, so you can quote straight away." },
  { title: "Quote in a Clear Format", body: "Send price, inclusions and how long you hold the date, in a layout organizers can compare." },
  { title: "You Choose What to Accept", body: "Nothing is booked until your team confirms it." },
];

export const venueSteps: FlowStep[] = [
  { step: "01 List", title: "Describe Your Spaces", body: "Rooms, capacities, layouts and the kinds of events you host best." },
  { step: "02 Receive", title: "Get Requests That Fit", body: "Only events that match your rooms and calendar reach your team." },
  { step: "03 Quote", title: "Reply in One Place", body: "Send a clear quote and hold the date while the organizer decides." },
  { step: "04 Host", title: "Confirm and Prepare", body: "Share timings, contacts and notes with the organizer in one booking." },
];

/** Sample listings for layout. Replace with real venues before launch. */
export const venues: Venue[] = [
  { slug: "harbor-hall", name: "Harbor Hall", city: "Lisbon", kind: "Waterfront Hall", seated: 180, standing: 300, tags: ["Launches", "Summits"], fit: "Matched to a 180-guest launch", photo: "/images/venues/harbor-hall.webp", alt: "A wood-lined hall with tiered seating around a stage set with a grand piano and drums" },
  { slug: "the-glasshouse", name: "The Glasshouse", city: "Amsterdam", kind: "Glass Foyer", seated: 90, standing: 160, tags: ["Dinners", "Receptions"], fit: "Daylight and lounge seating", photo: "/images/venues/the-glasshouse.webp", alt: "A bright foyer with tall windows, lounge seating and large artworks" },
  { slug: "atelier-nine", name: "Atelier Nine", city: "Paris", kind: "Studio Loft", seated: 60, standing: 120, tags: ["Workshops", "Showcases"], fit: "Flexible layout for workshops", photo: "/images/venues/atelier-nine.webp", alt: "A white gallery space with framed works on the walls and a sculpture on a low plinth" },
  { slug: "riverside-library", name: "Riverside Library Rooms", city: "London", kind: "Heritage Rooms", seated: 120, standing: 200, tags: ["Talks", "Dinners"], fit: "Heritage setting for talks and dinners", photo: "/images/venues/riverside-library.webp", alt: "A long heritage corridor of display cases and polished parquet, lit from a window at the far end" },
  { slug: "lantern-hall", name: "Lantern Hall", city: "Kyoto", kind: "Banquet Hall", seated: 240, standing: 400, tags: ["Dinners", "Receptions"], fit: "Lantern ceiling for gala dinners", photo: "/images/venues/lantern-hall.webp", alt: "A banquet hall under a ceiling of paper lanterns, with a painted mural along the far wall" },
  { slug: "the-foundry-stage", name: "The Foundry Stage", city: "Berlin", kind: "Converted Foundry", seated: 400, standing: 650, tags: ["Conferences", "Launches"], fit: "Main stage for large conferences", photo: "/images/venues/the-foundry-stage.webp", alt: "A large dark auditorium with rows of seats facing the stage and a control desk in the middle" },
];

/** Find a Venue: what makes a request easy to match. */
export const requestTips: Point[] = [
  { title: "Your Date, and How Firm It Is", body: "One fixed date or a few options both work. Say which, so venues hold the right one." },
  { title: "Guests, Seated or Standing", body: "Rooms are measured both ways. A dinner for 90 and a reception for 160 suit different spaces." },
  { title: "A Budget Range", body: "A rough range is enough. It keeps the shortlist to rooms you would actually book." },
  { title: "The Feel You Want", body: "Daylight, a stage, a garden or somewhere quiet. Small details help sort the rooms." },
];

export const venueFilters = ["All Venues", "Launches", "Dinners", "Receptions", "Talks", "Conferences", "Workshops"];

/** Home statement band: bold lead-in, then the sentence. */
export const statementPoints: { title: string; body: string }[] = [
  { title: "What It Does", body: "One request reaches the venues that fit your date, guests and budget, and the replies come back in one place." },
  { title: "Who Decides", body: "Assist reads, matches and sorts. You choose who to ask, and you confirm the room. So does the venue team." },
  { title: "What It Replaces", body: "The week of back-and-forth emails, the spreadsheet of quotes and the calls to check a date is still free." },
];

export const faqs: { q: string; a: string }[] = [
  { q: "Does Assist book venues for me?", a: "No. Assist reads your request, shortlists venues and lines up the quotes. Confirming a venue is always a person's decision, on your side and on the venue's." },
  { q: "Who receives my request?", a: "Only the venues you pick from the shortlist. Nothing is sent until you choose, and you can add or remove venues at any time." },
  { q: "How does Assist decide which venues fit?", a: "It checks the date, guest count, budget and style you described against each venue's rooms and calendar. Every match shows its reasons so you can check them." },
  { q: "Can I correct what Assist understood?", a: "Yes. Before anything else happens, Assist shows what it read from your request. Change any detail and the shortlist updates." },
  { q: "How do venues join Venuelink?", a: "Venue teams list their spaces with capacities, layouts and the events they host best. They then receive requests that already fit." },
  { q: "What happens after I confirm a venue?", a: "The other venues are told politely, and the booking keeps contacts, timings and notes together for you and the venue team." },
];
