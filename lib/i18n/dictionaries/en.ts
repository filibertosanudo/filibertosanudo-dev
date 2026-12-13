import type { Dictionary } from "../dictionary";

const dictionary: Dictionary = {
  meta: {
    title: "Filiberto Sañudo — Full-Stack Developer",
    description:
      "I build web products that are fast, reliable, and free of technical debt — for businesses that need to sell more and teams that need to ship sooner.",
  },
  hero: {
    eyebrow: "Full-Stack Developer · Freelance & Product",
    valueProp:
      "I build websites and systems that win customers for your business: they quote, book and send every lead to your WhatsApp. Try them before you talk to me.",
    ctaLabel: "Let's work together",
    viewProjectsLabel: "View projects",
    statusAvailable: "Available for projects",
    statusBusy: "Fully booked",
    location: "Based in LATAM · Remote work",
    scrollCta: "Scroll to learn more",
    industriesLabel: "Already running for",
  },
  projectsSection: {
    eyebrow: "01 · Projects",
    title: "Case studies",
    problemLabel: "Problem",
    resultLabel: "Result",
    tryItLabel: "What to try",
    demoLabel: "Try the demo",
    codeLabel: "View code",
    moreTitle: "Other projects",
    howBuiltLabel: "How it's built",
  },
  projects: [
    {
      index: "01",
      name: "Sobremesa — restaurant management system",
      problem:
        "Paper tickets, reservations over WhatsApp and a cash count that never adds up, while guests wait for someone to take their order.",
      decisions:
        "Next.js 16 and PostgreSQL with row level security isolating each restaurant; a live order board and kitchen screen over LISTEN/NOTIFY; card payments through Stripe Connect into each business's own account; over 1,600 automated tests.",
      result:
        "Website, QR ordering at the table, reservations, kitchen, cash register and reports in one system, ready to take on each client's brand.",
      stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Stripe", "Docker"],
      featured: {
        slug: "marea",
        industry: "Restaurants",
        tagline: "Shown through Marea, a fictional seafood restaurant in Mazatlán.",
        imageAlt: "Marea's website: a palapa facing the sea beside the headline “This morning's catch, on your table by noon”.",
        tryIt: "Scan a table's QR code, order from your phone and watch the order reach the kitchen screen.",
      },
    },
    {
      index: "02",
      name: "Repair shop management system",
      problem:
        "Customers call to ask whether their device is ready, dispute a price nobody wrote down, and there is no record of the state it arrived in.",
      decisions:
        "Next.js 16 and PostgreSQL; quotes the customer approves from a private link; a state machine enforced after a row lock; a history the database refuses to rewrite; email notices that are never lost or sent twice.",
      result:
        "Intake with a folio and a QR code, live tracking, customer-approved quotes, payments and warranties in one panel.",
      stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Docker"],
      featured: {
        slug: "voltio",
        industry: "Repair shops",
        tagline: "Shown through Voltio, a fictional repair shop in Guadalajara.",
        imageAlt: "Voltio's website: a phone shows an approved quote beside the headline “Your device in good hands”.",
        tryIt: "Open an order as the customer, approve the quote from your phone and watch the shop's panel change.",
      },
    },
    {
      index: "03",
      name: "Lindero — real estate website",
      problem:
        "Listing portals show photos, price and bedrooms, but not what actually decides a purchase in Hermosillo: where the sun hits, how much the summer electricity bill comes to and what the monthly payment is.",
      decisions:
        "Next.js 16 with Cache Components: the whole inventory is prerendered and loads instantly; sun exposure comes from the sun's real position for each façade; custom price clustering on the map; page transitions with View Transitions; accessibility checked with axe.",
      result:
        "A one-sentence search, listings that answer what buyers ask, a “how much can I afford?” tool that shows the homes within reach of a mortgage, the monthly cost of living in each home, a single-trip tour of every saved home, a home-value estimator for sellers and an agents' panel where every booked visit arrives as a lead and each listing shows who is looking for something like it.",
      stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Leaflet"],
      featured: {
        slug: "lindero",
        industry: "Real estate agencies",
        tagline: "Shown through Lindero, a fictional real estate agency in Hermosillo.",
        imageAlt: "Lindero's home page: the one-sentence search, “I'm looking for a house for sale in any neighborhood, any price”, beside a house with a pool.",
        tryIt: "Book a visit to any house under your name and watch yourself arrive in the agents' panel, with your visit on the calendar.",
      },
    },
    {
      index: "04",
      name: "Mediodía — website for solar panel installers",
      problem:
        "Anyone thinking about solar panels wants to know one thing: how much they'll save and how long until the panels pay for themselves. Most solar websites answer with “get a free quote” and a form, and the answer comes days later.",
      decisions:
        "Next.js 16 with Cache Components; CFE's 1F and DAC rates with their summer and winter tiers, and net metering simulated month by month; panel layout on the roof worked out from the sun's real shadow in Hermosillo; accessibility checked with axe.",
      result:
        "Visitors type what they paid for electricity and instantly see how many panels they need, what they cost and how many years until they pay off. They book the site visit over WhatsApp and the request lands in the installer's panel, which tracks it until CFE swaps the meter. Customers get a link to follow their installation without having to ask, compare their first bill with the estimate and refer the installer with their own link.",
      stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      featured: {
        slug: "mediodia",
        industry: "Solar installers",
        tagline: "Shown through Mediodía, a fictional installer in Hermosillo.",
        imageAlt: "Mediodía's home page: the question “How much did you pay for electricity in July and August?” with $8,400 written large beside a year of bills, today and with panels.",
        tryIt: "Type what you paid for electricity in summer, change the number of panels and book a visit: your request shows up in the installer's panel.",
      },
    },
    {
      index: "05",
      name: "Quinta Tamarindo — website for event venues",
      problem:
        "Anyone planning a wedding or a quinceañera sends several venues the same question: is my date free and how much will it cost? The answer arrives hours later over WhatsApp, as a PDF, and the venue that answers first wins.",
      decisions:
        "Next.js 16 with Cache Components; a year of availability with free, on-hold and booked dates; Culiacán's sunset worked out for every date; a floor plan that sets the tables between the garden's trees; accessibility checked with axe.",
      result:
        "Visitors see which dates are still free, get a quote on the spot and book a tour over WhatsApp with the date held for three days. The request lands in the owner's panel, which tracks the calendar, clients by stage and installments until the event is paid off. If a date is taken, the visitor joins a waitlist; the quote can be shared over WhatsApp with whoever decides and shows the total as monthly installments, which the panel collects and flags when they run late.",
      stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      featured: {
        slug: "quinta",
        industry: "Event venues",
        tagline: "Shown through Quinta Tamarindo, a fictional venue in Culiacán.",
        imageAlt: "Quinta Tamarindo's cover: a toast under a string of lights, the title “Weddings and quinceañeras under the tamarind trees” and the Saturdays still free.",
        tryIt: "Pick a free Saturday, get a quote and book a tour: the date goes on hold in the calendar and your request lands in the venue's panel.",
      },
    },
    {
      index: "06",
      name: "Point-of-Sale System (Telecom)",
      problem: "Manage inventory, customers, and sales without relying on manual processes.",
      decisions:
        "Full CRUD in PHP + MySQL, login-based authentication, Bootstrap interface tailored for fast point-of-sale use.",
      result: "A working system with centralized operations.",
      stack: ["PHP", "MySQL", "Bootstrap"],
    },
    {
      index: "07",
      name: "Real Estate Management System",
      problem: "Centralize clients, properties, appointments, and sales without manual scheduling.",
      decisions:
        "CRUD in PHP + MySQL, appointments module, cross-referenced queries across clients, properties, and sales.",
      result: "A full real-estate sales cycle run from a single system.",
      stack: ["PHP", "HTML", "MySQL"],
    },
    {
      index: "08",
      name: "Custom Curtain Quoting Tool",
      problem: "Manual quotes that were slow and error-prone, with many variables per product.",
      decisions:
        "A dynamic form that adapts its fields to the material; real-time cost and measurement calculations in JavaScript with no page reloads; full CRUD built on Laravel + MySQL.",
      result: "Faster, more consistent quotes.",
      stack: ["Laravel", "MySQL", "JavaScript", "Bootstrap"],
    },
  ],
  servicesSection: {
    eyebrow: "02 · Services",
    title: "What I can build for your business",
    intro:
      "Each project above is a live demo of something I can build for you, with your brand, your data and the way you work.",
    examplesLabel: "See it in",
    andWord: "and",
    offers: [
      {
        title: "A website that brings you customers",
        body: "For real estate agencies, restaurants, clinics and local businesses. Fast on phones, easy to find on Google, and every inquiry reaching your WhatsApp or your dashboard with a name and a phone number.",
        price: "From US$650",
        priceDetail: "Ready in 2 to 3 weeks. With a quote calculator, online booking or a dashboard for your leads, from US$1,900 and 4 to 6 weeks.",
        examples: [
          { slug: "lindero", name: "Lindero" },
          { slug: "mediodia", name: "Mediodía" },
          { slug: "marea", name: "Marea" },
        ],
      },
      {
        title: "A system to run your business",
        body: "Orders, appointments, work orders, payments or inventory: what you track today on paper, in spreadsheets and over WhatsApp, in one system your team uses from their phones.",
        price: "From US$4,400",
        priceDetail: "8 to 12 weeks, depending on how many modules you need. Paid in three parts as you see it working.",
        examples: [
          { slug: "marea", name: "Sobremesa" },
          { slug: "voltio", name: "Voltio" },
          { slug: "quinta", name: "Quinta Tamarindo" },
        ],
      },
      {
        title: "Fix the website you already have",
        body: "If your site is slow, doesn't show up on Google or never gets messages, I review it, explain what's wrong in plain words and fix it.",
        price: "Review: US$140",
        priceDetail: "In 3 days you get what's wrong and what it costs to fix. If you hire me for the fix, the review is credited.",
        examples: [],
      },
    ],
    pricingTitle: "What every price includes",
    pricingNotes: [
      "A fixed price, in writing, before any work starts: it doesn't change halfway.",
      "For a website, half to start and half once it's live; for a system, three payments.",
      "The domain and the accounts are in your name, and the code is yours too.",
      "A month of free adjustments after launch. After that, optional maintenance from US$110 a month.",
      "Prices in US dollars; in Mexico, quoted in pesos plus VAT if you need an invoice.",
    ],
    processTitle: "How we work",
    steps: [
      {
        title: "We talk",
        body: "A call about your business, your customers and what you need. Free, no strings attached.",
      },
      {
        title: "A written proposal",
        body: "What's included, what it costs and when it's ready, before any work starts.",
      },
      {
        title: "Weekly progress",
        body: "From the first week you see the site working at a link you can open on your phone.",
      },
      {
        title: "Launch",
        body: "We publish it on your domain and I show you how to use it and change what you need.",
      },
    ],
    cta: "Tell me about your business",
  },
  caseStudyLabels: {
    readCase: "Read the case study",
    back: "Back to projects",
    metaSuffix: "Case study",
  },
  caseStudies: {
    marea: {
      kicker: "Case study · Restaurants",
      title: "Sobremesa, a complete restaurant system",
      summary:
        "A restaurant's website, table ordering, kitchen, cash register and reports in one system. Shown through Marea, a fictional seafood restaurant in Mazatlán; each real client gets its own website and brand on top of the same system.",
      facts: [
        { label: "For", value: "Restaurants and small chains" },
        { label: "My role", value: "Design, full-stack development and deployment" },
        { label: "Tests", value: "Over 1,600, with integration and E2E" },
        { label: "Stack", value: "Next.js 16, PostgreSQL, Prisma, Stripe Connect, Docker" },
      ],
      sections: [
        {
          heading: "The problem",
          body: [
            "In a small restaurant the order is a paper ticket, reservations come in over WhatsApp and the cash count never adds up. Guests wait for someone to take their order, and the owner doesn't know what sold until the money is counted.",
          ],
        },
        {
          heading: "A website that sells",
          body: [
            "The restaurant's website is built from its own data: menu, specials, testimonials and hours are edited from the panel. Booking a table takes a minute, and the database refuses two reservations at the same table and time.",
          ],
          image: { file: "sitio.jpg", alt: "Marea's website, with a palapa facing the sea.", caption: "The website, in Spanish and English." },
        },
        {
          heading: "Ordering from the table",
          body: [
            "Guests scan their table's QR code, browse the menu with photos, order and pay by card or at the counter. They follow the order live without an account.",
          ],
          image: { file: "menu-qr.jpg", alt: "The menu on a phone, with photos of aguachile and shrimp cocktail.", caption: "The QR menu on the guest's phone.", phone: true },
        },
        {
          heading: "A live board and kitchen",
          body: [
            "Every order reaches the floor board and the kitchen screen in under a second, with no reload. The kitchen reads each order from across the room and moves it with one tap; a thermal printer prints the ticket.",
          ],
          image: { file: "tablero.jpg", alt: "Order board with Pending, Preparing, Ready and Delivered columns.", caption: "The manager's order board." },
        },
        {
          heading: "The kitchen screen",
          body: [
            "No prices, no menus: only what to cook, in large type, with how long each order has waited and allergy notes highlighted.",
          ],
          image: { file: "cocina.jpg", alt: "Kitchen screen with three orders in columns.", caption: "The kitchen screen, made to be read from a distance." },
        },
        {
          heading: "Cash register and reports",
          body: [
            "Cash shifts with a closing difference, refunds tied to the shift, and sales reports compared with the previous period, exportable to Excel.",
          ],
          image: { file: "reportes.jpg", alt: "Last 7 days sales report with a daily chart and best-selling dishes.", caption: "The week's sales, in pesos." },
        },
      ],
      engineeringTitle: "What's underneath",
      engineering: [
        "Each restaurant isolated by the database itself (row level security): a query that forgets its filter sees nothing instead of everything.",
        "Card payments through Stripe Connect into each business's own account; only the signed webhook marks a payment as paid, so it never applies twice.",
        "Realtime over Postgres LISTEN/NOTIFY and server-sent events: five idle screens went from 605 queries a minute to 2.",
        "A test walks every server action and fails if one forgets its permission check.",
        "Encrypted backups every six hours, and a restore that tests itself monthly in CI.",
      ],
    },
    voltio: {
      kicker: "Case study · Repair shops",
      title: "A management system for repair shops",
      summary:
        "Intake with a folio, live tracking, quotes the customer approves from their phone, payments and warranties. Shown through Voltio, a fictional repair shop in Guadalajara.",
      facts: [
        { label: "For", value: "Phone, laptop and console repair shops" },
        { label: "My role", value: "Design and full-stack development" },
        { label: "Tests", value: "Integration against real Postgres, races included" },
        { label: "Stack", value: "Next.js 16, PostgreSQL, Prisma, Docker" },
      ],
      sections: [
        {
          heading: "The problem",
          body: [
            "Three things go wrong every week in a small repair shop: customers call to ask whether their device is ready, dispute a price nobody wrote down, and nobody recorded the state the device arrived in.",
          ],
        },
        {
          heading: "Intake in a minute",
          body: [
            "Intake starts with the phone number: a returning customer's details and earlier devices fill themselves in. The device's condition is recorded with photos, and a receipt comes out with a folio and a QR code the customer follows.",
          ],
          image: { file: "recepcion.jpg", alt: "Intake form with customer, device and condition fields.", caption: "Receiving a device." },
        },
        {
          heading: "The customer approves from their phone",
          body: [
            "Customers open their private link, see the diagnosis, the photos and the itemized quote, and approve or decline right there. Nothing is repaired or charged without that approval, and it is recorded with the date and time.",
          ],
          image: { file: "seguimiento.jpg", alt: "Tracking page on a phone with the quote and the approve button.", caption: "The tracking page the customer opens.", phone: true },
        },
        {
          heading: "The shop at a glance",
          body: ["The owner sees what is open, what waits on a customer's answer, what is late and what was collected this month."],
          image: { file: "panel.jpg", alt: "Panel overview with open orders, monthly collections and late orders.", caption: "The owner's overview." },
        },
        {
          heading: "Every order, complete",
          body: [
            "Intake, diagnosis, quote, payments, photos and history on one screen, with a button to message the customer on WhatsApp.",
          ],
          image: { file: "orden.jpg", alt: "Order detail awaiting approval, with intake, diagnosis and payments.", caption: "An order waiting for the customer's answer." },
        },
      ],
      engineeringTitle: "What's underneath",
      engineering: [
        "An approval is a yes to one specific price: the answer carries the id of the quote the customer was looking at, and a double tap counts once.",
        "A state machine enforced after a row lock: two people pressing conflicting buttons get one move and one refusal.",
        "A history the database refuses to rewrite, even for the table's owner.",
        "Email notices that are never lost or sent twice (transactional outbox).",
        "A test walks every server action and fails if one doesn't check its caller first.",
      ],
    },
    lindero: {
      kicker: "Case study · Real estate",
      title: "Lindero, a real estate website that answers what buyers ask",
      summary:
        "Search, map, listings, comparison and a home-value estimator for a real estate agency. Shown through Lindero, a fictional agency in Hermosillo; each client gets its own brand, city and inventory.",
      facts: [
        { label: "For", value: "Real estate agencies and independent agents" },
        { label: "My role", value: "Design, development and deployment" },
        { label: "Quality", value: "Lighthouse 100 for accessibility and SEO, no axe errors" },
        { label: "Stack", value: "Next.js 16, React 19, Tailwind CSS 4, Leaflet" },
      ],
      sections: [
        {
          heading: "The problem",
          body: [
            "On a listings portal every house looks the same: photos, price and bedrooms. In Hermosillo what decides a purchase is something else: whether the façade faces west, what the July electricity bill comes to and what the monthly payment is. Buyers ask over WhatsApp again and again, and agents answer from memory.",
          ],
        },
        {
          heading: "Search the way people talk",
          body: [
            "The search is a sentence to complete: “I'm looking for a house for sale in Pitic, up to 5 million”. Each part is a menu and the sentence goes straight to the results.",
          ],
          image: { file: "inicio.jpg", alt: "Lindero's home page with the one-sentence search beside a house with a pool.", caption: "The home page: the search is the first sentence." },
        },
        {
          heading: "Filters that stay put",
          body: [
            "Bedrooms, bathrooms and extras such as a pool or solar panels, as a list or on a map. Every filter lives in the page address, so a search can be shared over WhatsApp as is.",
          ],
          image: { file: "buscador.jpg", alt: "Houses for sale with bedroom, bathroom and extras filters.", caption: "Nine houses for sale, with their filters." },
        },
        {
          heading: "Where the sun hits",
          body: [
            "Each house shows its lot from above and the sun's path in June, March or December. Moving the clock marks the walls in direct sun, computed from the sun's real position in Hermosillo.",
          ],
          image: { file: "sol.jpg", alt: "Top view of the lot with the sun's path and the clock at 5:30 p.m.", caption: "A June afternoon at a north-facing house." },
        },
        {
          heading: "The summer electricity bill",
          body: [
            "The July bill, estimated with the CFE tariff from the size of the house, the sun on its façades, the thermostat, the pool and the solar panels. It compares the same house facing another way, so buyers see in pesos what a north-facing façade is worth.",
          ],
          image: { file: "luz.jpg", alt: "July electricity bill estimate with consumption broken down in kWh.", caption: "The July bill, with and without solar panels." },
        },
        {
          heading: "Built for the phone",
          body: [
            "Most visitors arrive from a WhatsApp link. Photos swipe and open full screen, the card's photo morphs into the listing's when it opens, and the header hides while you read.",
          ],
          image: { file: "ficha-celular.jpg", alt: "A house listing on a phone with the photo gallery, the price and the WhatsApp button.", caption: "A listing on the phone.", phone: true },
        },
        {
          heading: "For sellers",
          body: [
            "“What's your house worth?” gives a range on the spot from neighborhood prices, adjusted for size, age and condition, and ends in a WhatsApp message with the details filled in: a lead from someone who wants to sell.",
          ],
          image: { file: "valuador.jpg", alt: "Estimator with the sentence “I have a 200 m² house in Pitic” and a price range.", caption: "The estimator for sellers." },
        },
        {
          heading: "What the agency sees",
          body: [
            "Every visit booked and every use of the estimator enters the panel as a lead, with a name, a WhatsApp number and the house they want, assigned to the agent with the fewest open leads. Agents move it through stages, leave notes, confirm visits and see which follow-ups are overdue.",
            "What changes in the panel shows on the site: a house put on hold or given a new price carries its notice on the listing and in search.",
          ],
          image: { file: "panel.jpg", alt: "Agents' panel with leads in columns: new, contacted, visit and offer.", caption: "Leads by stage, in the agents' panel." },
        },
      ],
      engineeringTitle: "What is underneath",
      engineering: [
        "The whole inventory is prerendered with Next.js 16 Cache Components: each listing loads as a static page and its share image is generated at build time.",
        "Sun exposure from solar formulas (declination and the equation of time) for Hermosillo's latitude; the same model feeds the electricity bill.",
        "Custom price clustering on the map: it groups labels that overlap on screen, not by distance, so a price is never hidden.",
        "The photo moves from card to listing with React 19 View Transitions, with no motion for anyone who asks their system for less.",
        "Accessibility checked with axe on phone and desktop on every page, the panel included.",
        "In the demo, the panel stores data in each visitor's browser: everyone tries their own copy without breaking anyone else's.",
      ],
    },
    mediodia: {
      kicker: "Case study · Solar energy",
      title: "Mediodía, a website that tells every visitor how much they'll save",
      summary:
        "Savings calculator, a proposal with financing, panel layout on the roof and a follow-up panel for a solar installer. Shown through Mediodía, a fictional installer in Hermosillo; each client gets its own brand, prices and city.",
      facts: [
        { label: "For", value: "Solar panel installers" },
        { label: "My role", value: "Design, development and calculations" },
        { label: "Quality", value: "No axe errors on phone and desktop" },
        { label: "Stack", value: "Next.js 16, React 19, Tailwind CSS 4" },
      ],
      sections: [
        {
          heading: "The problem",
          body: [
            "Solar websites look alike: a photo of a roof, “save up to 95%” and a “get a free quote” button. Visitors want to know what it means for them, and to find out they have to leave their details and wait. Most leave first.",
          ],
        },
        {
          heading: "It starts with the bill",
          body: [
            "The site's first question is the one installers ask everyone: how much did you pay for electricity in July and August? From that number the year's consumption is rebuilt with CFE's rates and the answer comes right away: how many panels, what the bill would be and how many years until they pay off.",
          ],
          image: { file: "respuesta.jpg", alt: "Mediodía's answer: “With 16 panels that bill would be $40”, beside a year of bills, today and with panels.", caption: "An $8,400 bill: 16 panels and a $40 bill." },
        },
        {
          heading: "A proposal you can adjust",
          body: [
            "The number of panels changes with a slider and everything updates: price, savings, years to pay off and the chart of savings against what the panels cost. Below are monthly payments over 12 to 60 months, with what comes out of pocket while the loan is paid.",
            "Since one person rarely decides alone, the calculation is shared over WhatsApp: the link opens the page with the same bill and the same panels.",
          ],
          image: { file: "propuesta.jpg", alt: "A 16-panel proposal: $192,900 installed, paid off in 5 years, and a chart of cumulative savings against the price.", caption: "The proposal, with the 25-year savings chart." },
        },
        {
          heading: "How they'd sit on your roof",
          body: [
            "The flat roof seen from above, with the panels laid out facing south. The gap between rows comes from the December sun's shadow, and the spots the water tank shades in winter are left empty. Size, façade orientation, season and time of day can all be changed.",
          ],
          image: { file: "techo.jpg", alt: "A 10 by 15 meter roof seen from above with rows of panels, the water tank's shadow and controls for size, orientation and time.", caption: "December shadows at 10 in the morning." },
        },
        {
          heading: "Built for phones",
          body: [
            "The bill amount is typed in large digits and the answer appears right below. Further down, a sticky bar carries the proposal and the button to book the site visit, which goes out over WhatsApp with the calculation already written.",
          ],
          image: { file: "celular.jpg", alt: "Mediodía on a phone: the bill question, $8,400 and the answer of 16 panels.", caption: "The calculator on a phone.", phone: true },
        },
        {
          heading: "What the installer sees",
          body: [
            "Every booked visit arrives in the panel with the bill, panels and price the customer saw. The installer moves it through stages: site visit, proposal, contract, installation, CFE paperwork and generating. “Today” shows what's due and the proposals that have gone days without an answer.",
          ],
          image: { file: "panel.jpg", alt: "Installer's panel: visits, proposals to close, sales in the last 30 days and today's tasks.", caption: "The day's summary in the installer's panel." },
        },
        {
          heading: "CFE paperwork, in plain sight",
          body: [
            "After installation comes what frustrates customers most: CFE receiving the application, inspecting and swapping the meter. Each step is marked with its date, and if one goes more than 15 days without progress, the panel says it's time to call. One tap sends the customer an update over WhatsApp.",
          ],
          image: { file: "cfe.jpg", alt: "A customer's detail with the CFE process: application filed, inspection done and two-way meter pending.", caption: "A CFE process, step by step." },
        },
      ],
      engineeringTitle: "Under the hood",
      engineering: [
        "CFE's 1F and DAC rates with their summer and winter tiers, VAT and the minimum charge; consumption is recovered from the bill by inverting the calculation with bisection.",
        "Net metering is simulated month by month with Hermosillo's solar output: spring surplus is banked for summer, the way CFE counts it.",
        "The sun's position (declination and equation of time) sets the gap between rows and the spots the water tank shades in winter.",
        "The share link keeps the bill, rate and panels in the page address; no account or server needed.",
        "Accessibility checked with axe on phone and desktop, panel included; the chart comes with a table for those who can't see it.",
        "In the demo, the panel saves to each visitor's browser: everyone tries their own copy without breaking anyone else's.",
      ],
    },
    quinta: {
      kicker: "Case study · Events",
      title: "Quinta Tamarindo, a website that answers whether your date is free",
      summary:
        "A calendar of free dates, a quote builder for weddings and quinceañeras, a table plan and a panel with calendar, clients and installments for an event venue. Shown through Quinta Tamarindo, a fictional venue in Culiacán; each client gets its own brand, prices and spaces.",
      facts: [
        { label: "For", value: "Event venues, gardens and halls" },
        { label: "My role", value: "Design, development and calculations" },
        { label: "Quality", value: "No axe errors on phone and desktop" },
        { label: "Stack", value: "Next.js 16, React 19, Tailwind CSS 4" },
      ],
      sections: [
        {
          heading: "The problem",
          body: [
            "Anyone looking for a place for their wedding or quinceañera sends five venues the same question: is February 13 free, and how much for 200 guests? The answers come over WhatsApp hours later, the price arrives as a PDF and the date isn't held in the meantime. The venue that answers first wins.",
          ],
        },
        {
          heading: "The date comes first",
          body: [
            "The site opens with a photo of a night at the venue and how many Saturdays are still free in the next three months, with two paths: see dates and prices, or book a tour. Right below is a year-long calendar with the free dates lit up, like the bulbs on a string of lights. If the date is taken, the site suggests the nearest free ones instead of just saying no.",
            "For each day it says when the sun sets, the best time for the ceremony and how cool the night will be, and in the hot months it recommends the air-conditioned hall.",
          ],
          image: { file: "fecha.jpg", alt: "February calendar with a booked Saturday selected and, on the left, the nearest free dates: Friday the 5th, Sunday the 7th and Saturday the 13th.", caption: "A booked Saturday and the free dates around it." },
        },
        {
          heading: "The price, right away",
          body: [
            "The quote comes from the day of the week, the space, the guest count, the package and the extras, tax included and with no charges that show up later. Each kind of event comes with its suggested extras, and the receipt shows the cost per guest, the deposit that holds the date and the deadline to pay it off.",
          ],
          image: { file: "cotizacion.jpg", alt: "Quote builder with 200 guests, the garden and the all-inclusive package; on the right the receipt: $243,000 with tax, $1,215 per guest and $72,900 to book.", caption: "A 200-guest wedding in the garden, all inclusive." },
        },
        {
          heading: "How your guests fit",
          body: [
            "The garden or hall floor plan, with tables of 10 filling up from the dance floor outward. In the garden they sit under the tamarind trees, with lights strung from tree to tree. The site says how many tables it takes and whether there's room to spare, which is what anyone with 250 guests and a hall for 210 wants to know.",
          ],
          image: { file: "plano.jpg", alt: "Top view of the garden: the dance floor in the middle, the stage, the bar, four tamarind trees and 20 round tables around them.", caption: "200 guests: 20 tables, with room for 15 more." },
        },
        {
          heading: "Made for the phone",
          body: [
            "Checked at 320, 360, 390 and 430 px wide, with nothing spilling off the screen. The calendar is easy to tap with a thumb, and further down a bar keeps the date, the total and the button to book a tour. The tour is requested over WhatsApp with the quote already written, and the date is held for three days with nothing to pay. Anyone not ready to book yet gets their quote over WhatsApp, knows they'll hear back within 15 minutes, and shows up in the panel as a lead who got a quote.",
          ],
          image: { file: "celular.jpg", alt: "Quinta Tamarindo on a phone: the cover photo, the Saturdays still free and the buttons to see dates and book a tour.", caption: "The cover on a phone.", phone: true },
        },
        {
          heading: "What the owner sees",
          body: [
            "Every tour booked on the site reaches the panel with the client's quote. Under “Today” the owner sees what was collected this month, what's still owed, what to do today and tomorrow (holds about to expire and overdue balances first) and which Saturdays are still free, to promote them on social media.",
          ],
          image: { file: "panel.jpg", alt: "The venue's panel: collected this month, still owed, prospects and Saturdays sold, with today's and tomorrow's tasks.", caption: "The day's summary in the venue's panel." },
        },
        {
          heading: "Deposits and installments",
          body: [
            "Events are paid in parts. The panel suggests the 30% deposit and then whatever is left; the first payment books the date and the last one marks the event as paid off on its own. Each payment can be sent as a receipt over WhatsApp, and when a balance is overdue the client shows up in red.",
          ],
          image: { file: "pagos.jpg", alt: "A quinceañera's file with an overdue balance: $91,100 paid of $203,600, two payments with a button to send each receipt and a suggested installment of $112,500.", caption: "A quinceañera with an overdue balance." },
        },
      ],
      engineeringTitle: "What's underneath",
      engineering: [
        "Culiacán's sunset is computed for each date with solar declination and the equation of time; the suggested ceremony time comes from it.",
        "The floor plan places tables on a staggered grid that avoids the dance floor, stage, bar and tree trunks, and fills it from the dance floor outward.",
        "A held date expires on its own after three days; meanwhile the public calendar shows it dashed to other visitors.",
        "Everything runs on Culiacán's time zone, so “today” and “tomorrow” don't depend on where the server is.",
        "Accessibility checked with axe on phone and desktop, the panel included; the calendar is a table with each day's status in its button's name.",
        "In the demo, the panel stores data in each visitor's browser: everyone tries their own copy without breaking anyone else's.",
      ],
    },
  },
  aboutSection: {
    eyebrow: "03 · About me",
    paragraphs: [
      "I learn every technology by building with it — real projects, not just tutorials. That way I actually know when it's worth using and what trade-offs it brings.",
      "I pair that hands-on approach with real production experience, on a modern stack focused on business and product. I work remotely, based in LATAM.",
    ],
    cvLabel: "Download CV",
  },
  skillGroups: [
    { label: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
    { label: "Backend", items: ["Node.js", "NestJS", "PHP", "Python"] },
    { label: "Data", items: ["PostgreSQL", "MySQL", "Prisma"] },
    { label: "Infrastructure", items: ["Docker", "AWS", "CI/CD", "Playwright"] },
  ],
  experienceSection: {
    eyebrow: "04 · Work experience",
  },
  experience: [
    {
      period: "Oct 2025 — Present",
      role: "Full-Stack Developer",
      context: "Freelance & Product",
      description:
        "Full-stack development (backend, frontend, and database) for a production web platform, providing support and building new features on a PHP/CodeIgniter + Vue + MySQL stack, with a complementary NestJS service.",
      stack: ["PHP / CodeIgniter", "Vue", "MySQL", "NestJS"],
    },
  ],
  educationSection: {
    eyebrow: "05 · Education",
  },
  education: [
    {
      period: "2025 — Present",
      title: "B.Eng. in Software Development and Management",
      institution: "Universidad Tecnológica de Hermosillo",
    },
    {
      period: "2023 — 2025",
      title: "Associate's Degree in Information Technology",
      institution: "Multiplatform Software Development · Universidad Tecnológica de Hermosillo",
    },
  ],
  contactSection: {
    eyebrow: "06 · Contact",
    heading: "Shall we work together",
    headingMark: "?",
    subtitle: "Tell me about your project — I usually reply within 24 hours.",
    form: {
      nameLabel: "Name",
      namePlaceholder: "Your name",
      emailLabel: "Email",
      emailPlaceholder: "you@email.com",
      messageLabel: "Message",
      messagePlaceholder: "Tell me about your business and what you'd like to achieve…",
      whatsappLabel: "Message me on WhatsApp",
      whatsappNote: "At +52 {phone}. It's the fastest way to reach me.",
      whatsappGreeting: "Hi Filiberto, I saw your portfolio and I'd like to talk about a project.",
      whatsappWithNeed: "Hi Filiberto, I saw your portfolio. I'm writing about: {need}.",
      emailDivider: "Or leave your email and I'll get back to you",
      needLabel: "What do you need?",
      needs: ["A website", "A system", "Fix my website", "Something else"],
      submitLabel: "Send message",
      sendingLabel: "Sending…",
      successMessage: "Thanks! Your message was sent — I'll get back to you soon.",
      errors: {
        validation: "Check the fields: name, email, and message are required.",
        notConfigured: "Email sending isn't configured yet.",
        sendFailed: "Couldn't send the message. Please try again.",
        generic: "Couldn't send the message.",
      },
    },
    githubLabel: "GitHub",
    linkedinLabel: "LinkedIn",
  },
};

export default dictionary;
