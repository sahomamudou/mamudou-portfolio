// Content for /notes, /now and /uses. Edit freely: these are drafts for Mamudou to correct.

/* ------------------------------------------------------------------ */
/* /now: what I'm focused on at the moment                             */
/* ------------------------------------------------------------------ */

export const now = {
  updated: "2026-12-03", // change this date whenever you update the list
  location: "Lamin, The Gambia",
  groups: [
    {
      title: "Work",
      items: [
        "Full-time developer and instructor at JassehCodeCamp.",
        "Working with the JCC team on Boutique.gm and onboarding more local shops.",
      ],
    },
    {
      title: "Teaching",
      items: ["Mentoring JCC students on frontend web development.", "Taking on new students for private coding classes."],
    },
    {
      title: "Building",
      items: ["Bantaba Digital, my web studio for Gambian businesses (launching soon).", "The free learning hub on this site: roadmap, cheat sheets and project ideas."],
    },
    {
      title: "Learning",
      items: ["Going deeper into Next.js and TypeScript."],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* /uses: my setup                                                     */
/* ------------------------------------------------------------------ */

export type UsesItem = { name: string; text: string; href?: string };

export const uses: { title: string; items: UsesItem[] }[] = [
  {
    title: "Computer",
    items: [
      { name: "Dell Inspiron 14 5491 2-in-1", text: "Intel Core i5 (10th gen) with 8 GB of RAM. Proof that you don't need an expensive laptop to learn and build real projects." },
      { name: "Windows 11", text: "With Git Bash and PowerShell for the terminal." },
    ],
  },
  {
    title: "Editor",
    items: [
      { name: "VS Code", text: "My main code editor.", href: "https://code.visualstudio.com/" },
      { name: "Cursor", text: "A VS Code-based editor with AI built in.", href: "https://cursor.com/" },
    ],
  },
  {
    title: "Editor extensions",
    items: [
      { name: "Prettier", text: "Formats my code on save, so it always looks tidy." },
      { name: "Tailwind CSS IntelliSense", text: "Autocomplete and previews for Tailwind classes." },
      { name: "ES7+ React snippets", text: "Shortcuts for common React code." },
      { name: "Auto Rename Tag", text: "Renames the closing HTML tag when I change the opening one." },
      { name: "Live Server", text: "Reloads plain HTML pages in the browser as I save. Great for beginners." },
      { name: "Postman", text: "Test APIs without leaving the editor." },
    ],
  },
  {
    title: "Development",
    items: [
      { name: "Google Chrome", text: "With DevTools open most of the day." },
      { name: "Git & GitHub", text: "Version control for every project, plus the GitHub CLI.", href: "https://github.com/" },
      { name: "Node.js", text: "Runs the tools behind React and Next.js projects.", href: "https://nodejs.org/" },
      { name: "Python", text: "For scripts and small utilities." },
    ],
  },
  {
    title: "Stack I build with",
    items: [
      { name: "Next.js & React", text: "For websites and web apps, including this one." },
      { name: "TypeScript", text: "JavaScript with types, so mistakes show up before users see them." },
      { name: "Tailwind CSS", text: "For styling." },
      { name: "Strapi & MySQL", text: "Content management and databases for client projects." },
      { name: "Vercel", text: "Hosting. Every push to GitHub goes live in about a minute.", href: "https://vercel.com/" },
    ],
  },
  {
    title: "Other",
    items: [
      { name: "Canva", text: "Quick graphics and class materials." },
      { name: "Zoom", text: "Online meetings and lessons." },
      { name: "WhatsApp", text: "Where most of my clients and students reach me." },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* /notes: short articles                                              */
/* ------------------------------------------------------------------ */

export type NoteBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[] }
  | { type: "code"; code: string; label?: string };

export type Note = { slug: string; title: string; date: string; summary: string; tags: string[]; body: NoteBlock[] };

export const notes: Note[] = [
  {
    slug: "css-mistakes-beginners-make",
    title: "5 CSS mistakes beginners make, and how to fix them",
    date: "2026-12-03",
    summary: "Small CSS habits that cause big layout problems, with the fix for each one.",
    tags: ["CSS", "Beginners"],
    body: [
      { type: "p", text: "When you start with CSS, most problems come from a handful of habits. Fix these five and your layouts will break a lot less often." },
      { type: "h2", text: "1. Forgetting box-sizing" },
      { type: "p", text: "By default, padding and borders are added on top of an element's width. A box set to width: 300px with 20px of padding is really 340px wide, and suddenly two boxes no longer fit side by side. Add this once at the top of your stylesheet:" },
      { type: "code", label: "CSS", code: `*,\n*::before,\n*::after {\n  box-sizing: border-box;\n}` },
      { type: "h2", text: "2. Fixed widths everywhere" },
      { type: "p", text: "width: 1200px looks fine on a laptop and breaks on every phone. Use max-width so elements can shrink, and let them grow to fill the space they have:" },
      { type: "code", label: "CSS", code: `.container {\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 0 1rem;\n}` },
      { type: "h2", text: "3. Using margins to build layouts" },
      { type: "p", text: "Pushing elements around with margin-left: 37px is fragile. Use Flexbox or Grid for layout, and gap for the space between items:" },
      { type: "code", label: "CSS", code: `.cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));\n  gap: 1.5rem;\n}` },
      { type: "h2", text: "4. Forgetting the viewport meta tag" },
      { type: "p", text: "If your site looks tiny and zoomed out on a phone, check the head of your HTML. Without this line, phones pretend to be a desktop screen:" },
      { type: "code", label: "HTML", code: `<meta name="viewport" content="width=device-width, initial-scale=1" />` },
      { type: "h2", text: "5. Fighting with !important" },
      { type: "p", text: "When a style doesn't apply, it's tempting to add !important. It works once, then you need another !important to beat it. Instead, open DevTools, inspect the element and see which rule is winning and why. Usually a class selector is all you need." },
      { type: "list", items: ["Keep selectors simple: mostly classes.", "Avoid styling with ids.", "Use DevTools to see crossed-out rules."] },
      { type: "h2", text: "Practice" },
      { type: "p", text: "Take a page you built last month and check it for all five. Then try the CSS Flexbox & Grid cheat sheet in the learning hub." },
    ],
  },
  {
    slug: "setting-up-software-in-local-shops",
    title: "What setting up Boutique.gm in local shops taught me",
    date: "2026-11-20",
    summary: "Software only helps a shop when the people using it are comfortable. Lessons from onboarding shops with the JCC team.",
    tags: ["Boutique.gm", "Field work"],
    body: [
      { type: "p", text: "As part of the JassehCodeCamp team, I help take Boutique.gm, our business management system, into shops: installing it, setting up the hardware and training the people who will use it every day. Writing code is only half of the job. Here's what the other half has taught me." },
      { type: "h2", text: "Set up and test the hardware first" },
      { type: "p", text: "A point-of-sale system depends on the devices around it: the computer or tablet, the printer, the attendance device. If one of them doesn't work on the first day, the shop loses trust in the whole system. Now I connect and test every device before anyone is trained." },
      { type: "h2", text: "Training matters as much as the software" },
      { type: "p", text: "Owners and staff are busy, and they already have a way of working. The goal of training is not to show every feature, but to make the daily tasks feel easy: making a sale, checking stock, closing the day." },
      { type: "list", items: ["Start with the one task they do most often.", "Let them use it while you watch, instead of clicking for them.", "Explain in the language they're most comfortable with.", "Leave them with a simple way to reach you."] },
      { type: "h2", text: "Support after launch is part of the product" },
      { type: "p", text: "The first weeks bring questions that never came up in training. Quick answers in that period make the difference between a shop that keeps using the system and one that goes back to paper." },
      { type: "h2", text: "What it changed in how I build" },
      { type: "p", text: "Seeing real people use the software made me care more about clear labels, fewer steps and screens that work on modest devices. Those are the same things I now teach my students to look for." },
    ],
  },
];

export const sortedNotes = [...notes].sort((a, b) => b.date.localeCompare(a.date));
