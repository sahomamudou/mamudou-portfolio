// Content for the free learning hub at /learn.
// Everything here is plain data: edit the text, add steps, sheets, ideas or links.

const mdn = "https://developer.mozilla.org/en-US/docs";

/* ------------------------------------------------------------------ */
/* Roadmap                                                             */
/* ------------------------------------------------------------------ */

// Each step has a stable `id` (used to save progress in the browser). Don't rename ids once published.
export type RoadmapStep = { id: string; title: string; text: string; link?: { label: string; href: string } };
export type RoadmapStage = { id: string; title: string; summary: string; steps: RoadmapStep[] };

export const roadmap: RoadmapStage[] = [
  {
    id: "setup",
    title: "Get set up",
    summary: "The tools every web developer uses, all free.",
    steps: [
      { id: "setup-editor", title: "Install VS Code", text: "A free code editor. Add the Prettier extension to keep your code tidy.", link: { label: "code.visualstudio.com", href: "https://code.visualstudio.com/" } },
      { id: "setup-browser", title: "Learn your browser's DevTools", text: "Right-click > Inspect. See the HTML, change CSS live and read errors in the Console.", link: { label: "Chrome DevTools", href: "https://developer.chrome.com/docs/devtools/overview" } },
      { id: "setup-files", title: "Organise files and folders", text: "One folder per project, clear file names, no spaces. index.html is the home page." },
    ],
  },
  {
    id: "html",
    title: "HTML",
    summary: "The structure and content of every web page.",
    steps: [
      { id: "html-structure", title: "Page structure", text: "doctype, html, head, body, title and the meta viewport tag.", link: { label: "web.dev Learn HTML", href: "https://web.dev/learn/html" } },
      { id: "html-text", title: "Text, links and images", text: "Headings, paragraphs, lists, a and img, with good alt text." },
      { id: "html-semantic", title: "Semantic layout", text: "header, nav, main, section, article and footer instead of divs everywhere." },
      { id: "html-forms", title: "Forms", text: "label, input types, select, textarea and buttons. Every input needs a label." },
      { id: "html-project", title: "Build: a profile page", text: "One page about you or your favourite topic, using only HTML." },
    ],
  },
  {
    id: "css",
    title: "CSS",
    summary: "Colours, fonts, spacing and layout.",
    steps: [
      { id: "css-basics", title: "Selectors and the cascade", text: "Element, class and id selectors, and which rule wins when they clash.", link: { label: "web.dev Learn CSS", href: "https://web.dev/learn/css" } },
      { id: "css-box", title: "The box model", text: "content, padding, border and margin. Use box-sizing: border-box." },
      { id: "css-flex", title: "Flexbox", text: "Lay things out in a row or column, and centre anything.", link: { label: "Flexbox Froggy (game)", href: "https://flexboxfroggy.com/" } },
      { id: "css-grid", title: "Grid", text: "Two-dimensional layouts like card grids and page sections.", link: { label: "Grid Garden (game)", href: "https://cssgridgarden.com/" } },
      { id: "css-responsive", title: "Responsive design", text: "Mobile first, media queries and flexible units like rem and %." },
      { id: "css-project", title: "Build: a responsive landing page", text: "A page for a local business that looks good on phones and laptops." },
    ],
  },
  {
    id: "javascript",
    title: "JavaScript",
    summary: "Make pages interactive.",
    steps: [
      { id: "js-basics", title: "Variables, types and operators", text: "let and const, strings, numbers, booleans, and comparing with ===.", link: { label: "javascript.info", href: "https://javascript.info/" } },
      { id: "js-logic", title: "Conditions and loops", text: "if / else, for and for...of loops." },
      { id: "js-functions", title: "Functions", text: "Parameters, return values and arrow functions." },
      { id: "js-arrays", title: "Arrays and objects", text: "Store lists and records. Learn map, filter and find." },
      { id: "js-dom", title: "The DOM and events", text: "Select elements, change text and classes, and react to clicks and form input.", link: { label: "MDN: DOM scripting", href: `${mdn}/Learn_web_development/Core/Scripting/DOM_scripting` } },
      { id: "js-fetch", title: "Fetch data from an API", text: "fetch, JSON, async / await, and showing loading and error states.", link: { label: "MDN: Network requests", href: `${mdn}/Learn_web_development/Core/Scripting/Network_requests` } },
      { id: "js-project", title: "Build: a dalasi converter or a quiz", text: "A small app that takes input, does some logic and updates the page." },
    ],
  },
  {
    id: "git",
    title: "Git & GitHub",
    summary: "Save your history and share your code.",
    steps: [
      { id: "git-basics", title: "Commit your work", text: "git init, add, commit and log. Commit small, with clear messages.", link: { label: "Learn Git Branching", href: "https://learngitbranching.js.org/" } },
      { id: "git-github", title: "Push to GitHub", text: "Create a repository, push your code and write a README.", link: { label: "GitHub Hello World", href: "https://docs.github.com/en/get-started/start-your-journey/hello-world" } },
      { id: "git-deploy", title: "Put a site online", text: "Deploy a project for free with Vercel or GitHub Pages and share the link.", link: { label: "Vercel: getting started", href: "https://vercel.com/docs/getting-started-with-vercel" } },
    ],
  },
  {
    id: "react",
    title: "React",
    summary: "Build bigger apps from small components.",
    steps: [
      { id: "react-components", title: "Components and props", text: "Split the page into reusable pieces and pass data into them.", link: { label: "react.dev Learn", href: "https://react.dev/learn" } },
      { id: "react-state", title: "State and events", text: "useState, handling input and updating the screen." },
      { id: "react-lists", title: "Lists and forms", text: "Render arrays with keys, and build controlled forms." },
      { id: "react-data", title: "Loading data", text: "Fetch from an API, with loading and error states." },
      { id: "react-tailwind", title: "Style with Tailwind CSS", text: "Utility classes for fast, consistent styling.", link: { label: "Tailwind docs", href: "https://tailwindcss.com/docs" } },
      { id: "react-project", title: "Build: a shop product list", text: "Products with search, filters and a cart, deployed online." },
    ],
  },
  {
    id: "portfolio",
    title: "Show your work",
    summary: "Get ready for clients and jobs.",
    steps: [
      { id: "portfolio-site", title: "Build your portfolio", text: "Your best 3 projects, each with a live link, the code and a short story of what you built." },
      { id: "portfolio-a11y", title: "Check accessibility", text: "Keyboard navigation, colour contrast and alt text.", link: { label: "web.dev Learn Accessibility", href: "https://web.dev/learn/accessibility" } },
      { id: "portfolio-practice", title: "Practise with real designs", text: "Rebuild professional designs to sharpen your skills.", link: { label: "Frontend Mentor", href: "https://www.frontendmentor.io/" } },
    ],
  },
];

// "Start here" choices on /learn: each points to a stage of the roadmap
export const startPaths = [
  { title: "I'm a complete beginner", text: "Never written code before. Start with the setup and HTML.", stage: "setup" },
  { title: "I know HTML & CSS", text: "You can build a page. Time to make it interactive with JavaScript.", stage: "javascript" },
  { title: "I'm ready for React", text: "Comfortable with JavaScript. Learn Git, then build apps with React.", stage: "git" },
];

/* ------------------------------------------------------------------ */
/* Cheat sheets                                                        */
/* ------------------------------------------------------------------ */

export type CheatItem = { label: string; code: string; note?: string };
export type CheatSheet = {
  slug: string;
  title: string;
  description: string;
  level: "Beginner" | "Intermediate";
  reference: { label: string; href: string };
  sections: { title: string; items: CheatItem[] }[];
  tips: string[];
};

export const cheatSheets: CheatSheet[] = [
  {
    slug: "html-basics",
    title: "HTML basics",
    description: "The tags you use on every page: structure, text, links, images, lists and forms.",
    level: "Beginner",
    reference: { label: "MDN HTML elements reference", href: `${mdn}/Web/HTML/Element` },
    sections: [
      {
        title: "Page structure",
        items: [
          {
            label: "Starter page",
            code: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>My page</title>
    <link rel="stylesheet" href="styles.css" />
  </head>
  <body>
    <h1>Hello, Gambia!</h1>
    <script src="script.js"></script>
  </body>
</html>`,
            note: "The viewport meta tag makes the page fit phone screens.",
          },
        ],
      },
      {
        title: "Text",
        items: [
          { label: "Headings", code: `<h1>Page title</h1>\n<h2>Section</h2>\n<h3>Sub-section</h3>`, note: "One h1 per page. Don't skip levels." },
          { label: "Paragraph and emphasis", code: `<p>Learn <strong>HTML</strong> before <em>CSS</em>.</p>` },
          { label: "Line break", code: `Banjul<br />The Gambia`, note: "Only for line breaks inside text, not for spacing." },
        ],
      },
      {
        title: "Links and images",
        items: [
          { label: "Link", code: `<a href="https://example.com">Visit site</a>\n<a href="about.html">About me</a>\n<a href="#contact">Jump to contact</a>` },
          { label: "Open in a new tab", code: `<a href="https://example.com" target="_blank" rel="noopener">Docs</a>` },
          { label: "Image", code: `<img src="photo.jpg" alt="Fishing boats at Tanji beach" width="600" height="400" />`, note: "alt describes the image for screen readers. Use alt=\"\" for decoration." },
        ],
      },
      {
        title: "Lists",
        items: [
          { label: "Bulleted list", code: `<ul>\n  <li>Benachin</li>\n  <li>Domoda</li>\n</ul>` },
          { label: "Numbered list", code: `<ol>\n  <li>Wash the rice</li>\n  <li>Fry the onions</li>\n</ol>` },
        ],
      },
      {
        title: "Semantic layout",
        items: [
          {
            label: "Page sections",
            code: `<header>Logo and <nav>links</nav></header>
<main>
  <section>
    <h2>Services</h2>
    <article>One service</article>
  </section>
</main>
<footer>© 2026</footer>`,
            note: "These tags tell browsers, Google and screen readers what each part is.",
          },
        ],
      },
      {
        title: "Forms",
        items: [
          {
            label: "Inputs with labels",
            code: `<form action="/send" method="post">
  <label for="name">Name</label>
  <input id="name" name="name" required />

  <label for="email">Email</label>
  <input id="email" name="email" type="email" />

  <button type="submit">Send</button>
</form>`,
            note: "for on the label must match the input's id.",
          },
          {
            label: "Choices",
            code: `<select name="town">
  <option>Banjul</option>
  <option>Serrekunda</option>
</select>

<textarea name="message" rows="4"></textarea>`,
          },
        ],
      },
    ],
    tips: [
      "Indent nested tags so you can see the structure.",
      "Every img needs alt, every input needs a label.",
      "Use headings for structure, not to make text big. CSS handles size.",
    ],
  },
  {
    slug: "css-flexbox-grid",
    title: "CSS Flexbox & Grid",
    description: "Lay out anything: rows, columns, centring, card grids and responsive pages.",
    level: "Beginner",
    reference: { label: "CSS-Tricks guide to Flexbox", href: "https://css-tricks.com/snippets/css/a-guide-to-flexbox/" },
    sections: [
      {
        title: "Flexbox: the container",
        items: [
          { label: "Turn it on", code: `.row {\n  display: flex;\n  gap: 1rem;\n}`, note: "Children now sit side by side. gap adds space between them." },
          { label: "Direction", code: `flex-direction: row;     /* side by side (default) */\nflex-direction: column;  /* stacked */` },
          { label: "Main axis alignment", code: `justify-content: flex-start | center | flex-end\n               | space-between | space-around;` },
          { label: "Cross axis alignment", code: `align-items: stretch | flex-start | center | flex-end;` },
          { label: "Wrap onto new lines", code: `flex-wrap: wrap;` },
        ],
      },
      {
        title: "Flexbox: the items",
        items: [
          { label: "Grow to fill space", code: `.item { flex: 1; }`, note: "All items with flex: 1 share the space equally." },
          { label: "Fixed width that can't shrink", code: `.sidebar { flex: 0 0 250px; }` },
          { label: "Push one item to the end", code: `.logout { margin-left: auto; }` },
        ],
      },
      {
        title: "Common patterns",
        items: [
          { label: "Centre anything", code: `.center {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  min-height: 100vh;\n}` },
          { label: "Navigation bar", code: `nav {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}` },
        ],
      },
      {
        title: "Grid",
        items: [
          { label: "Three equal columns", code: `.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 1rem;\n}`, note: "1fr means one share of the free space." },
          { label: "Responsive cards, no media query", code: `.cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));\n  gap: 1.5rem;\n}`, note: "As many columns as fit, each at least 250px wide." },
          { label: "Span columns", code: `.featured { grid-column: span 2; }` },
          {
            label: "Named areas",
            code: `.page {
  display: grid;
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
  grid-template-columns: 250px 1fr;
}
.page header { grid-area: header; }`,
          },
        ],
      },
      {
        title: "Responsive",
        items: [
          { label: "Mobile first", code: `.grid { grid-template-columns: 1fr; }\n\n@media (min-width: 768px) {\n  .grid { grid-template-columns: 1fr 1fr; }\n}`, note: "Write phone styles first, then add bigger screens." },
        ],
      },
    ],
    tips: [
      "Flexbox for one direction (a row or a column). Grid for rows and columns together.",
      "Use gap instead of margins between items.",
      "Stuck? Give elements a temporary outline: * { outline: 1px solid red; }",
    ],
  },
  {
    slug: "js-arrays",
    title: "JavaScript arrays",
    description: "Store lists and work with them: add, remove, find, filter, transform and sort.",
    level: "Intermediate",
    reference: { label: "MDN Array reference", href: `${mdn}/Web/JavaScript/Reference/Global_Objects/Array` },
    sections: [
      {
        title: "Create and read",
        items: [
          { label: "Create", code: `const towns = ["Banjul", "Brikama", "Farafenni"];` },
          { label: "Read", code: `towns[0];             // "Banjul"\ntowns.at(-1);         // "Farafenni" (last)\ntowns.length;         // 3` },
        ],
      },
      {
        title: "Add and remove",
        items: [
          { label: "End of the list", code: `towns.push("Basse");  // add\ntowns.pop();          // remove and return last` },
          { label: "Start of the list", code: `towns.unshift("Bakau"); // add\ntowns.shift();          // remove and return first` },
          { label: "Copy with a new item", code: `const more = [...towns, "Soma"];`, note: "Spread makes a new array, so the original doesn't change." },
        ],
      },
      {
        title: "Find things",
        items: [
          { label: "Is it there?", code: `towns.includes("Brikama");  // true\ntowns.indexOf("Brikama");   // 1 (or -1 if missing)` },
          { label: "First match", code: `const item = products.find((p) => p.price < 100);` },
          { label: "Check all / any", code: `prices.every((p) => p > 0);   // all positive?\nprices.some((p) => p > 1000); // any expensive?` },
        ],
      },
      {
        title: "Transform",
        items: [
          { label: "map: change every item", code: `const withVat = prices.map((p) => p * 1.15);`, note: "Returns a new array of the same length." },
          { label: "filter: keep some items", code: `const cheap = products.filter((p) => p.price < 100);` },
          { label: "reduce: combine into one value", code: `const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);` },
          { label: "Chain them", code: `const names = products\n  .filter((p) => p.inStock)\n  .map((p) => p.name);` },
        ],
      },
      {
        title: "Sort",
        items: [
          { label: "Numbers", code: `prices.toSorted((a, b) => a - b); // low to high\nprices.toSorted((a, b) => b - a); // high to low`, note: "Without a compare function, numbers sort like text: 10 comes before 9." },
          { label: "Text", code: `names.toSorted((a, b) => a.localeCompare(b));`, note: "toSorted returns a new array. sort() changes the original." },
        ],
      },
      {
        title: "Loop",
        items: [
          { label: "for...of", code: `for (const town of towns) {\n  console.log(town);\n}` },
          { label: "With the index", code: `towns.forEach((town, i) => console.log(i, town));` },
        ],
      },
    ],
    tips: [
      "map, filter and toSorted return new arrays. push, pop and sort change the original.",
      "Name arrays in plural (towns) and the item in singular (town).",
      "console.table(array) prints arrays of objects as a neat table.",
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Project ideas                                                       */
/* ------------------------------------------------------------------ */

export const levels = ["Beginner", "Intermediate", "Advanced"] as const;
export type Level = (typeof levels)[number];

export type ProjectIdea = { title: string; level: Level; skills: string[]; text: string; features: string[]; stretch: string };

export const projectIdeas: ProjectIdea[] = [
  {
    title: "Gambian recipe page",
    level: "Beginner",
    skills: ["HTML", "CSS"],
    text: "A page for a dish like benachin or domoda, with ingredients, steps and photos.",
    features: ["Ingredients list and numbered steps", "Photo with good alt text", "Looks good on a phone"],
    stretch: "Add a second recipe and a home page that links to both.",
  },
  {
    title: "Event invitation",
    level: "Beginner",
    skills: ["HTML", "CSS"],
    text: "An invitation page for a naming ceremony, wedding or graduation.",
    features: ["Date, time and place", "A map link to the venue", "An RSVP form"],
    stretch: "Add a countdown to the day with a little JavaScript.",
  },
  {
    title: "Local business landing page",
    level: "Beginner",
    skills: ["HTML", "CSS", "Flexbox", "Grid"],
    text: "A page for a tailor, barber, restaurant or shop near you.",
    features: ["Services and prices in a card grid", "Opening hours", "A WhatsApp button"],
    stretch: "Show it to the owner and ask what they would change.",
  },
  {
    title: "Dalasi currency converter",
    level: "Intermediate",
    skills: ["JavaScript", "DOM"],
    text: "Convert between dalasi and other currencies like the euro, pound, dollar and CFA franc.",
    features: ["Amount input and currency dropdowns", "Updates as you type", "Rates stored in one object"],
    stretch: "Load live rates from a free exchange-rate API.",
  },
  {
    title: "Market price list",
    level: "Intermediate",
    skills: ["JavaScript", "Arrays"],
    text: "A searchable list of prices for rice, oil, onions and other everyday goods.",
    features: ["Search box that filters as you type", "Sort by name or price", "Shopping list with a total"],
    stretch: "Save the shopping list in localStorage so it survives a refresh.",
  },
  {
    title: "Gambia quiz",
    level: "Intermediate",
    skills: ["JavaScript", "Arrays", "Events"],
    text: "Multiple-choice questions on Gambian history, geography and culture.",
    features: ["One question at a time", "Score and correct answers at the end", "Questions stored in an array"],
    stretch: "Add a timer and a high score.",
  },
  {
    title: "Ferry timetable",
    level: "Intermediate",
    skills: ["JavaScript", "Dates"],
    text: "Show departures between Banjul and Barra and how long until the next one.",
    features: ["Timetable for both directions", "\"Next departure in…\" countdown", "Highlight the next ferry"],
    stretch: "Use the real current timetable and let people pick a day.",
  },
  {
    title: "Group fare splitter",
    level: "Intermediate",
    skills: ["JavaScript", "Forms"],
    text: "Split a taxi fare, meal or shared bill between friends.",
    features: ["Total amount and number of people", "Optional tip", "Shows each person's share in dalasi"],
    stretch: "Let people add who paid what and work out who owes whom.",
  },
  {
    title: "Weather for Gambian towns",
    level: "Advanced",
    skills: ["React", "API"],
    text: "Today's weather and the week ahead for Banjul, Brikama, Basse and more.",
    features: ["Town picker", "Loading and error states", "Uses the free Open-Meteo API (no key needed)"],
    stretch: "Show rainy-season rainfall in a chart.",
  },
  {
    title: "Shop stock tracker",
    level: "Advanced",
    skills: ["React", "State", "localStorage"],
    text: "A small inventory app for a corner shop: products, stock and sales.",
    features: ["Add, edit and delete products", "Low-stock warning", "Record a sale and update stock"],
    stretch: "Add a daily sales summary and export to CSV.",
  },
  {
    title: "Tutor booking app",
    level: "Advanced",
    skills: ["React", "Forms", "Dates"],
    text: "Students pick a subject and a free time slot to book a lesson.",
    features: ["Calendar of free slots", "Booking form with validation", "Confirmation screen"],
    stretch: "Send the booking as a WhatsApp message.",
  },
  {
    title: "Community events board",
    level: "Advanced",
    skills: ["React", "Filtering", "Deploy"],
    text: "A board of local events: football matches, concerts, workshops and markets.",
    features: ["Filter by town and category", "Search", "Event detail page"],
    stretch: "Deploy it and add a form for people to suggest events.",
  },
];

/* ------------------------------------------------------------------ */
/* Free resources                                                      */
/* ------------------------------------------------------------------ */

export const resourceTopics = ["Start here", "HTML & CSS", "JavaScript", "React", "Git & tools", "Practice"] as const;
export type ResourceTopic = (typeof resourceTopics)[number];

export type Resource = { title: string; href: string; topic: ResourceTopic; type: "Course" | "Docs" | "Game" | "Video" | "Practice" | "Tool"; text: string };

export const resources: Resource[] = [
  { title: "freeCodeCamp", href: "https://www.freecodecamp.org/learn", topic: "Start here", type: "Course", text: "Free courses with certificates, from HTML to JavaScript and beyond." },
  { title: "The Odin Project", href: "https://www.theodinproject.com/", topic: "Start here", type: "Course", text: "A full free curriculum built around real projects." },
  { title: "MDN: Learn web development", href: `${mdn}/Learn_web_development`, topic: "Start here", type: "Course", text: "Mozilla's beginner course, written by the people who document the web." },
  { title: "Frontend developer roadmap", href: "https://roadmap.sh/frontend", topic: "Start here", type: "Docs", text: "A visual map of everything a frontend developer can learn." },
  { title: "web.dev Learn HTML", href: "https://web.dev/learn/html", topic: "HTML & CSS", type: "Course", text: "Google's clear course on writing good HTML." },
  { title: "web.dev Learn CSS", href: "https://web.dev/learn/css", topic: "HTML & CSS", type: "Course", text: "Everything about CSS, from the box model to layout." },
  { title: "Flexbox Froggy", href: "https://flexboxfroggy.com/", topic: "HTML & CSS", type: "Game", text: "Learn Flexbox by guiding frogs to their lily pads." },
  { title: "Grid Garden", href: "https://cssgridgarden.com/", topic: "HTML & CSS", type: "Game", text: "Learn CSS Grid by watering a carrot garden." },
  { title: "A guide to Flexbox", href: "https://css-tricks.com/snippets/css/a-guide-to-flexbox/", topic: "HTML & CSS", type: "Docs", text: "The classic visual reference for every Flexbox property." },
  { title: "A complete guide to Grid", href: "https://css-tricks.com/snippets/css/complete-guide-grid/", topic: "HTML & CSS", type: "Docs", text: "The visual reference for CSS Grid." },
  { title: "Kevin Powell on YouTube", href: "https://www.youtube.com/@KevinPowell", topic: "HTML & CSS", type: "Video", text: "Friendly, practical CSS videos." },
  { title: "javascript.info", href: "https://javascript.info/", topic: "JavaScript", type: "Course", text: "A modern JavaScript tutorial, from basics to advanced." },
  { title: "MDN JavaScript Guide", href: `${mdn}/Web/JavaScript/Guide`, topic: "JavaScript", type: "Docs", text: "The reference guide to the language." },
  { title: "Eloquent JavaScript", href: "https://eloquentjavascript.net/", topic: "JavaScript", type: "Course", text: "A free book on programming with JavaScript." },
  { title: "react.dev Learn", href: "https://react.dev/learn", topic: "React", type: "Course", text: "The official React tutorial, with interactive examples." },
  { title: "Tailwind CSS docs", href: "https://tailwindcss.com/docs", topic: "React", type: "Docs", text: "Utility-first CSS used in most modern React projects." },
  { title: "Learn Git Branching", href: "https://learngitbranching.js.org/", topic: "Git & tools", type: "Game", text: "Learn Git commands visually, in the browser." },
  { title: "GitHub Skills", href: "https://skills.github.com/", topic: "Git & tools", type: "Course", text: "Short, hands-on courses inside GitHub itself." },
  { title: "VS Code", href: "https://code.visualstudio.com/", topic: "Git & tools", type: "Tool", text: "The free code editor most developers use." },
  { title: "Can I use", href: "https://caniuse.com/", topic: "Git & tools", type: "Tool", text: "Check which browsers support a feature." },
  { title: "WAVE accessibility checker", href: "https://wave.webaim.org/", topic: "Git & tools", type: "Tool", text: "Find accessibility problems on any page." },
  { title: "Frontend Mentor", href: "https://www.frontendmentor.io/", topic: "Practice", type: "Practice", text: "Rebuild real designs. Many challenges are free." },
  { title: "Exercism JavaScript", href: "https://exercism.org/tracks/javascript", topic: "Practice", type: "Practice", text: "Small coding exercises with free mentoring." },
  { title: "freeCodeCamp on YouTube", href: "https://www.youtube.com/@freecodecamp", topic: "Practice", type: "Video", text: "Full-length courses on almost every topic." },
];
