// Freelance work: services, prices and terms. Moved here from keepsrunning.com on 30 Dec 2026, when that site became
// only the office agents. The slugs are the old addresses: keepsrunning.com/services/<slug> forwards to /freelance/#<slug>.
// A .js file, not .json, because a production build renames keys inside imported JSON objects.
const freelance = {
  email: "contact@keepsrunning.com",
  call: "https://cal.com/keepsrunning/15min",
  tiers: [
    {
      key: "small",
      label: "Quick jobs · one to three days"
    },
    {
      key: "builds",
      label: "Full builds · one to two weeks"
    },
    {
      key: "after",
      label: "Keeping it running · optional"
    }
  ],
  items: [
    {
      slug: "fix-broken-cron",
      tier: "small",
      name: "Fix a broken automation",
      price: "$300",
      time: "1–2 days",
      desc: "Your scheduled job stopped. I find out why, fix it, and add a check so you hear about the next one from me rather than from a customer.",
      features: [
        "Root cause found, not a workaround",
        "The fix, plus monitoring so the next failure reaches you",
        "One-page runbook: how it runs, how to restart it"
      ],
      limits: [
        "One automation that used to work, and one root cause.",
        "Not included: rebuilding it from scratch, adding features, or moving it to different infrastructure.",
        "A separate quote if it needs rewriting rather than repairing, or if more than one system is broken."
      ],
      video: {
        label: "The report, then the alert",
        mp4: "/freelance/fix-demo.mp4",
        poster: "/freelance/fix-demo-poster.jpg",
        caption: "Both messages are what the repaired job actually sent in a test run: the Monday report, then the alert when its sales file went missing. The business is made up."
      }
    },
    {
      slug: "server-rescue",
      tier: "small",
      name: "Server Rescue",
      price: "$600",
      time: "2 days",
      desc: "Your app moves off expensive hosting onto a server you own for about $10 a month — set up properly, secured, and backed up every night.",
      features: [
        "Full migration and setup",
        "nginx, SSL, systemd, git deploys",
        "Nightly backups and a runbook"
      ],
      limits: [
        "One application, moving to one server.",
        "Not included: changes to the application's own code, database schema work, or a load-balanced setup.",
        "A separate quote if there is more than one application, or if the app does not currently run anywhere."
      ]
    },
    {
      slug: "spreadsheet-killer",
      tier: "small",
      name: "Spreadsheet Killer",
      price: "$750",
      time: "3 days",
      desc: "The spreadsheet somebody rebuilds every month becomes one button, with a short video showing anyone in the office how to run it.",
      features: [
        "One-click automation of a recurring chore",
        "Walkthrough video so anyone can run it",
        "Runs on your schedule"
      ],
      limits: [
        "One recurring spreadsheet process, up to three input files or sources, two rounds of revisions.",
        "Not included: live integrations into third-party systems beyond file or email input.",
        "A separate quote for more than three sources, or for pulling from an API rather than a file."
      ]
    },
    {
      slug: "small-business-website",
      tier: "small",
      name: "Launch website",
      price: "$650",
      time: "Live in 7 days",
      desc: "A one-page website in your name, live seven days after you send me the text and images. One payment, no subscription.",
      features: [
        "One page, written and built to your brief",
        "Live seven days after I have your text and images",
        "One payment of $650 — no subscription, nothing to cancel",
        "Domain, hosting and code all in your name, paid direct to those providers",
        "Need up to five pages instead? That is $1,200, live in the same week"
      ],
      limits: [
        "One page at $650, or up to five at $1,200. Your text and images, two rounds of revisions.",
        "Not included: logo design, writing your copy from scratch, online payments, or a booking system.",
        "A separate quote for e-commerce, bookings, or more than five pages."
      ],
      priceNote: "Five pages instead of one: $1,200"
    },
    {
      slug: "report-robot",
      tier: "builds",
      name: "Report Robot",
      price: "$1,200",
      time: "1 week",
      desc: "The report someone assembles by hand arrives in the right inboxes on schedule — and tells me if it ever fails to.",
      features: [
        "Scheduled, automated reports",
        "PDF or dashboard delivery",
        "Failure alerting built in"
      ],
      limits: [
        "One report, up to three data sources, one delivery destination, two rounds of revisions on the layout.",
        "Not included: building a data warehouse, or cleaning up historic data before it can be reported on.",
        "A separate quote for more than three sources, more than one report, or a full BI dashboard build."
      ]
    },
    {
      slug: "doc-and-inbox-agent",
      tier: "builds",
      name: "Doc & Inbox Agent",
      price: "$2,200",
      time: "1–2 weeks",
      desc: "Invoices, forms and emails become rows in your system. Anything the software is not sure about goes to a person instead of being guessed.",
      features: [
        "Structured data extraction from PDFs, emails and forms",
        "Confidence score on every field",
        "Uncertain items routed to a human, never guessed",
        "Local-model build available for data that cannot leave your building"
      ],
      limits: [
        "Up to three document types, one inbox or folder to watch, one destination system, and up to about a thousand documents a month.",
        "Not included: handwriting, scans too poor to read reliably, or non-Latin scripts unless agreed up front.",
        "A separate quote for more document types, more than one destination, or higher volume."
      ],
      priceNote: "Entirely on your own hardware: $3,200",
      video: {
        label: "It caught a $100 overcharge",
        mp4: "/freelance/invoice-demo.mp4",
        poster: "/freelance/invoice-demo-poster.jpg",
        caption: "A real run of the live system on a sample supplier invoice. Every field and the flag are what it returned in 4.4 seconds; the video is cut to ten."
      }
    },
    {
      slug: "lead-engine",
      tier: "builds",
      name: "Lead Engine",
      price: "$1,800",
      time: "2 weeks",
      desc: "Leads from several places, scored against your best customers, duplicates removed, written into your CRM, with a summary each morning.",
      features: [
        "Ingestion from multiple sources",
        "Scoring against your ideal customer, deduplicated",
        "Written to your CRM, with a daily digest"
      ],
      limits: [
        "Up to four lead sources, one CRM to write into, one scoring model, two rounds of revisions on the scoring.",
        "Not included: building or migrating the CRM itself, cleaning your existing records, or sending outbound email.",
        "A separate quote for more sources, more than one CRM, or anything that contacts the lead."
      ]
    },
    {
      slug: "content-pipeline",
      tier: "builds",
      name: "Content Pipeline",
      price: "$3,200",
      time: "2 weeks",
      desc: "One subject becomes a finished, published video in your voice, on the days you choose, without ever repeating itself.",
      features: [
        "Topic to published video, end to end",
        "Config-overlay channel system — no per-channel branching",
        "Topic and visual deduplication",
        "Scheduled publishing with stagger, agency white-label available"
      ],
      limits: [
        "One channel, end to end, in English. Further channels are $1,200 each, because each one is a config file rather than a rebuild.",
        "Not included: deciding your content strategy, running the channel day to day, paid promotion, or clearing rights on source material.",
        "A separate quote for another language, or for formats other than video."
      ],
      priceNote: "Each further channel, white-label: $1,200",
      video: {
        label: "One night's work, start to finish",
        mp4: "/freelance/pipeline-demo.mp4",
        poster: "/freelance/pipeline-demo-poster.jpg",
        caption: "A real overnight run on 22 September 2026: the frames, thumbnail, title and publish time are that video's own. The clock is sped up."
      },
      proof: "I run this one myself: 730+ videos published on four channels since May 2026, with 97% of runs succeeding."
    },
    {
      slug: "site-assistant",
      tier: "builds",
      name: "Site Assistant",
      price: "$3,500",
      time: "2 weeks",
      desc: "Visitors ask a question and get an answer from your own pages, with a link to the one it came from. If your site does not cover it, it says so.",
      features: [
        "Chat over your own site or documents",
        "Every answer cites the page it came from",
        "A refusal guard: says “not covered” instead of inventing",
        "Local-model build available"
      ],
      limits: [
        "One site or document set, up to about five hundred pages, one language.",
        "Not included: writing the content it answers from, and any action beyond answering — it will not take a booking or a payment.",
        "A separate quote for more pages, more than one language, or an assistant that does things rather than answers things."
      ],
      priceNote: "Entirely on your own hardware: $4,500",
      video: {
        label: "It answers, and it knows when not to",
        mp4: "/freelance/assistant-demo.mp4",
        poster: "/freelance/assistant-demo-poster.jpg",
        caption: "Real answers from the live assistant after it read a demo business's website: the price it quoted and the question it declined are what it returned."
      }
    },
    {
      slug: "ai-search-visibility",
      tier: "builds",
      name: "AI Search Visibility",
      price: "$350",
      time: "One report",
      desc: "Find out whether ChatGPT, Perplexity and Google's AI name you or a competitor when someone asks what to buy.",
      features: [
        "Twelve real buying-intent questions across the major AI answers",
        "How often you appear, and which competitors appear instead",
        "The exact sentences the models produced",
        "White-label for agencies, with your logo on it"
      ],
      limits: [
        "One brand, twelve buying-intent questions, across the major AI answer engines, delivered as one report.",
        "Not included: doing the optimisation work the report recommends.",
        "A separate quote for more brands or more questions, or for running it again later."
      ]
    },
    {
      slug: "watch",
      tier: "after",
      name: "Watch",
      price: "$250/mo",
      time: "Per month",
      desc: "I keep watching it after handover: alerts when something breaks, a named response window, up to two hours of fixes a month, and a note on what it processed.",
      features: [
        "Monitoring and alerting kept current",
        "Up to 2 hours of fixes a month",
        "Next business day response, Mon–Fri 9–5 MT",
        "A monthly report of what it processed",
        "Three-month minimum, then cancel any month"
      ],
      limits: [
        "Systems I built. Three-month minimum, then cancel any month.",
        "Up to two hours of fix work a month, not carried over. Beyond that I tell you before I start and quote it.",
        "Next business day response, Mon–Fri, 9–5 Mountain. Not a 24/7 on-call rota — if you need one, say so and we price it.",
        "A fix is restoring behaviour the system had at handover. New features, scope changes, and work caused by something you changed upstream are quoted separately.",
        "A system somebody else built can go on Watch, but I read it first and quote that separately."
      ],
      priceNote: "Up to 2 hours of fixes · next business day"
    }
  ],
  hourly: {
    title: "Rather pay by the hour?",
    text: "$65 an hour, billed weekly, with an estimate before I start and a check-in before it runs past it. Good for small fixes, changes to something you already have, or work that is hard to scope. Anything I can scope properly, I will also quote as a fixed price so you can compare."
  },
  guarantee: {
    title: "If I cannot deliver it, you get the deposit back",
    text: "Half up front, half on handover. If I get into it and cannot build what we agreed, I tell you as soon as I know and refund the deposit in full — I would rather return the money than hand over something that does not work. If you stop the project yourself, the deposit covers the work already done and you keep everything finished to that point, including the code.",
    link: {
      label: "The full terms",
      to: "/terms"
    }
  },
  how: [
    {
      title: "Tell me what's eating your time",
      body: "A few lines by email, or a 15-minute call. I reply the same day."
    },
    {
      title: "You get one fixed price",
      body: "What I'll build, when it's done, and what it costs. If it takes me longer, you don't pay more."
    },
    {
      title: "It's up and running",
      body: "Set up in your name, with an alert if anything breaks and plain instructions. Fixes are free for 30 days."
    }
  ],
  agencies: {
    title: "For agencies: overflow work under your brand.",
    body: "You are being asked for AI content, assistants and automation you cannot staff. I build it under your name, never speak to your client, and finish on time. You resell at your rate. Net-15.",
    terms: [
      {
        k: "Your client never meets me",
        v: "I work under your brand. No logo on the deliverable, no name in the repo, no contact with the end client unless you put me in the room."
      },
      {
        k: "Fixed bid, or an hourly cap",
        v: "Most of it prices as a fixed bid off a brief. Where it genuinely cannot, it is $65 an hour and I check in before hour twenty rather than after."
      },
      {
        k: "Net-15",
        v: "Invoiced on delivery, payable in fifteen days. No retainer, no minimum, no monthly commitment to cancel."
      },
      {
        k: "You resell at your rate",
        v: "What you charge is your business. Each build after the first is usually a config change rather than a rebuild, which is where your margin comes from."
      }
    ]
  },
  faq: [
    {
      q: "What if it breaks after you hand it over?",
      a: "Thirty days of fixes are included at no charge. After that you can either fix it yourself — the runbook and the source are yours — or put it on Watch at $250 a month and I keep it alive. Plenty of people take neither, and their systems keep running."
    },
    {
      q: "Why not just use Zapier, Make or n8n?",
      a: "For something small and stable, use them — genuinely. They fall down when the volume grows, when the cost per run adds up, when you need a step they do not have, or when a vendor changes a screen and the whole flow quietly stops. What I build is real code you own, with logging and alerts, so a failure reaches a person."
    },
    {
      q: "What does it cost to run once it is built?",
      a: "Usually a small server, around $6 to $15 a month, paid by you directly to the provider. If the build calls a paid model or API, that cost is yours too and I will estimate it before we start. None of that money comes to me."
    },
    {
      q: "How does payment work?",
      a: "For a build: a fixed price, half up front and half when it is live. If it takes longer than I estimated, that is my problem, not your invoice. For smaller or open-ended work you can pay by the hour instead — $65 an hour, billed weekly, with an estimate up front and a check-in before it runs past it. Monthly cover is optional; most people do not need it."
    },
    {
      q: "How quickly do you reply?",
      a: "The same day, usually within a few hours. If a job is not a good fit for me I will say so in that first reply rather than waste your week."
    }
  ]
};

export default freelance;
