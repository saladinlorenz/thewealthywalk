module.exports = {
  experience: require('./experience').en,
  htmlLang: "en",
  switchLabel: "Français",
  switchTo: "fr",
  meta: {
    home: {
      title: "Image, text and audio data labeling",
      description:
        "Agency data labeling for image, text and audio datasets, with a scoped pilot, quality checks and agreed delivery formats."
    },
    about: {
      title: "About",
      description:
        "Meet The Wealthy Walk and see how we approach automation, content, web development and data projects."
    },
    services: {
      title: "Services",
      description:
        "Explore our services in high-volume short-form video, AI automation, web development and data processing."
    },
    contact: {
      title: "Contact",
      description:
        "Tell The Wealthy Walk about your website, content, data or automation project."
    },
    dataAnnotation: {
      title: "AI Data Annotation & Transcription",
      description: "Annotation and transcription skills portfolio. Review a fictional French and Algerian Darija text classification sample, its rules, and CSV and JSONL exports."
    },
    blog: {
      title: "Blog",
      description: "Practical guides on AI automation, short-form video, web performance and data operations — from the studio."
    },
    legal: {
      title: "Legal Notice",
      description: "Legal notice and terms of use for thewealthywalk.com."
    },
    privacy: {
      title: "Privacy Policy",
      description: "How we collect, use and protect your personal data (GDPR)."
    },
    notFound: {
      title: "Page not found",
      description: "The page you are looking for does not exist."
    }
  },
  nav: { home: "Home", about: "About", services: "Services", dataLabeling: "Data Labeling", samples: "Samples", security: "Quality & Security", joinUs: "For annotators", workWithUs: "Work with us", blog: "Blog", contact: "Request a pilot" },
  consent: {
    text: "We use Google Analytics (with your consent) to understand how the site is used. No advertising cookies.",
    accept: "Accept analytics",
    decline: "Decline",
    more: "Privacy policy"
  },
  blog: {
    eyebrow: "Blog",
    title: "Insights on automation, content and the web.",
    sub: "Practical guides on AI, video, web and data — written by the people doing the work.",
    readArticle: "Read article →",
    backToBlog: "← Back to blog",
    minRead: "min read",
    latest: {
      label: "Latest articles",
      title: "From the blog.",
      sub: "Tactics and case notes you can apply this week.",
      cta: "View all articles"
    },
    articles: [
      {
        slug: "how-to-plan-batch-short-videos",
        date: "2026-12-03",
        readTime: "3",
        title: "How to organise short-form video production in batches",
        category: "Short-form video production",
        excerpt: "Plan a publishing calendar for Shorts, TikTok and Reels, prepare source material and review the initial edits before starting full production.",
        body: [
          {
            h: "Start with your publishing schedule",
            p: "Start with the period you need to cover and your intended publishing cadence. Identify which videos need to be original and which ones can be reused across channels. Flag separate edits when one platform needs a different opening, duration or call to action."
          },
          {
            h: "Plan your topics before editing starts",
            p: "For a product brand, group topics into customer questions, demonstrations, usage tips and announcements. If your audience is still learning what the product does, make room for examples that show it in use. Give each video its own row in the brief with its goal, topic and source material."
          },
          {
            h: "Put the source files in one place",
            p: "Gather brand guidelines, tone references and the original media. For a podcast or webinar, add timestamps for promising sections. Confirm usage rights for any footage, music or images you supply."
          },
          {
            h: "Review a few representative clips first",
            p: "Approve one example per format before editing the rest. Review each on a phone to see if its point is clear at the start, captions stay readable and important elements sit clear of platform controls."
          },
          {
            h: "Document deliverables and variants",
            p: "Specify the number of original edits, any separate cuts, file formats and who will approve the work. Use consistent file names such as product-format-topic-v01 so reviewers can identify the right version without opening every clip."
          },
          {
            h: "Use the first results to refine the next batch",
            p: "After the first releases, compare videos with the same goal. Look at watch-through, clicks or enquiries as appropriate. Test one change at a time, such as a different opening, so you can make sense of the results."
          }
        ]
      },
      {
        slug: "ai-automation-save-10-hours",
        title: "AI automation: how to save 10+ hours every week",
        date: "2026-11-12",
        category: "AI & Automation",
        readTime: "6",
        excerpt: "A practical framework for finding, scoping and shipping automations that actually remove work — not create more of it.",
        body: [
          { h: "", p: "Most teams adopt AI the wrong way: they buy a tool, use it for two weeks, and go back to old habits. The teams that win treat automation like any other system — they start from the work, not from the tool." },
          { h: "1. Start with the repetitive, not the impressive", p: "List every task your team repeats weekly. Time each one. The best first automation is rarely a fancy agent — it is the boring 40-minute export-and-copy ritual done five times a week. High frequency times low complexity equals fast payback." },
          { h: "2. Scope before you build", p: "Write one sentence: \"When X happens, do Y, and notify Z.\" If you cannot write that sentence, the process is not understood well enough to automate. Fix the process first; automation will only copy its flaws." },
          { h: "3. Keep a human checkpoint", p: "Ship automation with a review step for anything customer-facing. A human approving 100% of outputs for one week, then 10%, then spot checks, catches edge cases before your clients do." },
          { h: "4. Measure the hours, not the hype", p: "Track two numbers: hours saved per week and errors caught per week. If hours saved do not grow after a month, the automation is noise. Kill it and move to the next task on the list." },
          { h: "Where to start this week", p: "Pick one recurring task, write the \"When X, do Y, notify Z\" sentence, and ship a manual-first version with a human checkpoint. Ten hours a week is not a magic number — it is what happens when five boring tasks stop being manual." }
        ]
      },
      {
        slug: "short-form-video-strategy",
        title: "Short-form video: the strategy that converts",
        date: "2026-11-26",
        category: "Creative Production",
        readTime: "5",
        excerpt: "Hooks, pacing and repurposing — how to build a short-form engine that drives signups instead of vanity views.",
        body: [
          { h: "", p: "Views are a vanity metric. The question is not \"did it go viral\" but \"did the right person watch until the end and take the next step.\" Short-form that converts is engineered, not lucky." },
          { h: "The first two seconds decide everything", p: "Open with the outcome, the problem, or a visual contradiction. Never open with your logo or a greeting. If the viewer cannot tell what is in it for them in two seconds, the scroll continues — and no editing style will save it." },
          { h: "Write scripts around one promise", p: "One video, one promise, one call to action. Scripts that try to cover three points deliver zero. Write the hook first, then the payoff, then cut everything in between that does not serve those two lines." },
          { h: "Repurpose, don't reinvent", p: "One strong idea becomes a vertical edit, a captioned quote card and a text post. Repurposing is not lazy — it is how a small team stays present on four platforms without burning out." },
          { h: "Judge by retention, then by action", p: "Watch the retention curve before you read the view count. If people drop at second three, fix the hook. If they watch to the end but do not click, fix the call to action. Iterate one variable at a time." },
          { h: "Build the engine", p: "Three videos a week, one hook rewrite per underperformer, one repurpose per winner. That cadence outperforms a \"viral of the week\" gamble every single month." }
        ]
      },
      {
        slug: "website-that-converts",
        title: "What makes a website convert (and what doesn't)",
        date: "2026-12-01",
        category: "Web",
        readTime: "5",
        excerpt: "Speed, clarity and proof — the three levers that turn a beautiful site into a machine that books meetings.",
        body: [
          { h: "", p: "A beautiful website that does not convert is an expensive business card. Conversion comes from three levers: speed, clarity and proof — in that order of impact." },
          { h: "Speed is the first impression", p: "If the page takes more than three seconds to show content, you have already lost the visitor who clicked from an ad. Compress images, self-host fonts, kill unused scripts. Every 100ms is real money on a paid-traffic site." },
          { h: "Clarity beats cleverness", p: "The visitor should know within five seconds: what you do, who it is for, and what to do next. Clever headlines that require a second read are costing you conversions. Say the plain thing first; be clever in the details." },
          { h: "Proof carries the decision", p: "Numbers, screenshots, testimonials, real names. Visitors trust other visitors. Place proof next to the decision points — near the form, near the pricing, near the call to action — not on a lonely testimonial page." },
          { h: "One page, one job", p: "Every page should have a single primary action. When a page offers five equal choices, most visitors choose none. Remove, then remove again." },
          { h: "The audit checklist", p: "Open your site on a phone, on a normal connection, and count the seconds until you understand the offer. If it is not under five, fix the headline. If the page is slow, fix the weight. Everything else is decoration." }
        ]
      },
      // Week 1 articles
      {
        slug: "darija-french-transcription-sample",
        title: "Transcription conventions for Algerian Darija and French",
        date: "2026-12-10",
        readTime: "5",
        category: "Data Annotation",
        excerpt: "Fictional examples of conventions for preserving source wording, language switches and uncertain passages.",
        body: [
          {
            "h": "Keep transcription and normalisation separate",
            "p": "If the brief asks for verbatim text, preserve the wording and language used. A translation or normalised version can go into a separate field when requested."
          },
          {
            "h": "Identify language switches",
            "p": "Preserve the wording in a mixed-language utterance. Agree on whether switches should be marked per segment or kept in one field for the full utterance."
          },
          {
            "h": "Flag uncertain passages",
            "p": "Use the project marker for inaudible speech or an uncertain speaker. Check timestamps, IDs and marker consistency before delivery."
          }
        ]
      },
      // Week 2 articles
      {
        slug: "spreadsheet-30-shorts",
        published: false,
        title: "How to turn a spreadsheet into 30 Shorts",
        date: "2026-12-17",
        readTime: "7",
        category: "Video Production",
        excerpt: "Enrich your existing guide with a fictitious XLSX model and the process to convert rows into vertical videos.",
        body: [
          { h: "Source file structure", p: "An XLSX file with columns for quote, style, platform, and target duration." },
          { h: "Conversion process", p: "Each row becomes a vertical video (9:16) with matching captions, music, and logo." },
          { h: "Fictitious XLSX model", p: "Download the sample spreadsheet to follow the process." }
        ]
      },
      {
        slug: "scope-paid-transcription-pilot",
        published: false,
        title: "How to scope a paid transcription pilot",
        date: "2026-12-17",
        readTime: "6",
        category: "Data Annotation",
        excerpt: "Acceptance criteria, sample requirements and key questions to clarify before starting a transcription pilot.",
        body: [
          { h: "Acceptance criteria", p: "Agreed transcription rules, segment format and quality checks before expanding to a larger batch." },
          { h: "Sample requirements", p: "A representative audio sample with clear Darija–French code-switching cases." },
          { h: "Key questions", p: "Clarify volume, deadline, format and deliverables before committing to the full pilot." }
        ]
      },
      // Week 3 articles
      {
        slug: "bulk-video-brief",
        published: false,
        title: "What to include in a bulk video brief",
        date: "2026-12-24",
        readTime: "5",
        category: "Video Production",
        excerpt: "Checklist for content managers responsible for bulk video production.",
        body: [
          { h: "Client source material", p: "Excel/CSV file, logo or brand guide, style examples, platform, volume and deadline." },
          { h: "Deliverables specification", p: "MP4 vertical 9:16, readable text on phone, numbered files matching spreadsheet lines." },
          { h: "Review and revision process", p: "Brief → representative lot validation → batch production → control and delivery." }
        ]
      },
      {
        slug: "darija-french-code-switching",
        published: false,
        title: "How to handle Darija–French code-switching in transcripts",
        date: "2026-12-24",
        readTime: "6",
        category: "Data Annotation",
        excerpt: "Three annotated cases and their rules for handling code-switching between Darija and French in AI datasets.",
        body: [
          { h: "Case 1: French segment", p: "Full French sentence with consistent marking." },
          { h: "Case 2: Darija segment", p: "Full Darija sentence with phonetic transcription if needed." },
          { h: "Case 3: Code-switching passage", p: "A passage where language switches from French to Darija; the rule followed prevents guessing." }
        ]
      },
      // Week 4 articles
      {
        slug: "agencies-review-first-five",
        published: false,
        title: "How agencies review the first five videos in a batch",
        date: "2027-01-07",
        readTime: "5",
        category: "Video Production",
        excerpt: "A reusable approval grid for the first five videos in a batch production workflow.",
        body: [
          { h: "Approval grid structure", p: "Columns for visual quality, caption legibility, audio clarity and platform compliance." },
          { h: "Feedback workflow", p: "Notes are collected per video, validated against the reference sample, and used to guide the remaining batch." },
          { h: "Reuse across projects", p: "The same grid can be adapted for different clients by adjusting the criteria thresholds." }
        ]
      },
      {
        slug: "transcription-qa-checklist",
        published: false,
        title: "Transcription QA checklist for AI datasets",
        date: "2027-01-07",
        readTime: "5",
        category: "Data Annotation",
        excerpt: "Checklist for quality assurance of AI dataset transcriptions: timestamp accuracy, missing segments, languages and ambiguous cases.",
        body: [
          { h: "Timestamp accuracy", p: "Verify start_ms and end_ms match the audio content for each segment." },
          { h: "Missing segments", p: "Check that no intervals are left untranscribed between labeled segments." },
          { h: "Language detection", p: "Confirm each segment is tagged with the correct language (fr, dz, or code-switching)." },
          { h: "Ambiguous cases", p: "Flag any passages where the language switch is unclear and follow the agreed rule." }
        ]
      }
    ]
  },
  studio: {
      menu: "Menu",
      breadcrumb: "Breadcrumb",
      skip: "Skip to content",
      portfolio: "Work",
      insights: "Insights",
      portfolioIntro: "Explore a studio project and try the tools we have built.",
      internal: "Studio project",
      demos: "Interactive demos",
      labIntro: "Review your website, estimate automation time savings and try a data quality check.",
      viewLab: "Explore the tools",
      briefTitle: "Prepare your project",
      briefIntro: "Choose a service and tell us where you are in the process to add that context to your quote request.",
      stage: "Project stage",
      chooseStage: "Choose a stage",
      stages: [
        "I'm exploring my options",
        "I have a defined project",
        "I want to improve an existing setup"
      ],
      continueText: "Continue to enquiry",
      deliverables: "What we can deliver",
      examples: "Example projects",
      related: "Related tools and resources",
      nextSteps: "After you send your enquiry",
      nextStepsText: "We review your goal, existing materials and deadline. We get back to you to clarify the scope and prepare a proposal.",
      privacyNote: "We use your contact details to respond to your enquiry.",
      pricing: "How we price projects",
      pricingText: "Pricing depends on volume, integrations and deliverables. We outline the scope, timeline and price in a written proposal.",
      offerHeading: "Project options",
      offerInput: "What to prepare",
      offerOutput: "Deliverables",
      offerLabel: "Selected option",
      servicesOther: "Other studio services",
      serviceIntroTitle: "How we scope your project",
      details: {
        automation: [
          "We start by mapping one recurring task: what triggers it, which information it uses and what outcome it produces. The scope lists the tools to connect and where a person still needs to approve a result.",
          "Before rollout, we check representative cases, common errors and access permissions. The handover covers the workflow and what to do if a run fails."
        ],
        web: [
          "We start with what visitors need to do: understand your offer, find relevant work or request a quote. Together, we define pages, content and the actions that need to work on mobile.",
          "Before launch, we check links, layouts and the enquiry journey. The quote also covers any content migration, search settings and maintenance in scope."
        ],
        data: [
          "We define the fields to extract, validation rules and output format using an anonymised sample. Ambiguous cases are flagged for review.",
          "Once the rules are agreed, we process the data in the chosen format. Delivery can include rows to check and an issue report to support review."
        ]
      },
      serviceExamples: [
        [
          "Follow-up for incoming enquiries",
          "Internal assistant connected to your tools",
          "Automated handling of recurring tasks"
        ],
        [
          "A short-form video series for a launch",
          "Ad variants for several platforms",
          "Editing from your existing footage"
        ],
        [
          "A business website with an enquiry form",
          "A redesigned conversion journey",
          "A landing page with a contact form"
        ],
        [
          "Data extraction from documents",
          "Text or image annotation",
          "Dataset quality review"
        ]
      ]
  },
  offers: {
    automation: [
      {
        name: "Automate a recurring task",
        description: "Cover one workflow from its trigger to the result in your existing tool.",
        input: "A task example, how often it runs and the tools involved.",
        output: "A documented workflow, test runs and recovery instructions."
      },
      {
        name: "Internal assistant",
        description: "Help your team retrieve information or draft a response.",
        input: "Sample questions and the documents your team can access.",
        output: "A prototype, a set of test cases and handover instructions."
      }
    ],
    video: [
      {
        name: "Short-form video series",
        description: "A series of videos for a campaign or recurring editorial format.",
        input: "Your offer, audience, existing media and tone references.",
        output: "Scripts, captioned edits and ready-to-publish files in the agreed formats."
      },
      {
        name: "Ad variants",
        description: "Versions of one message for testing different hooks or formats.",
        input: "Your campaign message, available footage and target platforms.",
        output: "Variants organised by angle and format so you can compare them."
      }
    ],
    web: [
      {
        name: "Business website and enquiry form",
        description: "Present your services and guide visitors to a quote request.",
        input: "Your offers, existing material and the address that receives enquiries.",
        output: "A responsive site, a tested form and the agreed search settings."
      },
      {
        name: "Existing website redesign",
        description: "Improve a page or journey on a live site.",
        input: "The site URL and a problem to address, such as a form visitors rarely use.",
        output: "A revised journey, mobile checks and a summary of completed changes."
      }
    ],
    data: [
      {
        name: "Dataset quality review",
        description: "Find incomplete rows, duplicates and inconsistent formats.",
        input: "Anonymised sample, required fields and an example of the expected format.",
        output: "A processed dataset, an issue report and the rules applied."
      },
      {
        name: "Document extraction",
        description: "Turn documents or notes into structured data.",
        input: "Anonymised samples and a list of the fields to extract.",
        output: "A structured table with uncertain values marked for review."
      }
    ]
  },
  videoSample: {
    label: "Studio demo",
    name: "Vertical product video",
    caption: "Fictional example · 14 s · silent",
    fallback: "Open the video",
    intro: "How do you show the value of an enquiry tracker in a few seconds? This studio demo uses an opening hook, an animated interface and a mobile-friendly closing frame.",
    transcriptLabel: "Read the video transcript",
    transcript: "Enquiries end up everywhere. Three enquiries arrive by email, form and message. A board groups them into To review, In progress and Done. One card moves across the board to illustrate the next step.",
    watch: "Watch a video demo",
    workText: "See a fictional product video and explore the enquiry journey we built for our own site.",
    workLink: "Explore our work",
    finalTitle: "What videos do you want to make?",
    finalText: "Share your platforms, publishing cadence and a sample of your source material. We'll discuss the production scope and how to schedule deliveries."
  },
  gigShowcase: {
    title: "One spreadsheet. Videos ready to post.",
    intro: "Showreel of our video creation service: send a file, receive finished vertical videos for YouTube Shorts, Reels and TikTok — style, music, logo and watermark included.",
    proof: "Rated 5.0 out of 5 · 16 client reviews · USA, Germany, France",
    cta: "Describe my project",
    samplesCta: "Request samples",
    fiverr: "Also available on Fiverr",
    fiverrNote: "reviews and orders for the video creation service",
    fallback: "Open the video",
    aria: "Video creation service showreel · 1 min 4 · silent · English on-screen text",
    transcriptLabel: "Read the video transcript",
    transcript: "Silent video with English on-screen text. \"One spreadsheet. One row = one finished video.\" An Excel sheet fills in: every row becomes a finished vertical video shown on a phone, ready to publish. \"You choose the look.\" Eight visual styles are offered — Rose, Cinematic, Modern, Parchment, Twilight, Editorial, Notebook — plus a custom style on request, with your choice of music, footage and logo. \"Made for TikTok, Reels & Shorts.\" Vertical 9:16 format ready to post, large readable text, logo or watermark on request. \"Viral, unique content for your social media.\" Seven days of ready-to-post videos, then \"You just hit post.\" The final sequence shows a 5.0 rating from 16 client reviews in Germany, the USA and France, before inviting viewers to send their spreadsheet to the seller on Fiverr."
  },
  videoBrief: {
    request: "What you need",
    quote: "Discuss a project",
    samples: "Receive available examples",
    format: "Video format",
    cadence: "Production cadence",
    choose: "Still deciding",
    cadences: {
      once: "One-off campaign",
      recurring: "Recurring production"
    }
  },
  videoMarketing: {
    meta: {
      title: "High-volume short-form video production",
      description: "Batch production for TikTok, YouTube Shorts and Instagram Reels. Scripts, vertical edits, captions and staged delivery scoped to your project."
    },
    intro: "We produce short-form videos at volume for TikTok, YouTube Shorts and Instagram Reels. Whether you are filling a content calendar, creating campaign variants or repurposing a library of footage, we scope the formats and deliver in batches.",
    homeIntro: "Outsource recurring production of your vertical videos. Together, we define the series, which source material to use and how frequently to deliver.",
    homeAction: "Explore video production",
    quote: "Discuss your video project",
    deliverablesTitle: "What production can include",
    deliverablesIntro: "Your quote sets out what the studio will handle, the level of editing and the deliverables for each channel.",
    deliverables: [
      {
        title: "Topics, scripts and hooks",
        text: "We organise topics into series based on your brief. Each video focuses on one question, demonstration or message. The script sets out the opening, development and next action."
      },
      {
        title: "Vertical editing and captions",
        text: "We select the strongest material, shape the pacing and prepare on-screen text. Framing and captions are checked at mobile size with room for platform controls."
      },
      {
        title: "Exports and version tracking",
        text: "Files are organised by series, campaign or channel. Delivery can include a shared master and variations, with names that make the right version easy to find."
      }
    ],
    useTitle: "Content that works in batches",
    uses: [
      {
        title: "Product videos",
        text: "Show a feature, walkthrough or practical use case in one vertical clip.",
        id: "product"
      },
      {
        title: "Podcast clips",
        text: "Select moments that work on their own and prepare them with vertical reframing and captions.",
        id: "podcast"
      },
      {
        title: "Faceless videos",
        text: "Combine screen recordings, motion text and relevant visuals, with voice-over if agreed in your quote.",
        id: "faceless"
      },
      {
        title: "Animated quote videos",
        text: "Animate a line from an interview, an approved testimonial or text you supply.",
        id: "quotes"
      },
      {
        title: "Motivational videos",
        text: "Build a short sequence around one idea, story or message.",
        id: "motivation"
      },
      {
        title: "Educational videos",
        text: "Explain a step, concept or action through a short visual example.",
        id: "education"
      }
    ],
    processTitle: "How we run a high-volume project",
    processIntro: "Agreeing on a reference early makes it easier to apply the same standards across batches and keep revisions manageable.",
    process: [
      {
        title: "Scope the brief",
        text: "Share your goal, audience, platforms and publishing cadence. We review a sample of your source material, usage rights and the available brand assets."
      },
      {
        title: "Approve an initial batch",
        text: "On a representative set, we agree on tone, framing, captions and where feedback should go. That approved reference guides the remaining edits."
      },
      {
        title: "Produce and deliver in batches",
        text: "We work through the agreed production priorities, gather feedback per delivery and check legibility, audio and exports before handover."
      }
    ],
    faqTitle: "Questions about high-volume video production",
    faq: [
      {
        q: "What determines the price and timeline?",
        a: "Your quote takes into account the volume, source quality, scripting, any voice-over, editing complexity and channel variations. We agree on dates and review rounds before work starts."
      },
      {
        q: "Can I use existing podcasts, webinars or footage?",
        a: "Yes, if you hold the relevant usage rights. Share a representative sample or moments you have already identified so we can assess the formats available."
      },
      {
        q: "Can you adapt videos for TikTok, Shorts and Reels?",
        a: "We agree on the platforms and prepare vertical exports and caption placement accordingly. Separate openings, durations or calls to action belong in the agreed scope."
      },
      {
        q: "Who publishes the videos?",
        a: "Production covers the files listed in your quote. You can publish them from your own accounts. Flag scheduling or publishing needs in the brief if you want to discuss them separately."
      }
    ],
    resources: "Short-form video guides",
    closingTitle: "Let's plan your video series",
    closingText: "Tell us what kind of content you need, your target platforms and publishing cadence. Share a link to a sample if you already have footage.",
    sampleRequest: "Request examples",
    sampleNote: "Tell us which format and style you are looking for. We can point you to available examples relevant to your brief.",
    productionModesTitle: "Production that fits the way you work",
    productionModes: [
      {
        title: "For brands and creators",
        text: "Share your publishing rhythm and source material. We can scope a one-off campaign or recurring production, with the cadence and delivery schedule agreed in your quote."
      },
      {
        title: "For agencies",
        text: "Tell us whether work should follow a client's brand guidelines or be delivered white-label. The quote sets out approvals and handover."
      }
    ]
  },
  siteOrganization: {
    "joinMeta": {
      "title": "Join the Annotator Network",
      "description": "Submit a profile for consideration on future annotation and transcription projects at The Wealthy Walk."
    },
    "fiverrTitle": "Customer reviews on Fiverr",
    "fiverrText": "Short-form video customers leave feedback on Fiverr. See the public reviews on the service listing.",
    "fiverrLink": "Read reviews on Fiverr",
    "portfolioTitle": "Annotation sample",
    "webWork": "In-house website project",
    "sourcesTitle": "What you can provide",
    "sources": [
      "A spreadsheet with topics, scripts or quotes to produce.",
      "Text, video footage or audio clips you have the rights to use.",
      "Brand guidelines, a logo or style references."
    ],
    "pilotTitle": "Start with a small pilot",
    "pilotText": "Share a description of the task and its guidelines. If a pilot makes sense, we agree on the sample, review criteria and output format before starting a larger batch.",
    "afterVideo": "Other services"
  },
  annotatorNetwork: {
    "intro": "Submit your profile to be considered for future annotation or transcription projects.",
    "progress": "Step",
    "stepLabels": ["Identity", "Languages", "Specialties", "Experience", "Availability", "Consent"],
    "next": "Next",
    "back": "Back",
    "submit": "Submit application",
    "addLanguage": "Add a language",
    "removeLanguage": "Remove",
    "requiredHint": "* Required",
    "adultLabel": "18 years or older",
    "yes": "Yes",
    "no": "No",
    "fileTooLarge": "The CV must be 5 MB or smaller.",
    "stepsForm": [
      {
        "title": "Identity",
        "fields": {
          "name": ["Full name", "Your full name"],
          "email": ["Email address", "you@example.com"],
          "whatsapp": ["WhatsApp", "+00 000 000 000"],
          "country": ["Country", "Your country"],
          "city": ["City", "Your city"],
          "timezone": ["Time zone", "Africa/Lagos or UTC+1"]
        }
      },
      { "title": "Languages", "fields": {} },
      { "title": "Specialties", "fields": {} },
      { "title": "Experience", "fields": {} },
      { "title": "Availability", "fields": {} },
      { "title": "Consent", "fields": {} }
    ],
    "language": "Language",
    "dialect": "Dialect",
    "nativeLanguage": "Mother tongue?",
    "readLevel": "Reading level",
    "writtenLevel": "Writing level",
    "spokenLevel": "Speaking level",
    "levelPlaceholder": "Choose A1–C2 or native",
    "levels": ["A1", "A2", "B1", "B2", "C1", "C2", "Native"],
    "specialties": {
      "image": "Image",
      "image_classification": "Classification",
      "image_boxes": "Bounding boxes",
      "image_polygons": "Polygons",
      "image_segmentation": "Segmentation",
      "image_keypoints": "Keypoints",
      "text": "Text",
      "text_classification": "Classification",
      "text_ner": "NER",
      "text_sentiment": "Sentiment",
      "text_ai_evaluation": "AI response evaluation",
      "text_translation": "Translation",
      "audio": "Audio",
      "audio_transcription": "Transcription",
      "audio_timestamps": "Timestamps",
      "audio_speakers": "Speaker labeling"
    },
    "experience": {
      "primarySpecialty": "Primary data modality",
      "primaryOptions": [["image", "Image"], ["text", "Text"], ["audio", "Audio"]],
      "level": "Experience level",
      "levels": [
        ["beginner", "Beginner"],
        ["under2", "Less than 2 years"],
        ["2to5", "2 to 5 years"],
        ["over5", "More than 5 years"]
      ],
      "platforms": "Platforms used",
      "tools": "Tools",
      "toolOptions": ["CVAT", "Label Studio", "Labelbox", "Other"],
      "domains": "Domains or datasets worked on",
      "annotationVolume": "Approximate annotation volume or number of items",
      "annotationVolumePh": "e.g. 5,000 images, 300 hours of audio, or not yet applicable",
      "educationTitle": "Education and professional background",
      "educationLevel": "Highest education level",
      "educationLevels": [["none", "No degree"], ["secondary", "Secondary school"], ["vocational", "Vocational or technical training"], ["bachelor", "Bachelor’s degree"], ["master", "Master’s degree"], ["doctorate", "Doctorate"], ["other", "Other"]],
      "diploma": "Diploma, degree or qualification",
      "diplomaPh": "e.g. Bachelor of Mechanical Engineering",
      "fieldOfStudy": "Field of study or technical speciality",
      "fieldOfStudyPh": "e.g. cardiology, automotive mechanics, civil engineering",
      "institution": "School, university or training centre",
      "graduationYear": "Graduation year (optional)",
      "certifications": "Professional certifications or licences",
      "professionalTitle": "Current professional situation",
      "workerType": "Working status",
      "workerTypes": [["individual", "Individual / private person"], ["freelancer_registered", "Registered freelancer"], ["company", "Company or agency"], ["student", "Student"], ["other", "Other"]],
      "instructionFollowing": "Ability to follow detailed instructions",
      "instructionLevels": [["basic", "I need some guidance"], ["good", "I follow detailed guidelines independently"], ["excellent", "I can apply complex rules and flag ambiguities"]],
      "professionalStatus": "Current status",
      "professionalStatuses": [["student", "Student"], ["employed", "Employed"], ["self_employed", "Self-employed"], ["freelancer", "Freelancer"], ["job_seeking", "Looking for work"], ["other", "Other"]],
      "currentOccupation": "What is your current job or activity?",
      "currentOccupationPh": "e.g. nurse, mechanic, translator, engineer, student",
      "industryExpertise": "Subject-matter expertise and sectors",
      "industryExpertisePh": "e.g. medicine, automotive mechanics, civil engineering, finance, law, agriculture; include sub-specialities and years if relevant",
      "professionalExperience": "Professional experience and sectors",
      "professionalExperiencePh": "Describe your current or previous jobs, sectors, responsibilities and years of practice.",
      "qualityExperience": "Quality, review or checking experience",
      "qualityExperiencePh": "e.g. proofreading, inspection, double-checking, gold tasks, peer review, safety checks",
      "projectExample": "Relevant project or subject-matter example",
      "projectExamplePh": "Describe a project, document type, procedure or technical subject you understand, even if you have never annotated it.",
      "portfolio": "Portfolio link (optional)",
      "cv": "CV (PDF or DOCX, 5 MB maximum)"
    },
    "availability": {
      "hours": "Hours available per week",
      "slots": "Preferred time slots",
      "computer": "Computer available",
      "internet": "Internet connection",
      "headset": "Headset available",
      "rate": "Desired hourly rate in USD",
      "paymentMethod": "Preferred payment method",
      "paymentMethods": [["paypal", "PayPal"], ["payoneer", "Payoneer"], ["tipalti", "Tipalti"], ["bank_transfer", "Bank transfer"], ["other", "Other"], ["not_yet", "Not decided yet"]],
      "paymentNote": "This is only a preference. Do not enter account numbers or banking details here."
    },
    "consentDetails": "Registration is free and no fee is requested from candidates. It does not guarantee a project, mission or income. A project invitation will state the scope, pay and conditions before you accept. We will use this information to review your profile and contact you about relevant projects. Create a password to verify your email and access your candidate account.",
    "sensitiveContentConsent": "I understand that some projects may contain sensitive or regulated content. I will follow the access, confidentiality and handling instructions provided for each project.",
    "password": "Account password",
    "passwordConfirmation": "Confirm password",
    "passwordRules": "Use at least 12 characters with an uppercase letter, a lowercase letter, a number and a special character.",
    "privacyConsent": "I accept the privacy policy and the processing of my application data.",
    "honeypot": "Leave this field empty",
    "stepsTitle": "How profiles are reviewed",
    "steps": [
      "Submit your profile.",
      "We review your stated languages, task interests and availability.",
      "We may offer a short assessment if a suitable project comes up.",
      "We contact selected contributors with the project details."
    ],
    "notice": "This is an expression of interest. It does not guarantee a project, a response time or earnings.",
    "formTitle": "Submit my profile",
    "fields": {
      "name": [
        "Name",
        "Your name"
      ],
      "email": [
        "Email address",
        "you@example.com"
      ],
      "country": [
        "Country",
        "Algeria"
      ],
      "zone": [
        "Time zone",
        "UTC+1 or Africa/Algiers"
      ],
      "languages": [
        "Languages and self-reported levels",
        "E.g. French — fluent"
      ],
      "availability": [
        "General availability",
        "E.g. 10 hours a week"
      ],
      "experience": [
        "Experience (optional)",
        "Briefly describe relevant experience or practice"
      ],
      "portfolio": [
        "Portfolio link (optional)",
        "https://"
      ]
    },
    "tasksTitle": "Tasks you are interested in or have worked on",
    "tasks": {
      "transcription": "Transcription",
      "classification": "Text classification",
      "annotation": "Text annotation",
      "quality": "Quality review"
    },
    "consent": "I agree that The Wealthy Walk may use this information to review my profile and contact me about future projects.",
    "privacy": "We use this information to review profiles and contact applicants.",
    "unavailable": "The form is currently unavailable. Email the studio to ask about next steps.",
    "success": "Your application was received. Check your email to verify your address. We will review your profile if a relevant project comes up.",
    "candidateLoginLink": "Open candidate login",
    "invalid": "Check the required fields, language levels, specialties, CV format and consent.",
    "subject": "Annotator network application"
  },
  candidateAuth: {
    loginTitle: "Candidate login",
    loginIntro: "Access your candidate account after verifying your email address.",
    accountTitle: "Candidate account",
    email: "Email address",
    password: "Password",
    newPassword: "New password",
    passwordConfirmation: "Confirm password",
    passwordRules: "Use at least 12 characters with an uppercase letter, a lowercase letter, a number and a special character.",
    login: "Log in",
    logout: "Log out",
    forgotPassword: "Forgot your password?",
    forgotTitle: "Reset your password",
    forgotIntro: "Enter the email used for your application. If an account exists, we will send a reset link.",
    sendReset: "Send reset link",
    resetSent: "If an account exists for this address, a reset link has been sent. Check your inbox and spam folder.",
    resetTitle: "Choose a new password",
    resetPassword: "Save new password",
    resetDone: "Your password has been changed. You can now log in.",
    backToLogin: "Back to login",
    verified: "Your email address is verified. You can now log in.",
    invalidToken: "This link is invalid or has expired. Request a new one if needed.",
    loginInvalid: "The email/password is incorrect, or the email has not been verified.",
    passwordInvalid: "The password does not meet the rules or the two passwords do not match.",
    unavailable: "This account service is temporarily unavailable. Please try again later.",
    applicationStatus: "Application status",
    score: "Score",
    emailVerified: "Email verified",
    emailNotVerified: "Email not verified",
  },
  annotatorTests: {
    eyebrow: "Demonstration assessment",
    title: "Mini-tests by specialty",
    description: "These five-question tests are demonstrations. Answers are checked on the server and are not included in the page source.",
    specialties: { image: "Image", text: "Text", audio: "Audio" },
    submit: "Check my answers",
    invalid: "Choose a valid specialty.",
    result: "Score: {correct}/{total} ({percent}%).",
    saved: "This result was saved to the candidate record."
  },
  admin: {
    title: "Annotator applications",
    description: "Private administration area",
    loginRequired: "Admin authentication is required.",
    databaseUnavailable: "The database is not connected. Set MONGODB_URI before using this area.",
    filters: "Filters",
    language: "Language",
    specialty: "Specialty",
    level: "Experience",
    country: "Country",
    availability: "Availability",
    status: "Status",
    all: "All",
    apply: "Filter",
    clear: "Clear",
    count: "applications",
    score: "Score",
    partial: "partial score out of 60",
    full: "out of 100",
    details: "View details",
    back: "Back to list",
    identity: "Identity",
    emailVerification: "Email verification",
    verified: "Verified",
    notVerified: "Not verified",
    contact: "Contact",
    languages: "Languages",
    native: "native",
    specialties: "Specialties",
    primarySpecialty: "Primary modality",
    experience: "Experience",
    annotationExperience: "Annotation experience",
    workerType: "Working status",
    instructionFollowing: "Instruction following",
    annotationVolume: "Annotation volume",
    platforms: "Platforms",
    domains: "Domains",
    education: "Education",
    fieldOfStudy: "Field of study",
    institution: "Institution",
    certifications: "Certifications",
    currentWork: "Current work",
    industryExpertise: "Subject-matter expertise",
    professionalExperience: "Professional experience",
    qualityExperience: "Quality experience",
    projectExample: "Relevant project or subject matter",
    portfolio: "Portfolio",
    availabilityDetails: "Availability and equipment",
    hours: "Hours available",
    slots: "Preferred slots",
    internet: "Internet",
    equipment: "Equipment",
    paymentMethod: "Payment method",
    sensitiveContent: "Sensitive content consent",
    consented: "Consented",
    notConsented: "Not consented",
    cv: "CV",
    downloadCv: "Download CV",
    noCv: "No CV",
    notes: "Admin notes",
    addNote: "Add note",
    notePlaceholder: "Internal note",
    update: "Update",
    delete: "Delete candidate permanently",
    deleteConfirm: "Delete this candidate and all related data permanently?",
    export: "Export CSV",
    statusOptions: [["new", "New"], ["tested", "Tested"], ["validated", "Validated"], ["reserve", "Reserve"], ["rejected", "Rejected"]],
    noResults: "No applications match these filters.",
    saved: "Saved.",
    scoreBreakdown: "Score breakdown",
    test: "Test",
    tests: "Tests",
    takeTest: "Open test",
    noTest: "No test yet"
  },
  projectFields: {
    "video": [
      {
        "name": "platforms",
        "label": "Target platforms",
        "placeholder": "TikTok, YouTube Shorts, Instagram Reels"
      },
      {
        "name": "videoVolume",
        "label": "Approximate volume",
        "placeholder": "Estimated count or “to be determined”"
      },
      {
        "name": "materials",
        "label": "Available materials",
        "placeholder": "Spreadsheet, copy, footage, brand guidelines…"
      }
    ],
    "data": [
      {
        "name": "dataType",
        "label": "Data type",
        "placeholder": "Text, audio, transcripts…"
      },
      {
        "name": "dataLanguages",
        "label": "Project languages",
        "placeholder": "French, Algerian Darija…"
      },
      {
        "name": "guidelines",
        "label": "Available guidelines",
        "placeholder": "Taxonomy, conventions or review criteria"
      },
      {
        "name": "dataVolume",
        "label": "Estimated volume",
        "placeholder": "Number of rows or audio duration"
      },
      {
        "name": "outputFormat",
        "label": "Expected delivery format",
        "placeholder": "CSV, JSONL or another agreed format"
      }
    ],
    "web": [
      {
        "name": "siteGoal",
        "label": "Website goal",
        "placeholder": "Present your business, collect enquiries…"
      },
      {
        "name": "sitePages",
        "label": "Pages needed",
        "placeholder": "Home, services, contact…"
      },
      {
        "name": "siteExisting",
        "label": "Existing site (if any)",
        "placeholder": "Website address"
      }
    ]
  },
  annotationPortfolio: {
    "view": "See an annotation example",
    "contact": "Contact me about a project",
    "spotlight": "Annotation and transcription for AI teams",
    "spotlightText": "Review a fictional sample in French and Algerian Darija, see why each label was chosen and download the output.",
    "sampleTitle": "Annotated customer support sample",
    "sampleIntro": "These fictional messages illustrate an intent classification task. The export preserves the source text and each row’s ID.",
    "languagesTitle": "Sample languages",
    "languages": {
      "fr": "French",
      "ar-DZ": "Algerian Darija"
    },
    "rulesTitle": "Task guidelines",
    "rules": [
      {
        "label": "track_order",
        "text": "A request for order status or delivery information."
      },
      {
        "label": "return_request",
        "text": "An explicit request to return an item."
      },
      {
        "label": "account_access",
        "text": "A problem accessing an account."
      },
      {
        "label": "needs_review",
        "text": "Multiple intents or insufficient information. The record is flagged for review."
      }
    ],
    "oneLabel": "Assign one label per row. Use the review label if the message does not support a single choice.",
    "recordsTitle": "Annotation decisions",
    "reasons": {
      "A01": "The message asks for the status of an order.",
      "A02": "“Where is my order?” The message asks for tracking information.",
      "A03": "The message explicitly asks to send an item back.",
      "A04": "“I want to return this item.” The return request is clear.",
      "A05": "“I couldn’t sign in to my account.” The issue is account access.",
      "A06": "The message describes both a return and an account access problem. The rules call for review.",
      "A07": "The message asks for help without identifying the issue."
    },
    "review": "Needs review",
    "downloadTitle": "Download the demonstration dataset",
    "downloadText": "Both files contain the rows on this page, including the language, source text, label and review flag.",
    "csv": "Download CSV",
    "jsonl": "Download JSONL",
    "transcriptionTitle": "Transcription method",
    "transcriptionText": "Before transcribing, I check whether the brief calls for verbatim or cleaned text, timestamps and speaker IDs. Inaudible passages and language switches are marked as specified by the project.",
    "formHint": "Include the task type, languages, available guidelines and expected delivery format."
  },
  dataDemo: {
    title: "Data quality demo",
    intro: "Run checks on a fictional dataset to find missing emails, duplicates and invalid formats.",
    start: "Check the rows",
    reset: "Reset",
    issues: "Show issues only",
    row: "Row",
    name: "Name",
    email: "Email",
    status: "Status",
    pending: "Unchecked",
    valid: "Valid",
    missing: "Missing email",
    duplicate: "Duplicate",
    invalid: "Invalid format",
    result: "{issues} of {total} rows need review.",
    contact: "Request a data quality review"
  },
  dataAnnotation: {
    navLabel: "Data annotation",
    eyebrow: "Data annotation",
    title: "Image, text and audio data labeling",
    intro: "A practical agency service for preparing labeled datasets with a defined scope, documented guidelines and review checkpoints.",
    heroPanelKicker: "A reviewable workflow",
    heroPanelTitle: "From brief to agreed export",
    heroPanelIntro: "The project is checked at three clear points before a larger delivery.",
    heroPanelSteps: ["Brief and taxonomy", "Representative pilot", "Reviewed batch and agreed export"],
    modalitiesTitle: "Three data modalities",
    modalities: [
      { title: "Image", text: "Classification, bounding boxes, polygons, segmentation and keypoints for computer vision workflows." },
      { title: "Text", text: "Classification, NER, sentiment, AI response evaluation and translation according to your taxonomy." },
      { title: "Audio", text: "Transcription, timestamps and speaker labeling, including multilingual or code-switched recordings." }
    ],
    methodTitle: "A scoped, reviewable method",
    methodIntro: "We start with a representative sample, align on the rules and expand only after the first checks are accepted.",
    deliveryTitle: "Delivery formats",
    delivery: ["CSV", "JSONL", "A format agreed in the brief", "Exports from the annotation tool used for the project"],
    privacyTitle: "Confidentiality",
    privacy: "Access, transfer channel, retention period and deletion steps are agreed before any client data is transferred. No client data is used in the public demonstrations on this page.",
    pilotTitle: "Start with a pilot",
    pilotText: "Share the task, a representative sample and the expected output. We define the acceptance criteria and review process before a larger batch.",
    pilotCta: "Start a pilot",
    joinCta: "Join as annotator",
    demosTitle: "Demonstrations",
    demosIntro: "Synthetic examples only. They illustrate the annotation format and are not client work or performance claims.",
    demoLabel: "Demonstration",
    imageDemoTitle: "Image boxes and polygons",
    imageDemoAlt: "Synthetic image labeling example with a bounding box and polygon",
    imageDemoText: "The box and polygon are intentionally simple synthetic examples for explaining geometry exports.",
    audioDemoTitle: "Audio transcription, speakers and timestamps",
    audioDemoSynthetic: "Synthetic timing audio generated by this page; it contains tones, not a human voice or client data.",
    audioTestCta: "Try the audio mini-test",
    modalityPages: {
      image: {
        meta: { title: "Image data annotation | The Wealthy Walk", description: "Image classification, boxes, polygons, segmentation and keypoints with a scoped pilot and reviewed exports." },
        eyebrow: "Image annotation",
        title: "Image annotation for computer vision workflows",
        promise: "Prepare image datasets with agreed classes, geometry rules and review checkpoints before delivery.",
        useCasesTitle: "Use cases",
        useCases: ["Image classification", "Bounding boxes for objects", "Polygons and segmentation", "Keypoints where the brief requires them"],
        tasksTitle: "Tasks we can scope",
        tasks: ["Define or apply a project taxonomy", "Label representative batches", "Flag ambiguous or incomplete images", "Check required fields and identifiers"],
        controlsTitle: "Controls",
        controls: ["Class omissions and overlaps are recorded", "Box and polygon contours are checked against the written rule", "Uncertain cases are separated for review"],
        formatsTitle: "Delivery formats",
        formats: ["COCO", "YOLO", "CSV or JSONL where agreed", "Export from the selected annotation tool"],
        exampleTitle: "Boxes and polygons: a synthetic example",
        exampleText: "The image below is a demonstration created for this site. It is not client data and does not represent a performance claim.",
        faqTitle: "Questions about image annotation",
        faq: [{ q: "Can you use our taxonomy?", a: "Yes. We start from the classes, exclusions and examples you provide, then test the rules on a representative sample." }, { q: "How do we start?", a: "Send a description of the task and a safe sample through the pilot request. We agree the scope and export before a larger batch." }],
        cta: "Request a pilot", sampleLink: "View image sample", ctaTitle: "Have images to label?", ctaText: "Share the task, classes and expected export so we can assess a representative pilot."
      },
      text: {
        meta: { title: "Text data annotation | The Wealthy Walk", description: "Text classification, entities, sentiment, AI response evaluation and translation with documented rules and reviewed exports." },
        eyebrow: "Text annotation",
        title: "Text annotation for language and AI datasets",
        promise: "Apply a documented taxonomy to text while preserving source wording, languages and uncertainty flags.",
        useCasesTitle: "Use cases",
        useCases: ["Intent and category classification", "Named-entity recognition", "Sentiment", "AI response evaluation and translation"],
        tasksTitle: "Tasks we can scope",
        tasks: ["Define labels and positive/negative examples", "Keep required source fields intact", "Mark ambiguity for a second review", "Prepare CSV or JSONL exports"],
        controlsTitle: "Controls",
        controls: ["One label or the agreed multi-label rule per row", "Language switches and source text are preserved", "Missing fields, duplicates and uncertainty are easy to find"],
        formatsTitle: "Delivery formats",
        formats: ["CSV", "JSONL", "Source text plus labels and review flags", "Format agreed in the brief"],
        exampleTitle: "French and Algerian Darija: a synthetic example",
        exampleText: "The text sample uses fictional customer-support messages to show a rule, a label and a review flag.",
        faqTitle: "Questions about text annotation",
        faq: [{ q: "Can you work with mixed French and Darija?", a: "The public demonstration shows French and Algerian Darija. For a project, we confirm the language rules, reviewers and expected fields during the pilot." }, { q: "Do you translate by default?", a: "No. Translation is a separate task and is included only when the brief defines the target language and acceptance criteria." }],
        cta: "Request a pilot", sampleLink: "View text sample", ctaTitle: "Have text to label?", ctaText: "Tell us the languages, labels and output fields. We will propose a representative pilot."
      },
      audio: {
        meta: { title: "Audio data annotation | The Wealthy Walk", description: "Audio transcription, speaker labels and timestamps with agreed conventions and reviewed delivery formats." },
        eyebrow: "Audio annotation",
        title: "Audio annotation for speech datasets",
        promise: "Transcribe and structure audio with speaker turns, timestamps and project-specific conventions.",
        useCasesTitle: "Use cases",
        useCases: ["Verbatim or cleaned transcription", "Speaker identification", "Timestamps and segments", "Multilingual and code-switched recordings"],
        tasksTitle: "Tasks we can scope",
        tasks: ["Transcribe a representative sample", "Mark inaudible or uncertain passages", "Separate speakers and segment boundaries", "Prepare TXT, SRT or JSON exports"],
        controlsTitle: "Controls",
        controls: ["Segment boundaries and timestamps are checked", "Speaker names or IDs follow the agreed convention", "Uncertain audio is flagged rather than guessed"],
        formatsTitle: "Delivery formats",
        formats: ["TXT", "SRT", "JSON", "CSV or another format agreed in the brief"],
        exampleTitle: "Transcription, speakers and timestamps: a synthetic example",
        exampleText: "The audio example on this site uses synthetic tones and a fictional transcript to explain the fields. It is not human voice or client audio.",
        faqTitle: "Questions about audio annotation",
        faq: [{ q: "Can you handle code-switching?", a: "Yes, when the brief defines the language labels and transcription convention. We keep uncertain passages visible for review." }, { q: "Do you provide audio files?", a: "The public sample is synthetic. For a client pilot, you provide an authorised sample and the required delivery format." }],
        cta: "Request a pilot", sampleLink: "View audio sample", ctaTitle: "Have audio to annotate?", ctaText: "Share an authorised sample, languages and desired timestamp convention through a pilot request."
      }
    },
    miniTest: "Take the mini-test",
    ctaClient: "I need annotators",
    ctaAnnotator: "I want to annotate",
    tasksTitle: "Modalities and task types",
    tasks: [
      {
        "title": "Image labeling",
        "text": "Classify images or draw boxes, polygons, segmentation masks and keypoints according to the project taxonomy."
      },
      {
        "title": "Text labeling",
        "text": "Apply classification, NER, sentiment, response evaluation or translation guidelines and flag uncertainty."
      },
      {
        "title": "Audio labeling",
        "text": "Transcribe, timestamp and identify speakers while preserving the agreed conventions for uncertain passages."
      }
    ],
    processTitle: "Working method and quality checks",
    processIntro: "We test the rules on a small batch before applying them to the rest.",
    process: [
      {
        "title": "Read and apply the guidelines",
        "text": "Identify the labels, exceptions, duplicate handling and required fields. Confirm a few examples when a rule is open to interpretation."
      },
      {
        "title": "Flag uncertain cases",
        "text": "Keep the source text and explain why the record needs review. For transcription, use the agreed marker for inaudible passages."
      },
      {
        "title": "Check and deliver",
        "text": "Compare similar cases, check IDs and required fields, then open the export to verify the format and encoding."
      }
    ],
    qualityTitle: "Review checklist",
    quality: [
      "Labels match the agreed taxonomy",
      "Ambiguous rows are easy to find",
      "IDs and required fields are checked",
      "CSV or JSONL as specified in the brief"
    ],
    formsTitle: "Two ways to start",
    formsIntro: "Clients use the first form, annotators the second. Both go straight to the studio.",
    privacyNote: "We use your details only to answer your request.",
    demoTitle: "Algerian Arabic and French transcription for AI datasets.",
    demoSubtitle: "Start with a small paid pilot. We agree on the transcription rules, segment format and quality checks before expanding to a larger batch.",
    beforeAfterLabel: "Before / After excerpt",
    outputFormatLabel: "Output format (CSV / JSONL fictif)",
    exampleCase: "Example case: a passage switches from French to Darija; the marking follows the agreed rule instead of guessing.",
    agreementsBeforeTitle: "What will be agreed before any transfer:",
    agreementsItems: [
      "Data access and privacy terms",
      "Transfer channel and method",
      "Data retention period",
      "Delivery format"
    ],
    noCertification: "No certification or unmeasured accuracy rate promised",
    clients: {
      title: "Looking for annotators?",
      intro: "Describe the task. We reply with a scope, a timeline and a price — usually within one business day.",
      company: "Company",
      companyPh: "Your company or team",
      name: "Name *",
      namePh: "Your name",
      email: "Email *",
      emailPh: "you@company.com",
      tasksLabel: "Task type *",
      tasksPh: "Choose a task",
      volume: "Estimated volume",
      volumePh: "e.g. 5,000 images per month",
      deadline: "Timeline",
      deadlinePh: "Choose a timeline",
      message: "Project details *",
      messagePh: "Data type, existing guidelines, delivery format, languages…",
      submit: "Request annotators",
      success: "Thanks — your request is in. We reply with a scope, a timeline and a price.",
      taskTypes: [
        { id: "image", label: "Image annotation" },
        { id: "text", label: "Text classification / NER" },
        { id: "audio", label: "Audio labeling / transcription" },
        { id: "video", label: "Video annotation" },
        { id: "llm", label: "LLM evaluation / RLHF" },
        { id: "collection", label: "Data collection" },
        { id: "other", label: "Other / mixed pipeline" }
      ],
      deadlines: [
        { id: "asap", label: "As soon as possible" },
        { id: "month", label: "Within a month" },
        { id: "quarter", label: "This quarter" },
        { id: "exploring", label: "Still exploring" }
      ]
    },
    annotators: {
      title: "Want to work as an annotator?",
      intro: "Join the pool. We contact you when a project matches your languages and experience — paid per delivered item.",
      name: "Name *",
      namePh: "Your name",
      email: "Email *",
      emailPh: "you@example.com",
      country: "Country or time zone",
      countryPh: "e.g. Morocco (UTC+1)",
      languages: "Languages you can annotate in *",
      languagesPh: "e.g. English, French, Arabic",
      experience: "Annotation experience *",
      experiencePh: "Choose your level",
      availability: "Availability *",
      availabilityPh: "Choose availability",
      portfolio: "CV or profile link",
      portfolioPh: "LinkedIn, portfolio or CV (optional)",
      message: "What have you annotated before? *",
      messagePh: "Task types, tools, volumes…",
      submit: "Apply to the annotator pool",
      success: "Application received — we review it and contact you when a project matches your profile.",
      requirementsTitle: "What we look for",
      requirements: [
        "Careful, consistent work — guidelines followed to the letter",
        "At least a few hours per week, delivered reliably",
        "Clear written communication in the project language",
        "Comfortable with a short paid test task before joining a project",
        "18 years or older"
      ],
      poolTitle: "How the pool works",
      poolSteps: [
        {
          title: "1. Apply",
          text: "Send the form with your languages, experience and availability. Every profile is reviewed."
        },
        {
          title: "2. Short paid test",
          text: "You annotate a small sample against the guidelines. It is paid, and it shows where you are strongest."
        },
        {
          title: "3. Matched to projects",
          text: "When a project fits your languages and schedule, we invite you — with the task, the rate and the timeline up front."
        }
      ],
      experienceLevels: [
        { id: "none", label: "No experience yet" },
        { id: "some", label: "Less than a year" },
        { id: "year", label: "1–3 years" },
        { id: "senior", label: "3 years or more" }
      ],
      availabilityOptions: [
        { id: "few-hours", label: "A few hours per week" },
        { id: "parttime", label: "Part-time (10–20 h/week)" },
        { id: "fulltime", label: "Full-time" }
      ]
    },
    faqTitle: "Questions about data annotation",
    faq: [
      {
        q: "How is annotation priced?",
        a: "Per item, per hour or as a monthly pipeline, depending on the task. You get a written quote with the unit price and the estimated volume before work starts."
      },
      {
        q: "How do you guarantee quality?",
        a: "Guidelines with examples, a gold set to calibrate annotators, agreement tracking and a second review pass on every batch. Uncertain rows are flagged rather than guessed."
      },
      {
        q: "Which languages and formats do you support?",
        a: "Text, image, audio and video tasks in the languages your project needs. Delivery follows your format — CSV, JSON, JSONL or your annotation tool's export."
      },
      {
        q: "Can you work inside our annotation tool?",
        a: "Yes. If you already use a labeling platform, tell us which one in the brief and we work in it or deliver an import file."
      },
      {
        q: "How do I get hired as an annotator?",
        a: "Use the application form on this page. We review every profile and contact you when a project matches your languages and experience — starting with a short paid test task."
      }
    ],
    cta: {
      title: "Need a dataset labelled?",
      sub: "Tell us the task, the volume and the deadline. We reply with a scope and a price.",
      btn: "Discuss your annotation project"
    },
    videoPage: {
      title: "Bulk Short-form Video Production",
      whatClientSends: "What the client sends",
      whatReceives: "What the client receives",
      howItWorks: "How it works",
      results: {
        title: "Results",
        simpleQuoteVideoExamples: "Simple quote-video examples",
        styleBoard: "Style board — 4 styles of the same citation",
        deliveryCaption: "Fictitious delivery file capture — 023 → 023_boundaries.mp4"
      },
      objections: [
        "Can I provide my own videos?",
        "Can you reproduce my brand guide?",
        "How do I validate before the full lot?",
        "How do I order on Fiverr?"
      ],
      caseStudyTitle: "Case study",
      caseStudyIntro: "How we delivered a 150-video quote batch for a TikTok creator",
      caseStudyWhatClientProvided: "What the client provided",
      caseStudyStyleValidation: "Style validation",
      caseStudyExportOrganization: "Export organization",
      caseStudyWhatWasDelivered: "What was delivered",
      caseStudyResult: "Delivery and review, not views or sales you haven't measured."
    },
    errors: {
      required: "Please fill in the required fields.",
      email: "Please enter a valid email address.",
      send: "Your request couldn't be sent. Please try again or email us directly.",
      rateLimit: "Too many attempts from your connection. Wait a few minutes and try again, or email us directly."
    }
  },
  audit: {
    incomplete: "Answer every question to see your priorities.",
    title: "Website self-assessment",
    intro: "Review how easily a visitor can understand your offer and get in touch. Answer based on what you can verify on your site.",
    yes: "Yes",
    no: "No",
    unknown: "Not sure",
    submit: "See my priorities",
    score: "Checks confirmed",
    fix: "Start with these changes",
    verify: "Verify these points",
    complete: "You confirmed every check in this assessment.",
    contact: "Get help improving my site",
    link: "Audit my website",
    checks: [
      {
        question: "Is your offer clear on the first screen?",
        advice: "Say what you do, who it is for and what the customer gets in one sentence."
      },
      {
        question: "Can visitors find a clear contact or quote button?",
        advice: "Put one primary action on your home and service pages."
      },
      {
        question: "Have you confirmed that a test enquiry reaches your inbox?",
        advice: "Submit a test from a different address and check receipt and reply."
      },
      {
        question: "Can you use the navigation and form on a phone?",
        advice: "Open the site on a phone and complete the journey from the home page to the form."
      },
      {
        question: "Do you show a relevant example of your work?",
        advice: "Add a project example with a brief, a deliverable and a result you can verify."
      }
    ]
  },
  samples: {
    meta: { title: "Data labeling samples", description: "Demonstrations of image, text and audio labeling formats. All examples are synthetic, fictitious or authorized for demonstration." },
    eyebrow: "Demonstrations",
    title: "See how a reviewed batch can be delivered",
    intro: "Explore small image, text and audio examples before requesting a pilot. Every sample is clearly marked and uses no undisclosed client data.",
    modalitiesTitle: "Image, text and audio",
    modalitiesIntro: "Each modality has its own task rules, review points and delivery formats.",
    demoLabel: "Demonstration",
    viewDetail: "View modality details",
    start: "Start", end: "End", speaker: "Speaker", transcript: "Transcript",
    ctaTitle: "Have a dataset to label?",
    ctaText: "Send the task, a safe representative sample and the expected export. We will scope a pilot before a larger batch.",
    cta: "Request a pilot",
    serviceLink: "Explore the data service"
  },
  home: {
    slogan: "Where technology meets ambition",
    titleA: "Image, text and audio annotation for AI teams",
    titleAccent: "",
    sub: "Clear guidelines, reviewed batches and clean exports for image, text and audio datasets.",
    dataAnnotationTitle: "Image, text and audio data labeling",
    dataAnnotationSub: "Start with a representative sample, review the rules and agree on the export before a larger batch.",
    ctaPrimary: "Request a pilot",
    ctaSecondary: "See samples",
    processTitle: "A clear path from brief to delivery",
    process: [
      { title: "Brief", text: "Share the task, languages, examples and expected output." },
      { title: "Pilot", text: "We test the rules on a representative sample before scaling." },
      { title: "Review", text: "We check labels, uncertainty flags, required fields and agreed controls." },
      { title: "Delivery", text: "You receive the reviewed batch in the format agreed in the brief." }
    ],
    qualityTitle: "Quality and confidentiality are scoped up front",
    qualityText: "Written guidelines, uncertainty flags and second review points are agreed with the task. Access, transfer, retention and deletion are discussed before client data moves.",
    visual: {
      eyebrow: "DATA OPERATIONS",
      title: "A reviewed dataset is more than a pile of labels.",
      text: "Every batch starts with a clear task, a small test set and a visible review trail.",
      image: "IMAGE",
      textLabel: "TEXT",
      audio: "AUDIO",
      status: "REVIEWED BATCH",
      statusValue: "Ready for export",
      fields: ["guideline_v2", "review_flag", "clean_export"]
    },
    proof: ["Image · text · audio", "French · Algerian Darija", "Reviewed batches · clean exports"],
    work: {
      heading: "Selected work",
      title: "The Wealthy Walk",
      desc: "A redesign of the enquiry flow on our own bilingual website.",
      details: "Explore the changes",
      before: "Before",
      beforeText: "Every service card led to the same page, and the form asked prospects to explain which service they needed.",
      after: "After",
      afterText: "Each offer leads to a form with the service already selected. Prospects can describe their project with that choice already filled in.",
      demo: "Try the enquiry flow"
    },
    lab: {
      title: "How much time could you save?",
      intro: "Estimate how much time you could recover each month by automating a repetitive task.",
      hours: "Hours spent on the task per week",
      share: "Estimated share that can be automated (%)",
      result: "Hours saved per month",
      method: "Estimates use 52 weeks per year. Allow for implementation and maintenance time.",
      action: "Discuss an automation project"
    },
    learnMore: "View service →",
    blogCta: {
      label: "Insights",
      title: "From the blog.",
      sub: "Tactics and case notes you can apply this week.",
      btn: "View all articles"
    },
    cta: {
      title: "Ready to move faster?",
      sub: "Tell us about the project. We'll discuss the scope and timeline with you.",
      btn: "Start a project"
    },
    audience: {
      label: "Choose your path",
      title: "One site, two clear journeys",
      intro: "Clients can explore services and start a pilot. Annotators can review the selection process, create an account and submit a profile.",
      clientTitle: "I need a data or digital service",
      clientText: "Explore data labeling, security, video, web and automation services, then send a project brief or pilot request.",
      clientLink: "Explore client services",
      clientCta: "Start a pilot",
      annotatorTitle: "I want to work as an annotator",
      annotatorText: "Learn what information we review, complete the detailed profile and access your candidate account.",
      annotatorLink: "Go to annotator space",
      accountLink: "Open candidate login"
    }
  },
  about: {
    groupAlt: "Group portrait outside a modern building",
    groupCaption: "Group portrait · Illustrative image",
    portraitAlt: "Portrait of Benabderrahmane Lahouari",
    founderRole: "Founder of The Wealthy Walk",
    eyebrow: "The studio",
    title: "The studio behind your next digital project.",
    sub: "The Wealthy Walk helps small businesses and marketing teams with automation, content production, web development and data operations.",
    copyTitle: "How we work",
    paragraphs: [
      "The Wealthy Walk is Benabderrahmane Lahouari's studio. We start by understanding your goal and what you already have in place.",
      "For each project, we identify useful deliverables, the tools to keep and the milestones where you can review the work."
    ],
    values: [
      { t: "A shared goal", d: "We agree on the outcome before choosing a solution." },
      { t: "A written scope", d: "Our proposal sets out deliverables, timing and price." },
      { t: "A handover that fits your tools", d: "We prepare the handover so you can use and build on the work." }
    ],
    cta: { title: "Let's talk about your project", sub: "Tell us what you want to achieve and where you need support.", btn: "Contact us" }
  },
  forAnnotators: {
    meta: {
      title: "For annotators",
      description: "Learn how The Wealthy Walk reviews annotator profiles, skills and availability for future data projects."
    },
    eyebrow: "Annotator network",
    title: "Your expertise can help shape AI.",
    intro: "Put your languages and professional knowledge to work on paid image, text and audio projects. Join our network to be considered for assignments that match your skills.",
    signupNote: "Free to join. Projects depend on demand and qualification; earnings are not guaranteed.",
    apply: "Sign up as an annotator",
    account: "Candidate login",
    processLabel: "The selection path",
    processTitle: "From profile to project invitation",
    steps: [
      { title: "Tell us about your skills", text: "The profile covers languages, dialects, education, professional experience, domains and tools — including expertise outside annotation." },
      { title: "We review the profile", text: "We look at the information provided, availability, equipment and the type of work that may fit. A profile is not a promise of a mission or income." },
      { title: "Complete a relevant test", text: "When a project is suitable, we can invite you to a short qualification test. The project invitation states its scope, conditions and remuneration before acceptance." },
      { title: "Join a scoped project", text: "Selected annotators receive project instructions, access rules and quality expectations before working on client data." }
    ],
    opportunitiesLabel: "Before you apply",
    opportunitiesTitle: "What the opportunity can look like",
    opportunities: [
      { title: "Paid project invitations", text: "Selected contributors may be invited to paid annotation or transcription work. Each invitation states the scope, expected availability, compensation and payment conditions before acceptance." },
      { title: "Domain expertise matters", text: "Medical, legal, financial, mechanical, engineering and other professional knowledge can be useful, even when annotation is new to you." },
      { title: "Free registration, no promise", text: "Creating a profile costs nothing. It does not guarantee a project, a response or income; we contact people when their profile fits a real need." }
    ],
    transparencyTitle: "Clear expectations",
    transparencyText: "Registration is free. We never ask for identity documents or bank details in this application, and no fee is required to be considered.",
    securityText: "Candidate data and CVs are handled in the protected recruitment area. See the privacy policy for collection, use, retention and deletion information.",
    heroPanelTitle: "Your skills can be useful beyond annotation",
    heroPanelText: "We look for language ability, professional knowledge and careful work — not only years on an annotation platform.",
    heroPanelItems: ["French & Algerian Darija", "Medical · legal · mechanical · engineering", "Image · text · audio tasks"],
    paymentTitle: "How payment works",
    paymentText: "A project invitation states the task scope, expected workload, rate and payment terms before you accept. You can decline an invitation. Work and earnings depend on available projects and qualification.",
    requirementsTitle: "What you need",
    requirements: ["A computer suitable for the task", "Reliable internet access", "Headphones for audio work", "The ability to follow written guidelines and protect project data"],
    testsLabel: "Try the format",
    testsTitle: "Short demonstrations by specialty",
    testsIntro: "These mini-tests show the type of qualification that may be used. They are corrected on the server and do not guarantee a project.",
    testCardText: "Answer a short set of questions about the task. The result is only a demonstration until a real project-specific test is offered.",
    testCta: "Open mini-test"
  },
  services: {
    eyebrow: "Services",
    title: "Video, automation, web and data services",
    otherIntro: "The studio also handles automation, web development and data processing projects.",
    quote: "Request a quote →",
    faqLabel: "FAQ",
    faqTitle: "Frequently asked questions.",
    cta: {
      title: "Not sure what you need?",
      sub: "Tell us what you want to improve and we'll help identify the right service.",
      btn: "Talk to us"
    },
    list: [
      {
        id: "automation",
        name: "AI & Automation",
        desc: "Custom agents, workflow orchestration and integrations that remove repetitive work from your operations.",
        features: ["Custom AI agents", "Workflow automation", "API integrations", "Process audit"]
      },
      {
        id: "video",
        name: "Short-form video production",
        desc: "Batch production for TikTok, YouTube Shorts and Instagram Reels. Scripting, vertical edits, captions and staged delivery scoped to your needs.",
        features: ["Scriptwriting", "Editing & motion", "Hooks & captions", "Multi-platform formats"]
      },
      {
        id: "web",
        name: "Business websites and landing pages",
        desc: "Business websites, landing pages and contact forms. We also improve the enquiry journey on an existing site.",
        features: ["Business websites", "Landing pages", "Contact forms", "Enquiry journey improvements"]
      },
      {
        id: "data",
        name: "AI annotation and transcription",
        desc: "Text classification, transcription to project guidelines and quality review. See the sample in French and Algerian Darija.",
        features: ["Text classification", "Transcription", "Quality review"]
      }
    ],
    faq: [
      { q: "How fast can we start?", a: "We agree on a start date after defining the deliverables and approving the quote." },
      { q: "How is pricing structured?", a: "Fixed scope for defined projects, monthly retainer for ongoing work. You get a written quote before anything starts — no surprise invoices." },
      { q: "Do you work with our existing tools?", a: "Yes. We integrate with the stack you already use (Slack, Notion, HubSpot, Google Workspace, custom APIs) instead of forcing a migration." },
      { q: "What if the project is small?", a: "Small is fine. We tell you honestly on the first call if the project is too small for us and point you in a better direction when that is the case." }
    ]
  },
  contact: {
    eyebrow: "Contact",
    title: "Tell us about the project.",
    sub: "Tell us what you want to achieve and share any deadlines you have.",
    form: {
      service: "Service you're interested in",
      serviceOptional: "Still deciding",
      emailDirect: "Email",
      unavailable: "Email us to discuss your project.",
      errFieldLength: "Keep each project detail under 300 characters.",
      errSend: "Your message couldn't be sent. Please try again or email us directly.",
      name: "Name *",
      namePh: "Your name",
      email: "Email *",
      emailPh: "you@company.com",
      company: "Company (optional)",
      companyPh: "Company or team",
      dataType: "Data type",
      dataTypeOptional: "Select a data type",
      dataTypeOptions: ["Image", "Text", "Audio", "Video", "Mixed or other"],
      volume: "Estimated volume",
      volumePh: "e.g. 5,000 images or 300 audio hours",
      languages: "Languages",
      languagesPh: "e.g. French, Algerian Darija",
      outputFormat: "Expected format",
      outputFormatPh: "e.g. CSV, JSONL, COCO, SRT",
      timeline: "Timeline",
      timelinePh: "Target date or delivery window",
      sensitiveNote: "Please do not send sensitive data through this form. Share only a safe, authorised sample after the scope is agreed.",
      subject: "Subject",
      subjectPh: "What is this about?",
      message: "Message *",
      messagePh: "Goals, timeline, budget range — anything useful.",
      submit: "Send message",
      errRequired: "Please fill in name, email and message.",
      errEmail: "Please enter a valid email address."
    },
    info: [
      { h: "Engagements", p: "Project-based, retainer or embedded team — whatever fits the goal." },
      { h: "Working arrangements", p: "Remote collaboration. Access, communication and delivery arrangements are agreed for each project." }
    ]
  },
  sent: {
    title: "Message sent",
    text: "Thanks{comma} — we received your message and will get back to you.",
    back: "Back to home",
    services: "View services"
  },
  notFound: {
    title: "404 — Page not found",
    text: "The page you're looking for doesn't exist or has moved.",
    back: "Back to home",
    contact: "Contact us"
  },
  footer: {
    text: "AI-powered digital services studio. We build systems, content and products that move businesses forward.",
    company: "Company",
    services: "Services",
    rights: "All rights reserved."
  },
  securityPage: {
    eyebrow: "For clients",
    title: "Security & compliance",
    meta: { title: "Security & compliance | The Wealthy Walk", description: "How The Wealthy Walk approaches access control, confidentiality, quality and secure data operations." },
    intro: "When you share sensitive data, you should know who can access it, how work is reviewed and what happens to the files. We scope these controls with you before a pilot.",
    lastUpdated: "Operational safeguards described here · legal review required before relying on this page",
    sections: [
      { h: "1. Scope access before work starts", p: "We start with the dataset, task, users, deliverables and retention period that are actually needed. Client data should not be sent through a public form. A project-specific NDA, data-processing agreement or security addendum can be agreed before access. The production detail to document before relying on this control: publish the final contract templates and subprocessors after the production setup is approved." },
      { h: "2. Practical access controls", p: "The current application keeps candidate CVs outside the public directory, protects the admin area with authentication, rate limits and CSRF protection, and never stores passwords in the application record. Production access should use HTTPS, private credentials and the least privilege needed for the task. The production detail to document before relying on this control: document the final production hosting, database, storage, backup and access-review procedure." },
      { h: "3. Candidate qualification", p: "We collect languages, mother tongue, domain expertise, experience, ability to follow detailed instructions, availability and project-fit information before a test. Candidate email verification helps confirm control of the address; it is not a substitute for identity verification. Identity or payment verification, if required for a project, should happen through a separate secure process and not through this public form." },
      { h: "4. Sensitive and regulated content", p: "Candidates explicitly acknowledge that some projects may contain sensitive or regulated material and must follow the access, confidentiality and handling rules supplied for that project. Access should be limited to qualified people who accept the instructions. The production detail to document before relying on this control: define the final escalation and incident-notification process for each client contract." },
      { h: "5. Quality and review", p: "A pilot can define the label schema, examples, edge cases, reference items, review steps and export format before a larger batch. We can use a second review pass and flag uncertainty rather than guessing. The site does not publish invented accuracy, speed, team-size or certification claims; project evidence should be shared only when it is real and approved for publication." },
      { h: "6. Delivery, retention and deletion", p: "The delivery format and transfer method should be agreed in writing. Avoid public links for client datasets. Files, candidate records and test materials should be retained only for the agreed purpose and deleted when the approved retention period ends. The production detail to document before relying on this control: confirm the production deletion schedule, backup deletion process and client-facing evidence of deletion." },
      { h: "7. Compliance position", p: "The controls described here are operational safeguards, not a claim of GDPR, CCPA, ISO or SOC certification. The applicable law, controller/processor roles, international transfers and contractual safeguards must be reviewed for each engagement. The production detail to document before relying on this control: complete the legal review before making a formal compliance promise." },
      { h: "8. Discuss your requirements", p: "Tell us what the data contains, where it may be processed, who needs access, how long it should be kept and what evidence your review requires. We can then scope a pilot and the required contractual controls." }
    ]
  },
  legal: {
    eyebrow: "Legal",
    title: "Legal Notice",
    lastUpdated: "Published version: December 2026 · Legal review required",
    sections: [
      { h: "1. Publisher and contact", p: "This website is operated by The Wealthy Walk. Publication director: Benabderrahmane Lahouari. Contact: hello@thewealthywalk.com. The production detail to document before relying on this control: confirm the legal form, registered address, company registration details and any representative required for the jurisdictions in which the site operates." },
      { h: "2. Hosting", p: "The site is hosted by Hostinger International Ltd, 61 Lordou Vironos, 6023 Larnaca, Cyprus, according to the hosting information currently recorded for this project. The production detail to document before relying on this control: verify the production hosting entity and address before publication." },
      { h: "3. Purpose of the site", p: "The site presents digital services, data-labeling demonstrations, a contact route and a voluntary annotator-network application. Descriptions and demonstrations are general information; a project scope, price, deadline or engagement exists only when confirmed in writing." },
      { h: "4. Intellectual property", p: "Unless a different source or licence is identified, the site's text, visual identity, layout and code are owned by The Wealthy Walk or used with permission. You may not reproduce, adapt or commercially reuse them without prior written permission. Third-party names and tools remain the property of their respective owners." },
      { h: "5. User submissions", p: "Only submit information you are authorised to share and that is necessary for your request or application. Do not send client-confidential material, identity documents or bank details through the public forms. The privacy policy explains how submitted personal data is handled." },
      { h: "6. External links and availability", p: "The site may link to third-party services, tools or resources. The Wealthy Walk does not control those sites and is not responsible for their content or privacy practices. Reasonable efforts are made to keep this site available and accurate, but uninterrupted availability is not guaranteed." },
      { h: "7. Liability", p: "To the extent permitted by applicable law, The Wealthy Walk is not liable for indirect loss resulting from use of the site, reliance on general information, or interruption caused by events outside its reasonable control. Nothing here limits liability that cannot legally be limited." },
      { h: "8. Applicable law and jurisdiction", p: "The production detail to document before relying on this control: confirm the governing law, competent courts and any mandatory consumer or data-protection rules before production publication. This section must not be treated as a final choice of jurisdiction until reviewed." },
      { h: "9. Updates", p: "This notice may be updated when the site, services or legal information changes. The date shown above identifies the current published version." }
    ]
  },
  privacy: {
    eyebrow: "Legal",
    title: "Privacy Policy",
    lastUpdated: "Published version: December 2026 · Legal review required",
    sections: [
      { h: "Controller and legal review", p: "This policy must be reviewed against the countries in which The Wealthy Walk operates before production publication. The controller identified for this site is The Wealthy Walk. Contact: hello@thewealthywalk.com. The production detail to document before relying on this control: confirm the legal entity, address and whether a data-protection contact or representative is required." },
      { h: "1. Who and what this covers", p: "This policy covers visitors to the website, people who contact the studio, clients or prospects who submit a project enquiry, and people who apply to the annotator network. It does not replace a client-specific data-processing agreement for data that The Wealthy Walk labels on a client's instructions." },
      { h: "2. Personal data we collect", p: "A contact request may include your name, email, subject, message and project details. An annotator application may include name, email, WhatsApp, country, city, time zone, age-confirmation, languages, mother-tongue declarations and levels, primary modality and specialties, platforms, tools, domains, annotation volume, education level, diploma, field of study, institution, graduation year, certifications, worker status, professional status, current occupation, subject-matter expertise, instruction-following self-assessment, professional experience, quality-review experience, project examples, portfolio link, CV, availability, equipment, internet details, preferred payment method, sensitive-content acknowledgement, desired hourly rate, test answers, test results, status and internal admin notes. A candidate account also stores the email address, a password hash, email-verification and password-reset token hashes with expiry dates, verification status and a short-lived signed session cookie. We also receive technical information such as IP address, request time, browser/device information and security or anti-spam signals. We do not ask for identity documents or bank details in this application." },
      { h: "3. Purposes and legal bases", p: "We use contact data to respond to a request and prepare a possible project discussion. We use application data to review a profile, match languages and skills to future projects, administer a voluntary test, calculate an internal score, contact the applicant and manage the network. We use the candidate account to verify the email address, provide login access and process password resets. We use security data to protect the forms and admin area. The intended legal bases are taking steps at the person's request for an enquiry, consent for the application and test, and legitimate interests for security and service administration. The production detail to document before relying on this control: confirm the final legal-basis mapping with legal counsel." },
      { h: "4. Scoring and human review", p: "The application score combines the published weighting for tests, languages, experience, availability and equipment. It is a triage aid, not a promise of work and not a decision made solely by automated means. A person must review the profile before a project invitation, reserve or refusal. Applicants may ask for clarification or human review of a score." },
      { h: "5. Recipients and international transfers", p: "Access is limited to authorised studio administrators. Data may be processed by hosting, database, email delivery, file-storage and security providers configured for the site, acting as service providers where applicable. The production detail to document before relying on this control: list the final provider names, locations, transfer mechanisms and contractual safeguards after production accounts are chosen. We do not sell application data." },
      { h: "6. Retention and deletion", p: "Data should be kept only for as long as needed for the purpose collected. Verification tokens expire after 24 hours, password-reset tokens after 1 hour, and the signed candidate session expires after 7 days. The current application supports manual deletion of the candidate record, account, languages, skills, test results, admin notes and private CV. The production detail to document before relying on this control: the controller must approve exact retention periods and an automatic deletion schedule before production. A person may request deletion earlier, subject to legal obligations and a necessary verification of the request." },
      { h: "7. Security", p: "CVs are stored outside the public web directory and checked for an allowed file signature before storage. The forms use server-side validation, a honeypot and rate limiting. The admin area, CV downloads, exports and candidate actions require authentication. These measures reduce risk but cannot guarantee absolute security." },
      { h: "8. Rights and complaints", p: "Subject to applicable law, you may request access, correction, deletion, restriction, portability or information about processing; object where the legal basis allows it; and withdraw consent without affecting earlier lawful processing. Email hello@thewealthywalk.com. We may ask for proportionate information to verify identity. You may also complain to the competent data-protection authority. The production detail to document before relying on this control: confirm the competent authority and any response deadlines for the controller's main establishment." },
      { h: "9. Cookies and analytics", p: "The site uses a language preference cookie necessary for the language switch and a strictly necessary, HttpOnly candidate-session cookie after candidate login. Optional analytics are loaded only after the site's analytics consent choice. No advertising cookies are intentionally set. The production detail to document before relying on this control: confirm the final analytics provider, cookie names and retention period if analytics is enabled in production." },
      { h: "10. Changes and contact", p: "We may update this policy when the site, services, providers or legal requirements change. The effective version will be identified by its update date. Questions and privacy requests should be sent to hello@thewealthywalk.com." }
    ]
  }
};
