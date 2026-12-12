type ServiceGuide = {
  heading: string;
  description: string;
  intro: string;
  choices: { title: string; text: string }[];
  preparation: string[];
  faqs: { question: string; answer: string }[];
  related: string[];
};

/** Buyer guidance, not fixed package inclusions or claims about client results. */
export const serviceGuides: Record<string, ServiceGuide> = {
  "website-development": {
    heading: "Website Development Services",
    description: "Business websites, redesigns and web applications from Clientoza Digital in Visakhapatnam, serving India. Explore scope, starter pricing and launch planning.",
    intro: "Choose a website around what a visitor needs to do: understand your services, send an enquiry, buy a product or use an online tool. These lead to different scopes and budgets.",
    choices: [
      { title: "A first business website", text: "Introduce your business, explain your services and offer clear WhatsApp and email contact options. The ₹3,999 startup package is a starting point for a limited, agreed scope; domain, hosting and other excluded costs are quoted separately." },
      { title: "A redesign or larger website", text: "Plan the pages, content editing needs and enquiry journeys before choosing the build. For a redesign, review existing URLs and useful content so redirect and migration requirements can be included in the proposal." },
      { title: "A store or web application", text: "Accounts, payments, bookings and stored records need additional design, development and testing. Discuss these requirements separately rather than assuming they are part of a basic business website." },
    ],
    preparation: ["Your services, target customers and the action you want visitors to take.", "An existing site, proposed pages, available copy, logo and approved photographs.", "Content editing needs, integrations, launch constraints and a realistic budget."],
    faqs: [
      { question: "How much does a business website cost?", answer: "Our limited-scope startup website starts at ₹3,999. Page requirements, custom design, content, integrations and ongoing services affect the final quote. The startup page lists the entry package and separately quoted costs." },
      { question: "Can I update the website myself?", answer: "Tell us which content you want to edit and who will manage it. A CMS such as WordPress and a custom website have different editing and maintenance needs. Editing access and training should be specified in the proposal." },
      { question: "What is checked before launch?", answer: "Agree checks for responsive layouts, navigation, forms, contact links and the main visitor journeys. Page titles, headings, indexing settings and any migration redirects should also be reviewed. The final checklist depends on the build." },
      { question: "Are hosting, maintenance and SEO campaigns included?", answer: "Only when explicitly listed in the quote. Basic on-page SEO in a starter website is different from ongoing SEO research, content work and reporting. Domain renewal, hosting and post-launch maintenance need their own arrangement." },
    ],
    related: ["search-engine-optimisation", "ecommerce-development", "ui-ux-product-design"],
  },
  "mobile-app-development": {
    heading: "Mobile Application Development Services",
    description: "Plan Android, iOS and cross-platform mobile apps with Clientoza Digital in Vizag, serving India. Review first-version scope, app costs and release requirements.",
    intro: "Start with the main task a person will complete in the app. Agree the screens, data and platform before estimating development; an interface prototype and a released product involve different work.",
    choices: [
      { title: "A basic app starting scope", text: "The ₹7,999 entry package covers an agreed basic interface, essential screens, simple navigation and limited functionality. It is not an all-inclusive production app; backend services, APIs and app-store publishing are separately quoted unless included." },
      { title: "A connected customer app", text: "Login, orders, appointments, payments and notifications each add dependencies. Map the complete journey, including failed payments, unavailable services and account recovery, before deciding which features belong in the first version." },
      { title: "A tool for your team", text: "Discuss the devices, user roles, records and connectivity your team works with. React Native, Node.js and MySQL are available technology choices; the actual architecture and integrations depend on the agreed requirements." },
    ],
    preparation: ["The main user task and the screens needed to complete it.", "Android or iOS priorities, existing systems and any offline requirements.", "Who will own developer accounts, provide content and maintain the released app."],
    faqs: [
      { question: "Can you develop an app starting at ₹7,999?", answer: "Yes, for an agreed basic starting scope. Advanced functionality, backend development, third-party services and publishing are not automatically included. We discuss the requirements before confirming what fits the budget." },
      { question: "Can the app support Android and iOS?", answer: "We can discuss both platforms and cross-platform development. Supported devices, platform-specific functionality and testing coverage must be agreed; one starting price should not be read as a promise of both store releases." },
      { question: "Who handles app-store publishing?", answer: "Publishing assistance, developer accounts, fees, store assets and privacy information need to be included in the release plan. The store controls approval, so submission does not guarantee approval or a particular release date." },
      { question: "Can I add features after the first release?", answer: "Yes. A later phase can add agreed features after reviewing usage and feedback. Changes to data, integrations or platform requirements may affect the architecture, cost and testing needed." },
    ],
    related: ["custom-software", "ui-ux-product-design", "technical-support"],
  },
  "custom-software": {
    heading: "Custom Software Development Services",
    description: "Plan custom business software, CRM workflows and dashboards with Clientoza Digital in Visakhapatnam. Requirements, integrations and rollout planning across India.",
    intro: "Custom software makes sense when a repeated business process needs rules, records or coordination that your current tools cannot handle well. Begin with one workflow and the people responsible for it.",
    choices: [
      { title: "CRM and operations workflows", text: "Map how an enquiry, order or task moves between people. Define statuses, responsibilities and required information before adding dashboards or automation. These are possible scopes, not features included in every project." },
      { title: "Connected systems and reporting", text: "Identify the source of each record, who can change it and which systems must exchange data. Existing API access, data quality and migration effort can materially change the estimate." },
      { title: "A phased rollout", text: "Start with a complete, useful workflow and agree acceptance checks with its users. Discuss roles, backups, audit needs and support before launch. Additional modules can be scoped after the first workflow is reviewed." },
    ],
    preparation: ["A walkthrough of the current process, including spreadsheets or anonymised sample records.", "User roles, approval rules, reporting needs and existing software integrations.", "Data migration, hosting, support and handover expectations."],
    faqs: [
      { question: "Should I use existing software or commission a custom system?", answer: "Compare the workflow with available products first. Custom development is worth discussing when important rules or integrations do not fit, but it also requires a budget for testing, hosting and ongoing maintenance." },
      { question: "How is a custom software project priced?", answer: "We discuss users, workflows, data, integrations and acceptance requirements before quoting. There is no single published fixed price for a complete custom system. An initial module and later phases can be estimated separately." },
      { question: "Can you connect our existing systems?", answer: "Integration depends on API access, permissions, documentation and the quality of existing data. Share the systems involved so feasibility and any third-party costs can be reviewed before a commitment is made." },
      { question: "What should be agreed for handover?", answer: "Clarify source-code access, account ownership, deployment instructions, data export, documentation and support responsibilities in the proposal. Third-party licensing and ongoing infrastructure costs should be listed separately." },
    ],
    related: ["mobile-app-development", "website-development", "technical-support"],
  },
  "search-engine-optimisation": {
    heading: "SEO Services for Businesses",
    description: "Technical, on-page and local SEO services from Clientoza Digital in Vizag, serving India. Review site issues, useful content and enquiry measurement without rank guarantees.",
    intro: "SEO work starts with whether people and search engines can use the website, and whether its pages answer the searches that matter to the business. A useful plan connects those findings to enquiries, not just a list of keywords.",
    choices: [
      { title: "Technical and on-page review", text: "Review indexability, preferred URLs, internal links, mobile usability and page content. Separate a confirmed crawl or access problem from an assumption about rankings, then prioritise the pages that help prospective customers decide." },
      { title: "Local visibility in Vizag", text: "Use genuine business details and describe the actual service area. Clientoza is based in Visakhapatnam and serves India. Google Business Profile work depends on eligibility and verification; a virtual office or invented address is not a substitute." },
      { title: "Content and measurement", text: "Map buyer questions to useful service pages and guides. With authorised Search Console access, review impressions, clicks and landing pages alongside qualified enquiries. Reporting scope and the review schedule are agreed before work begins." },
    ],
    preparation: ["Your website, main services, real service area and most valuable enquiry types.", "Search Console or analytics access where available, and details of previous site changes.", "Approved project evidence and the people who can review technical and business content."],
    faqs: [
      { question: "Can you guarantee first place on Google?", answer: "No. Google controls rankings, and results depend on the query, competition, location and other factors. We can agree useful work, deliverables and measurement; we cannot promise a particular position or traffic total." },
      { question: "How soon can SEO show results?", answer: "There is no fixed timeline for indexing or improved visibility. The starting condition of the site, competition, implementation and Google's recrawling all matter. Review changes against a baseline over time rather than treating a single ranking check as proof." },
      { question: "Is local SEO different from targeting customers across India?", answer: "Local pages explain genuine location and service arrangements. National service pages answer broader buying questions. A single useful Vizag page and specific service pages are preferable to repeated city pages with only place names changed." },
      { question: "What is included in an SEO quote?", answer: "The proposal should distinguish the audit, implementation, content work and reporting. It should also say who makes changes and approves content. Paid advertising and ongoing marketing are separate unless explicitly included." },
    ],
    related: ["website-development", "content-communication-marketing", "digital-marketing"],
  },
  "digital-marketing": {
    heading: "Digital Marketing Services",
    description: "Digital marketing services from Clientoza Digital in Visakhapatnam for businesses across India. Explore campaign planning, landing pages, budget and lead measurement.",
    intro: "A campaign needs a clear offer, the right audience and a useful next step after the click. Plan those pieces together before deciding which advertising channel or content format to use.",
    choices: [
      { title: "A focused enquiry campaign", text: "Choose the service, audience and enquiry action first. Plan the landing page, message, contact route and follow-up responsibilities so an interested visitor can reach the business and receive a relevant response." },
      { title: "Channel and budget planning", text: "Discuss search advertising, social campaigns and organic content against the buying journey. Platform ad spend, creative production, landing-page work and agency fees need separate lines in the proposal unless bundled explicitly." },
      { title: "Tracking and review", text: "Define what counts as a qualified enquiry before reviewing campaign performance. Check form delivery and contact events, then compare spend with useful conversations. Click counts alone do not establish sales or return on investment." },
    ],
    preparation: ["The offer, intended customers, service area and current sales process.", "Approved brand assets, landing pages and access to existing advertising accounts if relevant.", "Advertising budget, agency-work budget and how your team will follow up enquiries."],
    faqs: [
      { question: "Is the advertising budget included in your fee?", answer: "Only if the proposal explicitly includes it. Platform spend, management, creative production, tracking and landing-page work should be distinguished so you can understand the total cost." },
      { question: "Do I need SEO or paid advertising?", answer: "It depends on the goal, demand, website and budget. Advertising can test a defined offer with paid reach, while SEO involves improving the site's long-term search foundations and content. Neither guarantees enquiries or sales." },
      { question: "Can you work with a small business budget?", answer: "We can discuss a narrower audience, one offer and a focused initial scope. The appropriate budget depends on the channel and requirements; there is no published universal campaign price or guaranteed cost per lead." },
      { question: "How will campaign success be reviewed?", answer: "Agree the reporting period and the actions that matter: accepted enquiries, useful calls or another verified business outcome. Account access and tracking need to be checked before relying on campaign reports." },
    ],
    related: ["search-engine-optimisation", "social-media-marketing", "website-development"],
  },
};
