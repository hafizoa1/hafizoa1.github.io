// All of the site's content lives here, so updating the site means editing this file.

export const email = "hafiz300@outlook.com";
export const github = "https://github.com/hafizoa1";
export const linkedin = "https://www.linkedin.com/in/hafiz-abdulkareem-10024a144/";

// Phone number left out on purpose, because this file is public.
export const cvPath = "/assets/Hafiz-Abdulkareem-CV.pdf";

export const links = [
  { name: "Home", path: "/" },
  { name: "Resume", path: "/resume" },
  { name: "Projects", path: "/projects" },
  { name: "Contact", path: "/contact" },
];

export const experience = [
  {
    company: "NHS Business Services Authority",
    position: "Software Developer",
    duration: "2026 to now",
    summary: "Building and supporting Java and Spring Boot services.",
    responsibilities: [
      "Build and maintain REST APIs on PostgreSQL, and support live services on call.",
      "Rebuilt a validation rule that rejected valid entries, checking it against 290,000 rows of product data.",
      "Traced more than 2,000 duplicate records to an upstream feed, then fixed the import and cleaned the data.",
      "Built a workflow for managers to schedule, amend or cancel staff transfers.",
    ],
  },
  {
    company: "The Hut Group (THG)",
    position: "Graduate Software Engineer",
    duration: "2023 to 2024",
    summary: "Services for demand forecasting and procurement.",
    responsibilities: [
      "Put data scientists' demand forecasts into a production REST API used by other services.",
      "Replaced slow processing with SQL that checked about 9,000 products in under a second in tests.",
      "Connected services through Apache Camel and ActiveMQ Artemis.",
      "Wrote unit, integration and performance tests, and supported releases.",
    ],
  },
  {
    company: "Silicon Grid",
    position: "Power Analyst, part-time",
    duration: "2023",
    summary: "Forecasting and data checks in electricity.",
    responsibilities: [
      "Trained models in Python to forecast electricity demand and renewable generation.",
      "Checked SCADA readings for a system used in electricity distribution.",
    ],
  },
  {
    company: "Caterpillar",
    position: "Engineering placement",
    duration: "2021 to 2022",
    summary: "Testing industrial power units.",
    responsibilities: ["Tested industrial power units for performance and compliance."],
  },
];

export const about = [
  "I'm a software engineer in London. Most of my work is backend: Java and Spring Boot services, the SQL behind them, and finding out why the data is wrong when it is.",
  "I came to software from engineering. I have an MEng in Aerospace Engineering with Industrial Experience from the University of Manchester, and my first job after it was in electricity.",
  "Outside work I run, write and box.",
];

export const projects = [
  {
    id: "dispute",
    name: "Dispute Resolver",
    color: "#d92b2b",
    stack: "Java, Spring Boot, React, TypeScript, PostgreSQL",
    text: [
      "An app I'm building to help restaurants and venues in Nigeria answer card payment disputes. It matches a dispute to the payment and the till receipt, shows what proof is missing, and drafts the response for the merchant to approve.",
      "Payment events arrive through signed webhooks and are stored once each. Tests run against a real PostgreSQL database on every push.",
    ],
    code: [{ label: "Code on GitHub", href: "https://github.com/hafizoa1/dispute-resolver" }],
  },
  {
    id: "scanner",
    name: "Token scanner",
    color: "#0f8a4b",
    stack: "Python, AWS Lambda, Telegram, GitHub Actions",
    text: [
      "Four friends were finding crypto tokens by watching social media and searching by hand. I built a Telegram bot that pulled trending tokens, checked their price, liquidity and volume, and sorted them by risk.",
      "It solved the searching. The harder problem turned out to be speed: tokens moved faster than we could act on a message.",
    ],
    code: [{ label: "Code on GitHub", href: "https://github.com/hafizoa1/solana-token-scanner" }],
  },
  {
    id: "ludo",
    name: "Online Ludo",
    color: "#ffc21a",
    stack: "Java, Spring Boot, WebSockets, React, PixiJS",
    text: [
      "A two-player Ludo game with rooms you join by code. The server holds the rules and the game state, and the browser draws the board.",
      "Keeping two players in step was the difficult part: turns, reconnections and moves that arrive at the same time.",
    ],
    code: [
      { label: "Backend code", href: "https://github.com/hafizoa1/Ludo-backend" },
      { label: "Frontend code", href: "https://github.com/hafizoa1/Ludo-frontend" },
    ],
  },
  {
    id: "energy",
    name: "Energy forecasts",
    color: "#1f5fd0",
    stack: "Python, scikit-learn",
    text: [
      "At Silicon Grid I trained neural-network models to forecast electricity demand and renewable generation, using historical weather data I sourced myself.",
      "This was work for an employer, so there's no public code.",
    ],
    code: [],
  },
];
