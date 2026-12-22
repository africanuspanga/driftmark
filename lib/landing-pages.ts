// Search and AI-answer landing pages, served by app/[slug]/page.tsx.
// Everything here renders as plain HTML: AI crawlers read the raw page and do not run JavaScript.
// Third-party prices were read on each vendor's own pricing page. When you recheck them, change
// `updated` on that page too. Keyword research behind each page: docs/seo-keywords.md

export type Block =
  | { type: "cards"; eyebrow: string; title: string; intro?: string; dark?: boolean; items: { title: string; body: string; href?: string; linkLabel?: string }[] }
  | { type: "table"; eyebrow: string; title: string; intro?: string; head: string[]; rows: string[][]; note?: string }
  | { type: "steps"; eyebrow: string; title: string; intro?: string; items: { title: string; body: string }[] }
  | { type: "list"; eyebrow: string; title: string; items: string[] };

export type LandingPage = {
  slug: string;
  kind: "service" | "guide" | "facts";
  /** Short name for breadcrumbs, footer, sitemap search and llms.txt. */
  name: string;
  eyebrow: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  /** First sentence under the H1. AI answers often repeat it, so it must stand on its own. */
  answer: string;
  intro?: string;
  updated: string;
  /** Pre-filled WhatsApp message, so each enquiry shows which page it came from. */
  message: string;
  blocks: Block[];
  faqs: { question: string; answer: string }[];
  faqTitle: string;
  cta: string;
  related: { href: string; label: string }[];
  sources?: { label: string; href: string }[];
};

const UPDATED = "2026-12-22";

const COST_ANSWER =
  "It depends on the workflow and the systems involved. We scope and price every project after a short discovery call, and we usually start with one workflow so you can see results before you expand.";

export const landingPages: LandingPage[] = [
  {
    slug: "ai-agency",
    kind: "service",
    name: "AI Agency",
    eyebrow: "AI agency",
    h1: "An AI agency for businesses across Africa",
    metaTitle: "AI Agency for Businesses Across Africa | Driftmark",
    metaDescription:
      "Driftmark is an AI agency that builds AI agents, chatbots and workflow automation for businesses across Africa. Start with one workflow, then scale.",
    answer:
      "Driftmark is an AI agency for businesses across Africa. We build AI agents that answer customers, process documents and prepare reports, inside the systems you already use.",
    intro:
      "You don't need an AI strategy document to begin. You need one task that costs your team hours every week, and someone who can automate it properly.",
    updated: UPDATED,
    message: "Hello Driftmark, I read your AI agency page. I would like to talk about AI for my business.",
    blocks: [
      {
        type: "cards",
        eyebrow: "What we do",
        title: "Six jobs businesses hand to our AI agents",
        dark: true,
        items: [
          { title: "Customer service", body: "Answer routine questions on WhatsApp and pass the rest to your staff.", href: "/ai-customer-service", linkLabel: "AI customer service" },
          { title: "Orders and bookings", body: "Collect the details in chat, check them against your rules and record them in your system.", href: "/whatsapp-chatbot", linkLabel: "WhatsApp chatbots" },
          { title: "Invoices and receipts", body: "Read supplier invoices, extract the amounts and prepare the entry for approval.", href: "/invoice-automation", linkLabel: "Invoice automation" },
          { title: "Paper records", body: "Turn files, forms and archives into data people can search and AI can read.", href: "/document-digitization", linkLabel: "Document digitization" },
          { title: "Reports", body: "Pull numbers from your systems and send managers a short summary on email or WhatsApp." },
          { title: "Follow-ups", body: "Remind customers about payments, renewals and appointments, and update your records when they reply." },
        ],
      },
      {
        type: "table",
        eyebrow: "Your options",
        title: "AI agency, in-house team or ready-made tool?",
        head: ["", "AI agency", "In-house team", "Ready-made tool"],
        rows: [
          ["Best for", "A workflow that touches several systems", "AI at the centre of your own product", "A common task with standard steps"],
          ["What you need first", "One clear workflow and access to its systems", "Budget to hire and keep engineers", "Someone on your team to set it up"],
          ["Fits your process", "Built around it", "Built around it", "You adapt to the tool"],
          ["Main downside", "You depend on a partner, so agree ownership and support early", "Slow and costly to start", "Limited when your process is unusual"],
        ],
        note: "If a ready-made tool will do the job, we will tell you. Our guide to workflow automation tools compares the main ones.",
      },
      {
        type: "list",
        eyebrow: "What's included",
        title: "What you get on every AI project",
        items: [
          "A one-page plan: the workflow, the systems it touches and how success is measured",
          "A working agent, tested on your real examples before customers see it",
          "Human approval on the steps you choose, such as payments and refunds",
          "Access limited to the data the agent needs, with a record of what it does",
          "Training for the people who will use it",
          "Monitoring and improvements after launch",
        ],
      },
    ],
    faqTitle: "Questions about working with an AI agency",
    faqs: [
      { question: "What does an AI agency do?", answer: "An AI agency designs, builds and runs AI systems for other businesses. In practice that means choosing a workflow worth automating, connecting an AI agent to the systems involved, testing it on real examples and supporting it after launch." },
      { question: "How much does an AI agency cost?", answer: COST_ANSWER },
      { question: "Do you work with small businesses?", answer: "Yes. A small business usually has one or two tasks that take up most of the week, such as answering the same WhatsApp questions, and that is a good first project." },
      { question: "Who is an AI agency not right for?", answer: "If your task is simple and standard, a ready-made tool is usually cheaper. If your records are still on paper or scattered, they need to be organised first, and we can help with that." },
    ],
    cta: "Which task should AI take off your team first?",
    related: [
      { href: "/ai-automation", label: "How AI automation works" },
      { href: "/best-workflow-automation-tools", label: "Workflow automation tools compared" },
      { href: "/facts", label: "Driftmark facts" },
    ],
  },
  {
    slug: "ai-customer-service",
    kind: "service",
    name: "AI Customer Service",
    eyebrow: "AI customer service",
    h1: "AI customer service that knows when to call a person",
    metaTitle: "AI Customer Service Agents for Business | Driftmark",
    metaDescription:
      "AI customer service agents that answer routine questions on WhatsApp, in your customers' language, and hand over to your staff with the full conversation.",
    answer:
      "Driftmark builds AI customer service agents for businesses. They answer routine questions from your own information, day and night, and hand the conversation to your staff when it needs a person.",
    intro:
      "Most customer messages ask the same few things: price, stock, delivery, opening hours, order status. An agent can answer those in seconds, which leaves your team time for the customers who need real help.",
    updated: UPDATED,
    message: "Hello Driftmark, I read your AI customer service page. I would like to talk about support for my customers.",
    blocks: [
      {
        type: "cards",
        eyebrow: "What it handles",
        title: "The messages that fill your team's day",
        dark: true,
        items: [
          { title: "Common questions", body: "Prices, locations, opening hours and policies, answered from information you approve." },
          { title: "Order and booking status", body: "The agent looks up the record in your system and replies with the current status." },
          { title: "New orders and appointments", body: "It collects the details, confirms them with the customer and saves them." },
          { title: "Complaints", body: "It records what happened and passes it to the right person straight away." },
          { title: "Several languages", body: "It can reply in languages such as English, French, Arabic, Portuguese and Kiswahili. We test it on your customers' real messages first." },
          { title: "After-hours messages", body: "Customers get an answer at night, and your team starts the morning with a list of what still needs them." },
        ],
      },
      {
        type: "table",
        eyebrow: "Who does what",
        title: "What to give the agent, and what to keep with people",
        head: ["Request", "AI agent", "Your staff"],
        rows: [
          ["Price, stock and opening hours", "Answers", "Keep the information up to date"],
          ["Where is my order?", "Looks it up and replies", "Step in when an order is late"],
          ["Refund or discount", "Collects the details", "Decide and approve"],
          ["Angry or upset customer", "Hands over immediately", "Take over the conversation"],
          ["A question it can't answer", "Says so and hands over", "Reply, then add the answer for next time"],
        ],
      },
      {
        type: "list",
        eyebrow: "What's included",
        title: "What we set up for you",
        items: [
          "A review of your real customer messages to find the most common questions",
          "An approved set of answers that your team can update",
          "A connection to WhatsApp, and to your order, booking or customer records",
          "Clear rules for when the agent must hand over",
          "Testing with your staff before customers use it",
          "Regular reports on what was answered, what was handed over and why",
        ],
      },
    ],
    faqTitle: "Questions about AI customer service",
    faqs: [
      { question: "Will AI customer service replace my support team?", answer: "It replaces the repetitive part of the work. People still handle complaints, exceptions and decisions, and you choose which steps need their approval." },
      { question: "What stops the agent from giving a wrong answer?", answer: "It answers from information you approve and hands over when it doesn't have the answer. No AI system is perfect, so we test it on real messages first and review its conversations after launch." },
      { question: "Will customers know they are talking to AI?", answer: "We recommend saying so in the first message, and always offering a way to reach a person." },
      { question: "How much does AI customer service cost?", answer: "There are two parts: our build and running costs, which we scope after a short discovery call, and Meta's own message charges if you use WhatsApp. Our WhatsApp Business API pricing guide lists those charges by country." },
    ],
    cta: "Ready to answer customers faster?",
    related: [
      { href: "/whatsapp-chatbot", label: "WhatsApp chatbots" },
      { href: "/whatsapp-business-api-pricing", label: "WhatsApp Business API pricing" },
      { href: "/ai-automation", label: "AI automation" },
    ],
  },
  {
    slug: "invoice-automation",
    kind: "service",
    name: "Invoice Automation",
    eyebrow: "Invoice automation",
    h1: "Invoice automation for finance teams tired of typing",
    metaTitle: "Invoice Automation & AI Invoice Processing | Driftmark",
    metaDescription:
      "Invoice automation that reads supplier invoices and receipts, checks the amounts, flags duplicates and prepares each entry for approval.",
    answer:
      "Driftmark builds invoice automation for businesses. AI reads your supplier invoices and receipts, checks the details and prepares each entry in your accounting system for a person to approve.",
    intro:
      "Invoices arrive by email, on WhatsApp and on paper. Someone types them in, chases the approval and hopes nothing was entered twice. That is the part we automate.",
    updated: UPDATED,
    message: "Hello Driftmark, I read your invoice automation page. I would like to talk about our invoices.",
    blocks: [
      {
        type: "steps",
        eyebrow: "How it works",
        title: "From inbox to approved entry",
        items: [
          { title: "Collect", body: "Invoices come in from email, WhatsApp, a shared folder or a scan of the paper copy." },
          { title: "Read", body: "AI extracts the supplier, invoice number, date, line items, tax and total." },
          { title: "Check", body: "The system compares totals, looks for duplicates and matches the purchase order if you use them. Anything unclear is flagged." },
          { title: "Approve", body: "The right person sees the invoice next to the extracted details and approves or corrects it." },
          { title: "Record", body: "The approved entry goes into your accounting system with the original document attached." },
        ],
      },
      {
        type: "table",
        eyebrow: "Before and after",
        title: "What changes for your finance team",
        head: ["Task", "By hand", "With automation"],
        rows: [
          ["Entering an invoice", "Typed line by line", "Extracted, then checked by a person"],
          ["Finding duplicates", "Depends on someone noticing", "Checked on every invoice"],
          ["Getting approval", "Chased by email or in person", "Sent to the approver with a reminder"],
          ["Finding an old invoice", "Search the filing cabinet", "Search by supplier, date or amount"],
        ],
      },
      {
        type: "list",
        eyebrow: "What's included",
        title: "What we build with you",
        items: [
          "A test on a sample of your real invoices, including the untidy ones",
          "Extraction of the fields your accountant needs",
          "Approval rules by amount, department or supplier",
          "A connection to your accounting system, or a clean import file if it has no API",
          "A record of who approved what, and when",
          "Training and support after launch",
        ],
      },
    ],
    faqTitle: "Questions about invoice automation",
    faqs: [
      { question: "What is invoice automation?", answer: "Invoice automation is software that receives invoices, reads the details, checks them and sends them for approval and entry into your accounts, so nobody has to type them in by hand." },
      { question: "Can it read scanned or handwritten invoices?", answer: "It reads clear scans and phone photos well. Handwriting and poor scans are less reliable, so the system flags them for a person to check. We test your own documents before you commit." },
      { question: "Does it work with our accounting software?", answer: "If your software has an API, we connect to it. If it doesn't, we can usually prepare a file in the format it imports. We confirm this during discovery." },
      { question: "What about electronic tax invoices?", answer: "Rules differ by country. Kenya's eTIMS and Egypt's e-invoicing system are two examples. We check what applies to you with your accountant during discovery and design the workflow around it." },
      { question: "Will payments go out automatically?", answer: "No. The system prepares the work and a person approves it. Releasing money stays with your team." },
    ],
    cta: "Send us ten invoices and see what can be automated",
    related: [
      { href: "/document-digitization", label: "Document digitization" },
      { href: "/ai-automation", label: "AI automation" },
      { href: "/services/data-analytics", label: "Data & Analytics" },
    ],
  },
  {
    slug: "document-digitization",
    kind: "service",
    name: "Document Digitization",
    eyebrow: "Document digitization",
    h1: "Document digitization that makes paper searchable",
    metaTitle: "Document Digitization & OCR Services | Driftmark",
    metaDescription:
      "Document digitization with OCR and AI. Nivora by Driftmark turns paper files, forms and archives into structured records you can search and use.",
    answer:
      "Driftmark provides document digitization for organisations with paper records. Our Nivora service turns files, forms and archives into structured data that people can search and AI can read.",
    intro:
      "A scan is only a picture of a page. It becomes useful when the names, dates, amounts and reference numbers on it can be searched, sorted and connected to your other systems.",
    updated: UPDATED,
    message: "Hello Driftmark, I read your document digitization page. I would like to talk about our paper records.",
    blocks: [
      {
        type: "table",
        eyebrow: "The difference",
        title: "Scanning, OCR and structured data",
        head: ["", "Scanning only", "Scanning + OCR", "Structured data (Nivora)"],
        rows: [
          ["What you get", "Images or PDFs", "PDFs with searchable text", "Records with named fields, plus the text"],
          ["Find a file by name or number", "Only if the file was named well", "Usually", "Yes"],
          ["Sort, filter and count records", "No", "No", "Yes"],
          ["Ready for AI and dashboards", "No", "Partly", "Yes"],
        ],
      },
      {
        type: "cards",
        eyebrow: "What we digitise",
        title: "Records organisations bring to us first",
        dark: true,
        items: [
          { title: "Client and patient files", body: "Folders opened many times a year, where a missing page costs real time." },
          { title: "Forms and applications", body: "Registrations, loan forms and surveys, turned into rows you can filter." },
          { title: "Contracts and legal files", body: "Parties, dates and renewal terms, extracted and searchable." },
          { title: "Finance records", body: "Invoices, receipts and vouchers, linked to the original document.", href: "/invoice-automation", linkLabel: "Invoice automation" },
          { title: "Staff records", body: "Contracts, certificates and leave forms in one place, with controlled access." },
          { title: "Archives", body: "Older records you must keep, but rarely want to walk to a storeroom for." },
        ],
      },
      {
        type: "steps",
        eyebrow: "How it works",
        title: "Start with a sample, then do the rest",
        items: [
          { title: "Sample", body: "You choose a small set of typical documents, including difficult ones." },
          { title: "Agree the fields", body: "Together we decide what to extract, the format, and how sensitive documents are handled." },
          { title: "Convert", body: "We process the documents and flag anything that can't be read with confidence." },
          { title: "Check", body: "Results are compared with the originals before you accept them." },
          { title: "Deliver", body: "You receive a database, Markdown files or an import for the system you already use." },
        ],
      },
    ],
    faqTitle: "Questions about document digitization",
    faqs: [
      { question: "What is document digitization?", answer: "Document digitization is converting paper documents into digital records. Good digitization goes further than scanning: it extracts the text and key details so the records can be searched, sorted and used by other systems." },
      { question: "What is the difference between OCR and digitization?", answer: "OCR (optical character recognition) turns a picture of text into text. It is one step in digitization, which also covers organising the documents, extracting fields, checking the results and loading them into a system." },
      { question: "Do we have to ship our files to you?", answer: "Not necessarily. If you can scan or photograph the documents clearly, we can work from the images. For large archives, we agree the approach with you first." },
      { question: "How are confidential documents handled?", answer: "We agree this in writing before any documents move: who can see them, where they are stored and when our copies are deleted." },
      { question: "How much does document digitization cost?", answer: "It depends on the number of pages, their condition and how many fields you need. We price it after looking at a sample." },
    ],
    cta: "Which paper records would you like to search first?",
    related: [
      { href: "/services/data-analytics", label: "Data & Analytics" },
      { href: "/invoice-automation", label: "Invoice automation" },
      { href: "/ai-agency", label: "AI agency" },
    ],
  },
  {
    slug: "mobile-app-development",
    kind: "service",
    name: "Mobile App Development",
    eyebrow: "Mobile app development",
    h1: "Mobile app development for Android and iOS",
    metaTitle: "Mobile App Development Company | Driftmark",
    metaDescription:
      "Driftmark is a mobile app development company building Android and iOS apps for customers and field teams, with the systems and payments behind them.",
    answer:
      "Driftmark is a mobile app development company for businesses across Africa. We design, build and run Android and iOS apps, along with the systems and integrations behind them.",
    intro:
      "A good app is mostly decisions: what it must do on day one, what can wait, and how it behaves on an older phone with a weak connection. We make those decisions with you before we write code.",
    updated: UPDATED,
    message: "Hello Driftmark, I read your mobile app development page. I would like to talk about an app.",
    blocks: [
      {
        type: "cards",
        eyebrow: "What we build",
        title: "Apps for customers and for teams",
        dark: true,
        items: [
          { title: "Ordering and booking apps", body: "Customers browse, book and pay without a phone call." },
          { title: "Field team apps", body: "Visits, deliveries and inspections recorded on the spot, and sent when there is a connection." },
          { title: "Customer accounts", body: "Balances, statements, requests and support in one place." },
          { title: "Payments", body: "Mobile money, card or bank payments through the provider that serves your market." },
          { title: "AI features", body: "Search, assistants and document reading, added where they save the user time." },
          { title: "The system behind it", body: "The database, admin panel and integrations that keep the app useful.", href: "/services/software-engineering", linkLabel: "Software engineering" },
        ],
      },
      {
        type: "table",
        eyebrow: "Cost",
        title: "What decides the cost of an app",
        intro: "Nobody can price an app honestly from one sentence. These are the choices that move the price most, and how to keep each one under control.",
        head: ["Choice", "Costs less", "Costs more"],
        rows: [
          ["Platforms", "One shared codebase for Android and iOS", "Separate native apps"],
          ["First version", "The one job users need most", "Every feature at once"],
          ["User accounts", "One type of user", "Customers, staff, partners and admins"],
          ["Integrations", "One payment provider", "Several payment, accounting and stock systems"],
          ["Offline use", "Needs a connection", "Works offline and syncs later"],
          ["Design", "Clean standard components", "Custom animation and illustration"],
        ],
        note: "Also plan for the costs after launch: hosting, app store accounts, updates for new phone versions and support.",
      },
      {
        type: "list",
        eyebrow: "What's included",
        title: "What you get with your app",
        items: [
          "A short scope with the features for version one, agreed before the build",
          "Screen designs you can click through",
          "The Android and iOS app, plus the system behind it",
          "Testing on lower-cost phones and slow connections",
          "Help with Google Play and App Store submission",
          "Hosting, monitoring and support after launch",
        ],
      },
    ],
    faqTitle: "Questions about mobile app development",
    faqs: [
      { question: "How much does it cost to build an app?", answer: "It depends on the platforms, features, integrations and offline needs. We give you a price after a short discovery call, based on a written scope. The cheapest way to start is a first version that does one job well." },
      { question: "Should I build an app or a website?", answer: "Build a website or web app first if people use you occasionally or need to find you on Google. Build a mobile app if they use it often, need it offline, or need phone features such as notifications and the camera." },
      { question: "Do you build for both Android and iOS?", answer: "Yes. For many projects we recommend one shared codebase for both, which costs less to build and maintain." },
      { question: "Can you improve an app we already have?", answer: "Yes. We review the code and how it is hosted, then agree a plan to stabilise, improve or rebuild it." },
    ],
    cta: "What should your app do on day one?",
    related: [
      { href: "/services/software-engineering", label: "Software Engineering" },
      { href: "/services/cloud", label: "Cloud" },
      { href: "/ai-agency", label: "AI agency" },
    ],
  },
  {
    slug: "whatsapp-business-api-pricing",
    kind: "guide",
    name: "WhatsApp Business API Pricing",
    eyebrow: "Pricing guide",
    h1: "WhatsApp Business API pricing in Africa",
    metaTitle: "WhatsApp Business API Pricing in Africa (2026) | Driftmark",
    metaDescription:
      "WhatsApp Business API cost per message for South Africa, Egypt, Nigeria, Morocco, Kenya, Ghana and more, with free allowances and worked examples.",
    answer:
      "WhatsApp Business API pricing is per delivered message. In most African countries Meta charges $0.0225 for a marketing message and $0.0040 for a utility, authentication or service message. South Africa, Egypt, Nigeria and Morocco have their own rates.",
    intro:
      "The rules changed on 1 October 2026: replies to customers are no longer always free. This guide uses the rates Meta publishes, in US dollars, before tax and before any fee from your software provider.",
    updated: UPDATED,
    message: "Hello Driftmark, I read your WhatsApp API pricing guide. I would like to estimate the cost for my business.",
    blocks: [
      {
        type: "table",
        eyebrow: "Rates",
        title: "WhatsApp Business API cost per message",
        intro: "Rates depend on the customer's country code, not on where your business is.",
        head: ["Customer's country", "Marketing", "Utility", "Authentication", "Service"],
        rows: [
          ["South Africa", "$0.0379", "$0.0095", "$0.0095", "$0.0095"],
          ["Egypt", "$0.0644", "$0.0036", "$0.0036", "$0.0036"],
          ["Nigeria", "$0.0516", "$0.0067", "$0.0067", "$0.0067"],
          ["Morocco", "$0.0414", "$0.0230", "$0.0230", "$0.0230"],
          ["Rest of Africa, including Algeria, Kenya, Ethiopia, Ghana, Angola, Côte d'Ivoire, Tanzania and Uganda", "$0.0225", "$0.0040", "$0.0040", "$0.0040"],
        ],
        note: "Meta's list rates in USD, effective 1 October 2026 and checked on 22 December 2026. Large senders can earn lower utility and authentication rates. Some businesses pay a higher international rate for authentication messages.",
      },
      {
        type: "cards",
        eyebrow: "Message types",
        title: "Which rate applies to your message",
        dark: true,
        items: [
          { title: "Marketing", body: "Offers, launches and win-back messages. Sent as a template that Meta approves. The most expensive type." },
          { title: "Utility", body: "Order confirmations, delivery updates and payment reminders. Also a template." },
          { title: "Authentication", body: "One-time codes for sign-in and verification." },
          { title: "Service", body: "Free-form replies from your staff or your chatbot, within 24 hours of the customer's last message." },
        ],
      },
      {
        type: "list",
        eyebrow: "What's free",
        title: "When you don't pay Meta",
        items: [
          "Messages customers send to you",
          "The first 1,000 service messages each month, for each business phone number. Unused messages don't roll over",
          "Messages inside a free entry point window, which opens when you reply to a customer who came from a Click to WhatsApp ad on a phone. It can stay open for up to 7 days",
          "Messages that are sent but never delivered",
        ],
      },
      {
        type: "table",
        eyebrow: "Worked example",
        title: "What a month could cost",
        intro: "One phone number sends 3,000 service replies, 500 utility messages and 1,000 marketing messages in a month. The first 1,000 service replies are free, so 2,000 are charged.",
        head: ["All customers in", "Service (2,000)", "Utility (500)", "Marketing (1,000)", "Monthly total"],
        rows: [
          ["Kenya, Ghana or Algeria", "$8.00", "$2.00", "$22.50", "$32.50"],
          ["South Africa", "$19.00", "$4.75", "$37.90", "$61.65"],
          ["Nigeria", "$13.40", "$3.35", "$51.60", "$68.35"],
          ["Egypt", "$7.20", "$1.80", "$64.40", "$73.40"],
          ["Morocco", "$46.00", "$11.50", "$41.40", "$98.90"],
        ],
        note: "Meta's charges only. Your software subscription or chatbot running costs are separate.",
      },
      {
        type: "steps",
        eyebrow: "Spend less",
        title: "Four ways to keep the bill down",
        items: [
          { title: "Answer in one message", body: "Three short replies cost three times as much as one complete reply. Good chatbots put the whole answer in one message." },
          { title: "Send fewer, better promotions", body: "Marketing is the highest rate. Send to customers who are likely to buy, not to the whole list." },
          { title: "Label messages correctly", body: "An order update that includes an offer can be charged as marketing. Keep the two apart." },
          { title: "Add a payment method", body: "Without one, Meta stops delivering service messages once the free 1,000 are used." },
        ],
      },
    ],
    faqTitle: "Questions about WhatsApp API pricing",
    faqs: [
      { question: "Is the WhatsApp Business API free?", answer: "Not entirely. Meta charges per delivered message, with 1,000 free service messages per phone number each month. The separate WhatsApp Business app is free, but it runs on a phone and can't connect a full chatbot to your systems." },
      { question: "Are replies within 24 hours still free?", answer: "Only the first 1,000 service messages per phone number each month. Since 1 October 2026, Meta charges for service messages after that, and for utility messages sent inside the 24-hour window." },
      { question: "Does a chatbot reply count as a service message?", answer: "Yes, when it is a free-form reply from your own chatbot within 24 hours of the customer's message. Meta's own AI, Meta Business Agent, is priced separately at $2.00 per million tokens, which Meta estimates at about 4 to 5 US cents per message." },
      { question: "Can Meta change these prices?", answer: "Yes. Meta says it may update rates on the first day of each quarter, with at least one month's notice for a rate change. Check Meta's rate card before you set a budget." },
    ],
    cta: "Want an estimate for your own message volume?",
    related: [
      { href: "/whatsapp-chatbot", label: "WhatsApp chatbots" },
      { href: "/how-to-automate-whatsapp-messages", label: "How to automate WhatsApp messages" },
      { href: "/manychat-alternatives", label: "Manychat alternatives" },
    ],
    sources: [
      { label: "Meta: Pricing on the WhatsApp Business Platform", href: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing" },
      { label: "WhatsApp: Platform pricing and rate lookup", href: "https://whatsappbusiness.com/products/platform-pricing/" },
    ],
  },
  {
    slug: "how-to-automate-whatsapp-messages",
    kind: "guide",
    name: "How to Automate WhatsApp Messages",
    eyebrow: "How-to guide",
    h1: "How to automate WhatsApp messages for your business",
    metaTitle: "How to Automate WhatsApp Messages for Business | Driftmark",
    metaDescription:
      "How to automate WhatsApp messages: free greeting and away messages in the WhatsApp Business app, or a chatbot on the WhatsApp Business API. Step by step.",
    answer:
      "To automate WhatsApp messages, turn on greeting messages, away messages and quick replies in the free WhatsApp Business app. If you need real answers, orders or bookings handled automatically, connect a chatbot to the WhatsApp Business API.",
    intro: "Start with the free option. Move to the API when one phone can no longer keep up.",
    updated: UPDATED,
    message: "Hello Driftmark, I read your guide to automating WhatsApp messages. I would like help setting it up.",
    blocks: [
      {
        type: "steps",
        eyebrow: "Option 1: free",
        title: "Automate replies in the WhatsApp Business app",
        items: [
          { title: "Install WhatsApp Business", body: "Download the WhatsApp Business app and register your business number. Back up your chats first if you are moving from regular WhatsApp." },
          { title: "Open the business tools", body: "In the app, open the menu or settings and choose Business tools. Names can differ slightly between Android and iPhone." },
          { title: "Turn on a greeting message", body: "Choose Greeting message, switch it on and write a short welcome. Say what you sell and what the customer should send you." },
          { title: "Set an away message", body: "Choose Away message and schedule it outside your business hours. Tell customers when you will reply." },
          { title: "Save quick replies", body: "Choose Quick replies and save answers you type often, such as prices or directions. In a chat, type / to pick one." },
        ],
      },
      {
        type: "steps",
        eyebrow: "Option 2: full automation",
        title: "Automate conversations with the WhatsApp Business API",
        items: [
          { title: "Choose one job", body: "Pick the conversation that takes the most time, such as delivery questions or bookings. Collect real examples of it." },
          { title: "Set up your Meta business account", body: "Create or open your business portfolio, add your details and complete verification if Meta asks for it." },
          { title: "Connect a phone number", body: "Use a new number, or check the options for the one you have before you move it. Add a payment method." },
          { title: "Connect the software", body: "Use a ready-made platform, or have a chatbot built that connects to your own stock, orders or bookings." },
          { title: "Get message templates approved", body: "You need a Meta-approved template to message a customer more than 24 hours after their last message." },
          { title: "Test, then go live", body: "Try real customer questions, including confusing ones. Always give people a way to reach a person." },
        ],
      },
      {
        type: "table",
        eyebrow: "Which one?",
        title: "App or API: choose by what you need",
        head: ["You need to", "WhatsApp Business app", "WhatsApp Business API"],
        rows: [
          ["Welcome new customers", "Yes", "Yes"],
          ["Reply when you are closed", "Yes, one set message", "Yes, with a real answer"],
          ["Check stock or an order", "No", "Yes, when connected to your system"],
          ["Take a booking and save it", "No", "Yes"],
          ["Cost", "Free", "Meta's message charges plus software"],
        ],
      },
      {
        type: "table",
        eyebrow: "Fix it",
        title: "Common problems and what to do",
        head: ["Problem", "Likely reason", "Fix"],
        rows: [
          ["The away message doesn't send", "The schedule or recipient setting excludes that chat", "Check the schedule and who receives it, and that the phone is online"],
          ["You can't message a customer first", "The 24-hour window has closed", "Send an approved template to a customer who agreed to hear from you"],
          ["Replies stop partway through the month", "The 1,000 free service messages are used and there is no payment method", "Add a payment method in Meta's Billing Hub"],
          ["Your number is restricted", "Too many people blocked or reported your messages", "Stop bulk sending and message only people who opted in"],
        ],
      },
    ],
    faqTitle: "Questions about automating WhatsApp",
    faqs: [
      { question: "Can I automate WhatsApp messages for free?", answer: "Yes. The WhatsApp Business app includes greeting messages, away messages and quick replies at no cost. They send fixed text, so they can't look up an order or answer a new question." },
      { question: "Is it safe to use unofficial WhatsApp automation tools?", answer: "We advise against them. Browser extensions and unofficial bots can break WhatsApp's terms and get your number banned. Use the WhatsApp Business app or the official API." },
      { question: "Are AI chatbots allowed on WhatsApp?", answer: "Yes, when AI supports your own business, such as answering your customers. Meta's terms prohibit AI providers from using the platform to offer an AI assistant as the main product, with exceptions in certain countries." },
      { question: "How much does WhatsApp automation cost?", answer: "The app is free. With the API you pay Meta per delivered message, after 1,000 free service messages a month, plus your software. Our pricing guide lists the rates by country." },
    ],
    cta: "Want us to set up WhatsApp automation for you?",
    related: [
      { href: "/whatsapp-chatbot", label: "WhatsApp chatbots" },
      { href: "/whatsapp-business-api-pricing", label: "WhatsApp Business API pricing" },
      { href: "/ai-customer-service", label: "AI customer service" },
    ],
    sources: [
      { label: "Meta: Pricing and customer service windows", href: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing" },
      { label: "Meta: Terms for WhatsApp Business Platform", href: "https://www.facebook.com/legal/Meta-Terms-for-WhatsApp-Business-Platform" },
    ],
  },
  {
    slug: "best-workflow-automation-tools",
    kind: "guide",
    name: "Best Workflow Automation Tools",
    eyebrow: "Comparison",
    h1: "Best workflow automation tools in 2026",
    metaTitle: "Best Workflow Automation Tools in 2026 | Driftmark",
    metaDescription:
      "Zapier, Make, n8n, Power Automate and Activepieces compared on price, free plan, best fit and one honest downside. Plus when to build your own.",
    answer:
      "Make is the best workflow automation tool for most small businesses in 2026, because paid plans start at $9 a month, billed yearly. Zapier is the simplest to start with, n8n suits technical teams, and Power Automate suits companies already on Microsoft 365.",
    intro:
      "We compared five tools using their published prices, limits and hosting options. We also build custom automation, so we have included that option with its downside.",
    updated: UPDATED,
    message: "Hello Driftmark, I read your workflow automation tools guide. I would like advice on which option fits us.",
    blocks: [
      {
        type: "table",
        eyebrow: "Prices",
        title: "Workflow automation tools compared",
        head: ["Tool", "Free option", "Lowest paid plan", "What you get", "Best for"],
        rows: [
          ["Make", "1,000 credits a month", "$9 a month billed yearly, or $10.59 monthly", "10,000 credits a month", "Small businesses that want value"],
          ["Zapier", "100 tasks a month", "$19.99 a month billed yearly, or $29.99 monthly", "750 tasks a month", "The simplest start"],
          ["n8n", "Free if you host it yourself", "€20 a month billed yearly", "2,500 workflow runs a month", "Technical teams"],
          ["Power Automate", "30-day trial", "$15 per user a month, paid yearly", "Cloud flows and attended desktop flows", "Microsoft 365 companies"],
          ["Activepieces", "1,000 credits a month, or host it yourself", "$20 a month billed monthly", "10,000 credits a month", "Teams that want open source"],
          ["Custom build (Driftmark)", "No", "Priced after a discovery call", "Built around your workflow", "Workflows that tools can't handle"],
        ],
        note: "Prices from each vendor's website on 22 December 2026, before tax. Credits, tasks and runs are counted differently, so compare them using your own workflow.",
      },
      {
        type: "cards",
        eyebrow: "The tools",
        title: "What each one is good at, and one downside",
        items: [
          { title: "Make", body: "A visual builder with routers and filters, good for workflows that branch. Downside: every module action uses a credit, so long workflows use up a plan quickly." },
          { title: "Zapier", body: "The easiest way to connect two apps when nobody on the team is technical. Downside: it becomes expensive as the number of tasks grows." },
          { title: "n8n", body: "Charges per workflow run, not per step, and you can host it yourself to control your data. Downside: self-hosting needs someone to maintain and secure it." },
          { title: "Power Automate", body: "Works closely with Outlook, Excel, Teams and SharePoint, and can automate older desktop software. Downside: it is priced per user and makes less sense outside Microsoft." },
          { title: "Activepieces", body: "Open source, with unlimited flows on the free plan. Downside: the next step up from Plus is a large jump, to $200 a month." },
          { title: "Custom build", body: "An AI agent or integration made for your process, including local payment and government systems. Downside: it costs more to start than any subscription.", href: "/ai-automation", linkLabel: "How we build automation" },
        ],
      },
      {
        type: "steps",
        eyebrow: "How to choose",
        title: "Pick a tool in four steps",
        items: [
          { title: "Write down one workflow", body: "List each step, each system and how often it runs in a month." },
          { title: "Check the connections", body: "Make sure the tool supports the apps you use, including your payment provider and accounting system." },
          { title: "Estimate usage", body: "Multiply steps by monthly runs. A 10-step workflow that runs 1,000 times a month is about 10,000 actions." },
          { title: "Build it on a free plan", body: "If it works, pay for it. If it needs constant workarounds, a custom build may cost less over time." },
        ],
      },
    ],
    faqTitle: "Questions about workflow automation tools",
    faqs: [
      { question: "What is the best free workflow automation tool?", answer: "If you can run your own server, the self-hosted editions of n8n and Activepieces are free to use. If you can't, the free plans from Make and Activepieces each include 1,000 credits a month." },
      { question: "What are the best Zapier alternatives?", answer: "Make for a lower price, n8n for technical teams, Activepieces for open source and Power Automate for companies that use Microsoft 365." },
      { question: "Is n8n better than Zapier?", answer: "For technical teams with long workflows, often yes, because n8n charges per run and Zapier charges per task. For a non-technical team connecting common apps, Zapier is easier." },
      { question: "When should I build custom automation instead?", answer: "When your process depends on a system these tools don't connect to, when documents or messages need judgement, or when the monthly usage bill has grown larger than the cost of building it." },
    ],
    cta: "Not sure whether to buy a tool or build?",
    related: [
      { href: "/ai-automation", label: "AI automation" },
      { href: "/ai-agency", label: "AI agency" },
      { href: "/manychat-alternatives", label: "Manychat alternatives" },
    ],
    sources: [
      { label: "Make pricing", href: "https://www.make.com/en/pricing" },
      { label: "Zapier pricing", href: "https://zapier.com/pricing" },
      { label: "n8n pricing", href: "https://n8n.io/pricing/" },
      { label: "Power Automate pricing", href: "https://www.microsoft.com/en-us/power-platform/products/power-automate/pricing" },
      { label: "Activepieces pricing", href: "https://www.activepieces.com/pricing" },
    ],
  },
  {
    slug: "manychat-alternatives",
    kind: "guide",
    name: "Manychat Alternatives",
    eyebrow: "Alternatives",
    h1: "6 best Manychat alternatives in 2026",
    metaTitle: "6 Best Manychat Alternatives in 2026 (WhatsApp) | Driftmark",
    metaDescription:
      "Manychat alternatives for WhatsApp compared: Wati, Chatfuel, respond.io, Tidio, Landbot and a custom chatbot, with real prices and one downside each.",
    answer:
      "The best Manychat alternatives for WhatsApp in 2026 are Wati for small teams, Chatfuel for a low starting price and respond.io for larger support teams. A custom chatbot suits businesses that need it connected to their own systems.",
    intro:
      "Manychat is a good product, especially for Instagram creators. People usually look elsewhere because they need a bigger team inbox, WhatsApp as the main channel, or a chatbot that can check stock and orders in their own system.",
    updated: UPDATED,
    message: "Hello Driftmark, I read your Manychat alternatives guide. I would like advice on a WhatsApp chatbot.",
    blocks: [
      {
        type: "table",
        eyebrow: "Prices",
        title: "Manychat and its alternatives compared",
        head: ["Tool", "Starting price", "Included", "Best for"],
        rows: [
          ["Manychat", "Free, then $14 a month billed yearly ($17 monthly)", "25 active contacts free, 250 on Essential", "Instagram creators and small shops"],
          ["Wati", "$49 a month billed yearly", "3 users", "Small teams that sell on WhatsApp"],
          ["Chatfuel", "$18 a month billed yearly", "$20 of AI credits a month", "A low-cost AI chatbot"],
          ["respond.io", "$79 a month billed yearly ($99 monthly)", "Priced by monthly active contacts", "Larger support and sales teams"],
          ["Tidio", "$63 a month billed yearly (Growth)", "From 100 conversations, WhatsApp included", "Website chat with WhatsApp added"],
          ["Landbot", "$176 a month billed yearly, with WhatsApp", "2,500 chats, 3 seats and one WhatsApp number", "Guided forms and lead capture"],
          ["Custom chatbot (Driftmark)", "Priced after a discovery call", "Built around your systems", "Orders and bookings in your own system"],
        ],
        note: "Prices from each vendor's website on 22 December 2026, before tax. Meta's WhatsApp message charges are separate. The Landbot price is the Professional plan plus its WhatsApp add-on outside the EU.",
      },
      {
        type: "cards",
        eyebrow: "The alternatives",
        title: "Who each one suits, and one downside",
        items: [
          { title: "Wati", body: "Built around WhatsApp, with a shared team inbox. Downside: extra users are charged separately, from $24 each a month on the Pro plan." },
          { title: "Chatfuel", body: "AI replies, a shared inbox and bookings at a low starting price. Downside: AI replies and templates use credits, so busy months cost more." },
          { title: "respond.io", body: "Several channels in one inbox, with tools for assigning and tracking conversations. Downside: the price rises with the number of people you talk to." },
          { title: "Tidio", body: "Strong on website live chat, with WhatsApp in the same inbox. Downside: plans are limited by conversations, starting at 100 on Growth." },
          { title: "Landbot", body: "Good for step-by-step conversations that work like a friendly form. Downside: WhatsApp needs a higher plan and an add-on." },
          { title: "Custom chatbot", body: "Checks your stock, records orders and follows your rules, in your customers' language. Downside: it takes longer to launch and costs more upfront than a subscription.", href: "/whatsapp-chatbot", linkLabel: "WhatsApp chatbots" },
        ],
      },
      {
        type: "steps",
        eyebrow: "How to switch",
        title: "Move from Manychat without losing customers",
        items: [
          { title: "Export your contacts", body: "Save your contacts, tags and a copy of each automation. Keep a record of who agreed to receive messages." },
          { title: "Rebuild your busiest flow first", body: "Most conversations usually go through one or two automations. Start there." },
          { title: "Test on another number", body: "Run the new chatbot on a test number with your own team." },
          { title: "Move your WhatsApp number", body: "Ask the new provider to confirm the steps and any downtime, then move at a quiet time." },
          { title: "Cancel when it is stable", body: "Keep both running for a short time. Manychat annual plans can't be downgraded until the term ends, so check your renewal date." },
        ],
      },
    ],
    faqTitle: "Questions about Manychat alternatives",
    faqs: [
      { question: "What is the best Manychat alternative for WhatsApp?", answer: "Wati is a good choice for small teams because it is built around WhatsApp. If the chatbot must read or update your own stock, order or booking system, a custom chatbot is a better fit." },
      { question: "Is there a free alternative to Manychat?", answer: "Tidio has a free plan with 50 human conversations a month, and Landbot has one with 100 chats, although its free plan only includes a WhatsApp test number. For basic replies on WhatsApp, the WhatsApp Business app is free." },
      { question: "Does Manychat support WhatsApp?", answer: "Yes. WhatsApp is one of its channels, along with Instagram, Messenger, TikTok, Telegram, SMS and email." },
      { question: "Why is Driftmark on this list?", answer: "We build custom WhatsApp chatbots, so we have an interest here. For a small shop with simple questions, one of the subscriptions above is usually the better first step." },
    ],
    cta: "Need a WhatsApp chatbot that knows your business?",
    related: [
      { href: "/whatsapp-chatbot", label: "WhatsApp chatbots" },
      { href: "/whatsapp-business-api-pricing", label: "WhatsApp Business API pricing" },
      { href: "/best-workflow-automation-tools", label: "Workflow automation tools" },
    ],
    sources: [
      { label: "Manychat pricing", href: "https://manychat.com/pricing" },
      { label: "Wati pricing", href: "https://www.wati.io/pricing/" },
      { label: "Chatfuel pricing", href: "https://chatfuel.com/pricing" },
      { label: "respond.io pricing", href: "https://respond.io/pricing" },
      { label: "Tidio pricing", href: "https://www.tidio.com/pricing/" },
      { label: "Landbot pricing", href: "https://landbot.io/pricing" },
    ],
  },
  {
    slug: "facts",
    kind: "facts",
    name: "Driftmark Facts",
    eyebrow: "Company facts",
    h1: "Driftmark facts",
    metaTitle: "Driftmark Facts: Services, Pricing and Products (2026)",
    metaDescription:
      "Key facts about Driftmark Technologies: what we do, who we work with, how pricing works, our own products, office address and contact details.",
    answer:
      "Driftmark Technologies is an AI and software engineering company for businesses and institutions. It builds AI agents, WhatsApp chatbots, data platforms and custom software.",
    updated: UPDATED,
    message: "Hello Driftmark, I read your facts page and I have a question.",
    blocks: [
      {
        type: "table",
        eyebrow: "At a glance",
        title: "Company details",
        head: ["Fact", "Detail"],
        rows: [
          ["Name", "Driftmark Technologies"],
          ["What it is", "An AI and software engineering company"],
          ["Who it is for", "Businesses and institutions, from small companies to the public sector"],
          ["Where it works", "Clients anywhere, on-site or remotely, including across Africa"],
          ["Office", "Rose Garden Road, Dar Village Office Park, Mikocheni, Dar es Salaam, Tanzania"],
          ["Work delivered", "More than 100 websites and systems"],
          ["Own products", "Nivora, Mkwawa, Shopi, Atlas and CV Chap Chap"],
          ["Email", "hello@driftmark.co.tz"],
          ["Phone and WhatsApp", "+255 682 152 148"],
          ["Reply time", "Same day on WhatsApp and email"],
        ],
      },
      {
        type: "table",
        eyebrow: "Services and pricing",
        title: "What Driftmark does and how it is priced",
        head: ["Service", "What it covers", "Pricing"],
        rows: [
          ["AI agents and automation", "Customer messages, invoices, reports and follow-ups", "Per project, after a discovery call"],
          ["WhatsApp chatbots", "Chatbots on the WhatsApp Business API", "Per project, plus Meta's message charges"],
          ["Data and analytics", "Data engineering, dashboards and document digitization", "Per project, after a discovery call"],
          ["Software engineering", "Web applications, mobile apps and integrations", "Per project, after a discovery call"],
          ["Cloud", "Set-up, migration and operations", "Per project, after a discovery call"],
          ["Cyber security", "Agent-assisted penetration testing and hardening", "Per project, after a written scope"],
        ],
        note: "Most projects start with one workflow, so the client sees results before expanding.",
      },
      {
        type: "table",
        eyebrow: "Products",
        title: "Software Driftmark builds and runs",
        head: ["Product", "What it does", "Price or access"],
        rows: [
          ["Nivora", "Turns paper records into structured, AI-ready data", "On request"],
          ["Mkwawa", "Agent-assisted security testing for websites, apps and systems", "On request"],
          ["Atlas", "School management system for Tanzanian schools", "TZS 2,500,000 per school per year, 20,000 SMS included"],
          ["Shopi", "An online shop in one link for social sellers", "See shopi.tz"],
          ["CV Chap Chap", "CV builder for job seekers", "See cvchapchap.com"],
          ["Exchange Rates API", "Bank of Tanzania reference rates as JSON and CSV", "Free, no key needed"],
        ],
      },
      {
        type: "list",
        eyebrow: "Connections",
        title: "Systems Driftmark works with",
        items: [
          "WhatsApp Business API, email and SMS",
          "Mobile money and other payment providers, through their APIs",
          "Accounting software, spreadsheets and databases",
          "Existing customer, stock and booking systems that offer an API or export",
        ],
      },
    ],
    faqTitle: "Quick answers about Driftmark",
    faqs: [
      { question: "What is Driftmark?", answer: "Driftmark Technologies is an AI and software engineering company that builds AI agents, WhatsApp chatbots, data platforms and custom software for businesses and institutions." },
      { question: "How much does Driftmark cost?", answer: "Client projects are scoped and priced after a short discovery call, usually starting with one workflow. The Atlas school management system has a fixed price of TZS 2,500,000 per school per year." },
      { question: "Does Driftmark work outside Tanzania?", answer: "Yes. Driftmark is based in Dar es Salaam and takes on projects from clients anywhere, remotely or on-site." },
      { question: "How do I contact Driftmark?", answer: "Message +255 682 152 148 on WhatsApp or email hello@driftmark.co.tz. We reply the same day." },
    ],
    cta: "Have a question that isn't answered here?",
    related: [
      { href: "/ai-agency", label: "AI agency" },
      { href: "/ai-automation", label: "AI automation" },
      { href: "/school-management-system", label: "Atlas" },
    ],
  },
];

export const landingBySlug = (slug: string) => landingPages.find((p) => p.slug === slug);
