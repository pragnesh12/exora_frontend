/**
 * Every word, package, service and link on the site lives in this file.
 *
 * Anything in [SQUARE BRACKETS] is a placeholder. Replace it before launch.
 * Run `npm run check:content` to list the ones that are left.
 *
 * In headings, *asterisks* mark the gold italic accent word.
 */

export type SceneName =
  | "haldi"
  | "mehendi"
  | "sangeet"
  | "wedding"
  | "reception"
  | "engagement";

export type Reel = {
  id: string;
  title: string;
  /** Video file inside /public. The illustrated scene shows if it is missing. */
  src: string;
  /** Optional still frame inside /public. The scene is used if it is missing. */
  poster: string;
  scene: SceneName;
};

export type Package = {
  id: string;
  name: string;
  summary: string;
  /** Free text, so this can also be something like "Message us for pricing". */
  price: string;
  inclusions: string[];
  cta: string;
  message: string;
};

export type Service = {
  name: string;
  description: string;
  status: "available" | "coming-soon";
};

export type Faq = {
  question: string;
  answer: string;
  /** Shows a visible "Draft answer" tag. Set to false once approved. */
  needsReview: boolean;
};

export const site = {
  name: "Exora Events",
  /** Your live address, for example https://exoraevents.com (no slash at the end). */
  url: "https://exoraevents.com",
  city: "Mumbai",
  /** With country code, for example +91 98765 43210. */
  whatsapp: "+91 98765 43210",
  instagram: {
    handle: "@exoraevents",
    /** For example https://www.instagram.com/yourhandle */
    url: "https://www.instagram.com/exoraevents",
  },
  facebook: {
    label: "Facebook",
    url: "https://www.facebook.com/exoraevents",
  },
  deliveryTime: "48 hours",

  seo: {
    title: "Exora Events | Wedding and function reels",
    description:
      "Wedding and function reels, shot vertically and edited to share. Haldi, mehendi, sangeet, wedding, reception and more.",
    ogAlt: "Exora Events. Your moments, reel ready.",
  },

  nav: [
    { label: "Reels", href: "#reels" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Packages", href: "#packages" },
    { label: "Our vision", href: "#vision" },
    { label: "FAQ", href: "#faq" },
  ],
  navCta: "Book a Reel",

  whatsappMessage:
    "Hi Exora Events, I would like to book a reel shoot for my function.",

  hero: {
    headline: ["Your moments,", "*reel* ready."],
    subline: "Wedding and function reels, shot and edited to share.",
    primaryCta: "Book on WhatsApp",
    secondaryCta: "Watch our reels",
  },

  occasions: [
    "Haldi",
    "Mehendi",
    "Sangeet",
    "Wedding",
    "Reception",
    "Engagement",
    "Birthday",
  ],

  reelsSection: {
    heading: "Press play on the *celebration*",
    intro: "Swipe through, then tap any reel to watch it full screen with sound.",
    placeholderNote: "This reel is on its way.",
  },

  /** Change each title and scene to match the video you put in that slot. */
  reels: [
    { id: "reel-1", title: "Haldi", src: "/reels/reel-1.mp4", poster: "/reels/reel-1.jpg", scene: "haldi" },
    { id: "reel-2", title: "Mehendi", src: "/reels/reel-2.mp4", poster: "/reels/reel-2.jpg", scene: "mehendi" },
    { id: "reel-3", title: "Sangeet", src: "/reels/reel-3.mp4", poster: "/reels/reel-3.jpg", scene: "sangeet" },
    { id: "reel-4", title: "Wedding", src: "/reels/reel-4.mp4", poster: "/reels/reel-4.jpg", scene: "wedding" },
    { id: "reel-5", title: "Reception", src: "/reels/reel-5.mp4", poster: "/reels/reel-5.jpg", scene: "reception" },
    { id: "reel-6", title: "Engagement", src: "/reels/reel-6.mp4", poster: "/reels/reel-6.jpg", scene: "engagement" },
  ] satisfies Reel[] as Reel[],

  how: {
    heading: "From first message to *final cut*",
    steps: [
      {
        id: "book",
        title: "Book",
        text: "Message us on WhatsApp with your function, date and city. We confirm whether we are free.",
      },
      {
        id: "plan",
        title: "Plan",
        text: "Tell us the rituals, people and little details that matter, and the mood you want. We build the shoot around them.",
      },
      {
        id: "shoot",
        title: "Shoot",
        text: "We film your function vertically from the first frame, so every shot is made for the phone screen.",
      },
      {
        id: "receive",
        title: "Receive",
        text: "Your finished reel arrives within 48 hours, edited and ready to post.",
      },
    ],
  },

  why: {
    heading: "Made for the screen *everyone* is holding",
    vertical: {
      title: "Vertical-first shooting",
      text: "We frame for 9:16 while filming. Nothing gets cropped out later to make it fit.",
    },
    story: {
      title: "Story-led editing",
      text: "Each reel has a beginning, a build and a finish, not just a string of pretty clips.",
      beats: ["Arrival", "Ritual", "Dance", "Farewell"],
    },
    music: {
      title: "Music-matched cuts",
      text: "Every cut lands on the beat of your track.",
    },
    delivery: {
      title: "Delivery in",
      text: "From the end of your shoot to a reel you can share.",
    },
  },

  packagesSection: {
    heading: "Choose how much to *remember*",
    intro: "Pick the closest fit. We settle the details together on WhatsApp.",
  },

  packages: [
    {
      id: "single-function",
      name: "Single Function",
      summary: "For one event: a haldi, a sangeet, a birthday.",
      price: "₹7,999",
      inclusions: [
        "Up to 4 hours of vertical coverage",
        "1 edited highlight reel (45–60 sec)",
        "Music-matched cuts & colour grading",
        "1 round of edits included",
      ],
      cta: "Book Single Function",
      message:
        "Hi Exora Events, I am interested in the Single Function reel package. My function is on ",
    },
    {
      id: "wedding-day",
      name: "Wedding Day",
      summary: "For the day you both say yes.",
      price: "₹14,999",
      inclusions: [
        "Full-day vertical wedding coverage",
        "2 edited highlight reels (60 sec each)",
        "Priority delivery within 48 hours",
        "2 rounds of edits included",
      ],
      cta: "Book Wedding Day",
      message:
        "Hi Exora Events, I am interested in the Wedding Day reel package. Our wedding is on ",
    },
    {
      id: "full-celebration",
      name: "Full Celebration",
      summary: "For every function, start to finish.",
      price: "₹29,999",
      inclusions: [
        "Haldi, Mehendi, Sangeet, Wedding & Reception",
        "Up to 5 vertical reels + same-day teaser",
        "Dedicated on-site reel director",
        "2 rounds of edits per reel",
      ],
      cta: "Book Full Celebration",
      message:
        "Hi Exora Events, I am interested in the Full Celebration reel package. Our functions are from ",
    },
  ] satisfies Package[] as Package[],

  vision: {
    heading: "Today reels. Tomorrow, your *entire celebration*.",
    intro:
      "Reel shooting is the one service we offer right now. This is where we are headed next.",
    availableLabel: "Available now",
    comingSoonLabel: "Coming soon",
  },

  /** Change status to "available" when a service launches. */
  services: [
    {
      name: "Reel Shooting",
      description: "Weddings and functions, shot and edited as vertical reels.",
      status: "available",
    },
    {
      name: "Planning",
      description: "Timelines, budgets and the running order.",
      status: "coming-soon",
    },
    {
      name: "Decor",
      description: "Mandaps, flowers, lighting and styling.",
      status: "coming-soon",
    },
    {
      name: "Vendor Management",
      description: "One contact for everyone working on your event.",
      status: "coming-soon",
    },
    {
      name: "End-to-End Weddings",
      description: "The whole celebration, in one pair of hands.",
      status: "coming-soon",
    },
  ] satisfies Service[] as Service[],

  faqSection: {
    heading: "Before you *book*",
    intro: "Asking something else? Message us and a person will reply.",
    cta: "Ask on WhatsApp",
    reviewLabel: "Draft answer, to be reviewed",
  },

  faqs: [
    {
      question: "How early should we book?",
      answer:
        "We suggest booking 2 to 4 weeks ahead, and earlier in peak wedding season. If your date is close, message us anyway and we will tell you if we are free.",
      needsReview: false,
    },
    {
      question: "What do you need from us before the shoot?",
      answer:
        "The venue, the timings, a contact person on the day and a short list of moments you do not want missed. Reference reels you like are helpful too.",
      needsReview: false,
    },
    {
      question: "When will we get our reel?",
      answer:
        "Within 48 hours of the shoot, delivered straight to you in full quality and ready to share.",
      needsReview: false,
    },
    {
      question: "Can we choose the music and ask for changes?",
      answer:
        "Yes, send us the track you have in mind before we edit. Your package includes up to 2 rounds of revisions.",
      needsReview: false,
    },
    {
      question: "Do you travel outside your city?",
      answer:
        "We are based in Mumbai. For destination weddings and functions elsewhere, travel and stay are billed at actuals.",
      needsReview: false,
    },
    {
      question: "Do you plan or manage weddings as well?",
      answer:
        "Not yet. Today we only shoot and edit reels. Planning, decor and full wedding management are coming soon.",
      needsReview: false,
    },
  ] satisfies Faq[] as Faq[],

  form: {
    heading: "Tell us the *date*",
    intro:
      "Fill this in and WhatsApp opens with your details already written. You just press send.",
    submit: "Continue on WhatsApp",
    successTitle: "Your message is ready",
    successText:
      "WhatsApp should have opened with your details. Press send there to reach us. If it did not open, use the button below.",
    successCta: "Open WhatsApp",
    again: "Edit my details",
  },

  footer: {
    line: "Wedding and function reels, shot and edited to share.",
  },
};

export type Site = typeof site;
