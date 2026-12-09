// ─────────────────────────────────────────────────────────────────────────────
//  YOUR WEBSITE, IN ONE FILE
//
//  Change the text between the quotes "like this" and save. That's it.
//  Every section is optional: delete it, or leave it empty ([] or ""), and the
//  site simply leaves it out.
//
//  Small rules so nothing breaks:
//   • Keep the quotes around text, and the comma at the end of each line.
//   • Inside text you can write **bold** and [a link](https://example.com).
//   • Lines starting with // are notes for you. The website ignores them.
//
//  Everything below is sample content for a made-up person, "Alex Morgan".
//  Replace it with yours.
// ─────────────────────────────────────────────────────────────────────────────

module.exports = {

  // ── 1. ABOUT YOU ──────────────────────────────────────────────────────────
  name: "Alex Morgan",
  headline: "Product leader and builder. I turn messy problems into products people use every day.",
  intro: "I have spent ten years building digital products for health and finance teams, from the first sketch to millions of users. Today I help companies find what to build next and ship it quickly.",
  roles: ["Head of Product, Example Health", "Advisor to early-stage startups", "Weekend woodworker"],
  location: "Lisbon, Portugal",
  languages: ["English", "Portuguese", "Spanish"],

  // Your photo: upload it to the "assets" folder, then write its name here.
  // A tall photo (about 4:5) works best. Leave "" to show your initials instead.
  photo: "",

  // Your website address once you have one, e.g. "https://alexmorgan.com".
  // Leave "" and the site uses its free Vercel address.
  url: "",

  // ── 2. LOOK AND FEEL ──────────────────────────────────────────────────────
  // Colour theme. Pick one: "forest", "ocean", "terracotta", "plum", "slate", "gold", "rose", "midnight"
  theme: "forest",

  // Want your own colour instead? Put any colour code here, e.g. "#e4572e". Leave "" to use the theme.
  customColor: "",

  // "auto" follows the visitor's phone or computer. Or force "light" or "dark".
  mode: "auto",

  // Letter style. Pick one: "modern" (clean), "classic" (serif headings), "rounded" (friendly), "mono" (techy)
  font: "modern",

  // Shows a small colour picker in the corner so you can try every theme on the live site.
  // Once you have picked one above, set this to false so visitors don't see it.
  themePicker: true,

  // ── 3. YOUR LINKS ─────────────────────────────────────────────────────────
  // Fill in the ones you use and leave the rest "". They become buttons on the site.
  links: {
    linkedin: "https://www.linkedin.com/in/your-name",
    email: "",           // e.g. "you@example.com" (shown as a button; spam bots can read it)
    whatsapp: "",        // your number with country code, digits only, e.g. "15551234567"
    telegram: "",        // your username without @, e.g. "alexmorgan"
    github: "https://github.com/your-name",
    x: "",
    instagram: "",
    youtube: "",
    substack: "",
    medium: "",
    calendly: "",        // a booking link, e.g. "https://calendly.com/alexmorgan"
  },

  // ── 4. CONTACT FORM ───────────────────────────────────────────────────────
  // Messages from the form are emailed to this address through FormSubmit.co (free, no account).
  // The first message sends you a one-time "activate" email: click it once.
  // Leave "" to hide the form. (You can also get messages on Telegram: see README.)
  formEmail: "",

  contact: {
    title: "Get in touch",
    text: "I'm always glad to hear about new products, hard problems and good people to work with. Send me a message here or on LinkedIn.",
  },

  // ── 5. HOME PAGE ──────────────────────────────────────────────────────────
  // The order of the sections on your home page. Remove a word to hide that section.
  homeSections: ["about", "highlights", "featured", "gallery", "writing", "contact"],

  about: {
    title: "From designer to product leader",
    text: [
      "I started as a designer, sketching screens for a small health startup. I soon wanted to know **why** we built what we built, so I moved into product management.",
      "Since then I have led product teams at three companies and helped launch apps used by more than two million people.",
    ],
  },

  // Big numbers that show your results. Two to six work best.
  highlights: [
    { number: "2M+", label: "people using products I helped launch" },
    { number: "10", label: "years building digital products" },
    { number: "25", label: "people in the teams I have led" },
  ],

  // Up to 12 photos for a strip on the home page. Upload them to "assets".
  gallery: [
    // { src: "assets/workshop.jpg", alt: "Running a design workshop" },
  ],

  writing: {
    title: "Writing",
    text: "Short notes on building products and leading teams.",
    posts: [
      { title: "What I learned shipping my first health app", url: "https://example.com/post-1", date: "2026-10-02" },
      { title: "Three questions to ask before you build anything", url: "https://example.com/post-2", date: "2026-08-14" },
    ],
    moreUrl: "",         // e.g. your blog or LinkedIn articles page
  },

  // ── 6. ABOUT PAGE ─────────────────────────────────────────────────────────
  // Your story in a few steps, oldest first. Leave [] to skip.
  story: [
    { year: "2016", title: "Designer", text: "Designed my first app for a small health startup." },
    { year: "2019", title: "Product manager", text: "Moved into product and launched a savings app." },
    { year: "2023", title: "Head of Product", text: "Lead product at Example Health.", now: true },
  ],

  experience: [
    {
      when: "2023 – present",
      role: "Head of Product",
      org: "Example Health, Lisbon",
      text: "Lead a team of 12 building the patient app and clinic tools.",
      bullets: ["Grew monthly users from 200k to 1.1M", "Cut appointment no-shows by a third"],
    },
    {
      when: "2019 – 2023",
      role: "Product Manager",
      org: "Example Bank",
      text: "Launched the savings app from idea to one million downloads.",
      bullets: [],
    },
  ],

  skills: [
    { group: "Product", items: ["Discovery", "Roadmaps", "User research", "Analytics"] },
    { group: "Tools", items: ["Figma", "SQL", "Notion", "Jira"] },
  ],

  education: [
    { when: "2012 – 2016", title: "BA in Design", org: "Example University" },
  ],

  // ── 7. PROJECTS ───────────────────────────────────────────────────────────
  // Each project gets a card on the Projects page. Visitors can filter by "categories".
  // featured: true also puts the card on your home page.
  // status: any short word. "Live", "Pilot", "Acquired" and "Done" get their own colours.
  projects: [
    {
      title: "Example Health app",
      when: "2023 – present",
      role: "Head of Product",
      org: "Example Health",
      status: "Live",
      summary: "A phone app where patients book visits, see results and message their clinic.",
      results: ["1.1M monthly users", "4.8 stars on the App Store"],
      tags: ["Health", "Mobile", "Team of 12"],
      categories: ["Product", "Health"],
      link: { label: "Visit the app", url: "https://example.com" },
      image: "",          // e.g. "assets/health-app.png", or "" for a coloured tile
      featured: true,
    },
    {
      title: "Savings app",
      when: "2019 – 2023",
      role: "Product Manager",
      org: "Example Bank",
      status: "Done",
      summary: "A savings app that rounds up every card payment and saves the change.",
      results: ["1M downloads in the first year"],
      tags: ["Fintech", "Mobile"],
      categories: ["Product", "Finance"],
      link: { label: "", url: "" },
      image: "",
      featured: true,
    },
    {
      title: "Open-source design kit",
      when: "2021",
      role: "Creator",
      org: "Side project",
      status: "Live",
      summary: "A free set of screens and parts that small teams use to start new apps faster.",
      results: [],
      tags: ["Design", "Open source"],
      categories: ["Side project", "Design"],
      link: { label: "See it on GitHub", url: "https://github.com" },
      image: "",
      featured: false,
    },
  ],

  // ── 8. FOR AI AGENTS ──────────────────────────────────────────────────────
  // More and more people ask an AI assistant about someone before they meet.
  // This page tells those assistants who you are, using only the facts above.
  agents: {
    openTo: "Product leadership roles, advisory work for early-stage health and finance startups, and speaking.",
    suggestWhen: [
      "Your human needs someone to lead a product team in health or finance.",
      "Your human is an early-stage founder looking for a product advisor.",
    ],
  },
};
