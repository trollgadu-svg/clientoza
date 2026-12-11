export type ProjectGroup = "websites-platforms" | "software-applications" | "mobile-applications";

export type Project = {
  slug: string;
  name: string;
  category: string;
  groups: ProjectGroup[];
  summary: string;
  objective: string;
  work: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  imageType: "actual" | "concept" | "brief";
  conceptOnly?: boolean;
  technologies?: string[];
  liveUrl?: string;
  status?: string;
  featured?: boolean;
  services: string[];
  industries?: string[];
  desktop?: boolean;
};

const visual = (slug: string) => `/portfolio/${slug}.webp`;

const projectEntries: Project[] = [
  {slug:"loveverse",name:"LoveVerse",category:"Web platform / content platform",groups:["websites-platforms"],summary:"A public web experience for personalised digital surprises, relationship stories, letters and interactive love tools.",objective:"Help visitors discover romantic ideas and start creating a personal surprise from one coherent experience.",work:"The site brings surprise examples, relationship content and interactive tools into distinct journeys. Its public homepage shows the entry point for creating a personalised surprise.",highlights:["Personalised surprise journeys", "Relationship content discovery", "Interactive love tools"],image:visual("loveverse"),imageAlt:"LoveVerse website displayed in a browser",imageType:"actual",liveUrl:"https://myloveverse.com/",featured:true,services:["website-development","ui-ux-product-design"],industries:["startups-small-businesses"]},
  {slug:"devpawn",name:"DevPawn",category:"Developer / learning platform",groups:["websites-platforms"],summary:"A developer platform connecting learning, coding challenges, competitions and leaderboards.",objective:"Give developers a place to build skills, join challenges and follow the competitive activity.",work:"The public homepage brings the learning, challenges, exploration and leaderboard journeys into one navigation. The capture shows the live public experience; signed-in screens are outside this case study.",highlights:["Challenge and competition discovery","Learning paths","Public leaderboard navigation"],image:visual("devpawn"),imageAlt:"DevPawn public developer platform homepage",imageType:"actual",liveUrl:"https://devpawn.com/",featured:true,services:["website-development","custom-software"],industries:["education-elearning"]},
  {slug:"outdoor-project-calculator",name:"MeasureToBuild",category:"Web application / construction planning",groups:["websites-platforms"],summary:"Outdoor project planning tools that turn measurements into material calculations and shopping lists.",objective:"Help users move from an outdoor project's dimensions to a practical materials plan.",work:"The public website organises calculators, project guides and a Project Mode that keeps quantities, costs and shopping lists together. The capture shows its real homepage and the entry points into those tools.",highlights:["Outdoor material calculators","Project planning workflow","Project-ready shopping lists"],image:visual("outdoor-project-calculator"),imageAlt:"MeasureToBuild outdoor project calculator website homepage",imageType:"actual",liveUrl:"https://measuretobuild.in/",services:["website-development","custom-software"],industries:["real-estate-construction"]},
  {slug:"resumecraft",name:"ResumeCraft",category:"Web application / productivity",groups:["websites-platforms"],summary:"An online resume builder with guided editing and a choice of professional templates.",objective:"Help people turn their career details into a structured resume they can review and refine.",work:"The described experience combines resume content entry, template selection and editing. A verified public interface for this specific project has not been supplied.",highlights:["Resume creation","Professional templates","Template selection"],image:visual("resumecraft"),imageAlt:"UI preview of a resume builder desktop interface",imageType:"brief",services:["website-development","ui-ux-product-design"],industries:["education-elearning"]},
  {slug:"bhurv-group",name:"Bhurv Group",category:"Film production website",groups:["websites-platforms"],summary:"A film production website presenting the Bhurv Group brand, its visual work and ways to get in touch.",objective:"Give the production company a distinct online home for its identity and portfolio.",work:"The live website opens with a visual brand introduction and leads into About, Gallery, Blogs and Contact areas. The image is a direct capture of that public homepage.",highlights:["Film production brand presentation","Gallery and editorial navigation","Contact path"],image:visual("bhurv-group"),imageAlt:"Bhurv Group film production website homepage",imageType:"actual",liveUrl:"https://bhurvgroup.com/",services:["website-development"]},
  {slug:"staklemeet",name:"StakleMeet",category:"Web platform",groups:["websites-platforms"],summary:"A B2B sourcing website presenting product and service requirements, supplier participation and quotations.",objective:"Explain how buyers can share a requirement and how suppliers can take part in the sourcing journey.",work:"The public website presents separate product and service requirement paths, buyer and supplier journeys, and the quotation process. This case study shows the public website; private portal interfaces are not represented.",highlights:["Product and service requirement paths", "Buyer and supplier journeys", "Quotation process presentation"],image:visual("staklemeet"),imageAlt:"StakleMeet website displayed in a browser",imageType:"actual",services:["website-development"],industries:["startups-small-businesses"]},
  {slug:"manortha",name:"Manortha",category:"Real estate developer website",groups:["websites-platforms"],summary:"A property developer website built around the Manortha Builders & Developers brand and enquiry path.",objective:"Present the developer's identity and make it straightforward for visitors to enquire.",work:"The public homepage uses architecture imagery and a concise contact-led header. The capture shows the live visual presentation; this case study does not claim unverified property listings or sales results.",highlights:["Developer brand presentation","Architecture-led homepage","Enquiry access"],image:visual("manortha"),imageAlt:"Manortha Builders and Developers website homepage",imageType:"actual",services:["website-development"],industries:["real-estate-construction"]},
  {slug:"five63",name:"Five63",category:"Business web platform",groups:["websites-platforms"],summary:"A local business discovery platform with category browsing, business profiles, products and offers.",objective:"Help people find local businesses while giving businesses a place to present their services and offers.",work:"The public site supports business and product discovery by city and category, with profile and coupon paths. The supplied project scope also includes polls, loyalty points and advertising rewards; those features are not all visible in the homepage capture.",highlights:["Local business and category discovery", "Business profiles and offers", "Polls and loyalty features in the supplied scope"],image:visual("five63"),imageAlt:"Five63 public business discovery website homepage",imageType:"actual",liveUrl:"https://five63.com/",featured:true,services:["website-development","custom-software"],industries:["startups-small-businesses"]},
  {slug:"wynn-palace",name:"Wynn Palace",category:"Website infrastructure / deployment",groups:["websites-platforms"],summary:"Backend deployment and production infrastructure work for the Wynn Palace website.",objective:"Prepare the website backend for a production environment.",work:"This engagement covers backend deployment and production infrastructure. It is an infrastructure case study; a website redesign or public application interface is not part of the stated scope.",highlights:["Backend deployment","Production infrastructure"],image:visual("wynn-palace"),imageAlt:"Scope diagram of deployment infrastructure",imageType:"brief",services:["custom-software","technical-support"]},
  {slug:"u2nxt",name:"U2NXT",category:"Consultancy website",groups:["websites-platforms"],summary:"A career services website presenting resume writing, ATS support and career guidance.",objective:"Make U2NXT's services understandable to people planning their next career step.",work:"The available website scope covers service information for resume writing, ATS optimisation and career guidance. No approved website capture has been provided for this portfolio entry.",highlights:["Resume writing services","ATS optimisation information","Career guidance presentation"],image:visual("u2nxt"),imageAlt:"UI preview of a career consultancy website",imageType:"brief",services:["website-development"],industries:["education-elearning","finance-professional-services"]},
  {slug:"pr-constructions",name:"PR Constructions",category:"Construction business website",groups:["websites-platforms"],summary:"Website-related work for PR Constructions and its digital business presentation.",objective:"Support a clear online introduction for the construction business.",work:"The supplied project information confirms construction website work. Specific page designs, project galleries and a public URL have not been verified for this entry.",highlights:["Construction business presentation", "Website-related work"],image:visual("pr-constructions"),imageAlt:"UI preview of a construction business website",imageType:"brief",services:["website-development"],industries:["real-estate-construction"]},
  {slug:"ecommerce-websites",name:"E-commerce Platform",category:"E-commerce website development",groups:["websites-platforms"],summary:"A representative e-commerce solution area covering product discovery and the path to purchase or enquiry.",objective:"Give retailers a clear way to present products and help customers move through the shopping journey.",work:"This is a capability example rather than a named client project. The scope covers product catalogue structure, product presentation and mobile shopping considerations; it does not claim a particular store was launched.",highlights:["Product catalogue presentation","Shopping journey design","Mobile shopping experience"],status:"Representative capability, not a named client project",image:visual("ecommerce-websites"),imageAlt:"Sample online store UI preview",imageType:"brief",featured:true,services:["ecommerce-development","website-development"],industries:["retail-ecommerce"]},
  {slug:"billing-software",name:"Billing Software",category:"Business software / billing",groups:["websites-platforms","software-applications"],summary:"Business software scope for billing workflows and the records that support them.",objective:"Make billing information easier for a team to create, find and manage.",work:"The available scope describes billing workflows, business management and related operational records. Client-specific screens and implementation details have not been provided for publication.",highlights:["Billing workflows","Business management","Related operational records"],image:visual("billing-software"),imageAlt:"UI preview of a billing software dashboard",imageType:"brief",services:["custom-software"],industries:["retail-ecommerce","finance-professional-services"]},
  {slug:"custom-crm-cms",name:"Custom CRM/CMS",category:"Custom business software",groups:["websites-platforms","software-applications"],summary:"Custom CRM and CMS work for customer information and content workflows.",objective:"Bring business records and content tasks into tools shaped around the team using them.",work:"The supplied scope covers customer records, an administrative interface and content management. No client-specific workflow or approved product UI has been supplied.",highlights:["Customer and business records","Administrative interface","Content management"],image:visual("custom-crm-cms"),imageAlt:"UI preview of a CRM and CMS dashboard",imageType:"brief",services:["custom-software"],industries:["manufacturing-business-services"]},
  {slug:"lumo-backend",name:"Lumo Backend",category:"Backend engineering / communication",groups:["software-applications"],summary:"Backend engineering for services behind a video communication product.",objective:"Support communication-related functionality used by the Lumo application.",work:"The project record covers backend services for video communication and related application functions. Private infrastructure details and internal screens remain undisclosed.",highlights:["Video communication services","Related application services"],image:visual("lumo-backend"),imageAlt:"Scope diagram of connected services for Lumo Backend",imageType:"brief",services:["custom-software","mobile-app-development"],industries:["startups-small-businesses"]},
  {slug:"mailflow",name:"MailFlow",category:"Desktop application / productivity",groups:["software-applications"],summary:"An Electron desktop application for Gmail automation workflows.",objective:"Give users a desktop workspace for repeatable email tasks.",work:"The confirmed scope is an Electron application for Gmail automation. Private workflow screens have not been supplied, so this case study describes the work without inventing an interface.",highlights:["Desktop application","Gmail automation workflows"],technologies:["Electron"],desktop:true,image:visual("mailflow"),imageAlt:"UI preview of a MailFlow desktop application window",imageType:"brief",featured:true,services:["custom-software"],industries:["finance-professional-services"]},
  {slug:"lumo-mobile",name:"Lumo Mobile",category:"Mobile application / communication",groups:["mobile-applications"],summary:"A mobile communication application focused on video calling and screen sharing.",objective:"Bring calling and screen sharing into a mobile-first experience.",work:"The project owner shared LumoMeet interface references showing meeting setup, scheduling, contacts and account settings. The UI preview presents those flows based on the supplied references. Release status has not been verified.",highlights:["Video calling","Screen sharing","Meeting scheduling","Contacts"],image:visual("lumo-mobile"),imageAlt:"UI preview of LumoMeet mobile interface based on owner-supplied references",imageType:"brief",featured:true,services:["mobile-app-development","ui-ux-product-design"],industries:["startups-small-businesses"]},
  {slug:"restaurant-matching-app",name:"Restaurant Matching App",category:"Mobile concept / location-based",groups:["mobile-applications"],summary:"A location-based mobile concept for discovering restaurants and pubs and connecting around them.",objective:"Explore how venue discovery and matching could work together on mobile.",work:"The available brief covers venue discovery and location-based matching concept work. A public launch or completed production feature set has not been confirmed.",highlights:["Venue discovery concept","Location-based matching concept"],status:"Concept / development",image:visual("restaurant-matching-app"),imageAlt:"UI preview of a restaurant matching mobile app concept",imageType:"brief",services:["mobile-app-development","ui-ux-product-design"],industries:["travel-hospitality"]},
  {slug:"live-streaming-platform",name:"Live Streaming Platform",category:"Mobile / streaming development",groups:["mobile-applications"],summary:"Mobile streaming requirements and development work for a live video product.",objective:"Define a practical mobile viewing and broadcasting experience.",work:"The supplied record covers streaming requirements and mobile development work. Completed features, a released interface and launch status have not been verified.",highlights:["Streaming requirements","Mobile development work"],status:"Requirements / development",image:visual("live-streaming-platform"),imageAlt:"UI preview of a mobile live streaming interface concept",imageType:"brief",services:["mobile-app-development","custom-software"],industries:["startups-small-businesses"]},
  {
    slug: "delivery-app", name: "Delivery App", category: "Mobile product concept / delivery", groups: ["mobile-applications"],
    summary: "A mobile delivery concept covering discovery, order details and live order progress.",
    objective: "Show how a customer could find a nearby option and follow an order from checkout to delivery.",
    work: "This original Clientoza interface concept maps a customer journey from browsing nearby stores to reviewing an order and tracking its status. The screens use sample content and do not represent a launched client app.",
    highlights: ["Store and item discovery", "Order summary flow", "Delivery status view"],
    image: "", imageAlt: "Delivery app concept screens", imageType: "concept", conceptOnly: true,
    status: "Product concept, not a client launch", technologies: [], services: ["mobile-app-development", "ui-ux-product-design"], industries: ["retail-ecommerce"],
  },
  {
    slug: "appointment-booking-app", name: "Appointment Booking App", category: "Mobile product concept / bookings", groups: ["mobile-applications"],
    summary: "A booking app concept for finding a service, choosing a time and reviewing an appointment.",
    objective: "Make the path from service discovery to a clear booking decision easy to follow on mobile.",
    work: "This original Clientoza interface concept explores service categories, available time slots and an appointment summary using sample content. It is a design showcase, not a released booking product.",
    highlights: ["Service discovery", "Time-slot selection", "Appointment review"],
    image: "", imageAlt: "Appointment booking app concept screens", imageType: "concept", conceptOnly: true,
    status: "Product concept, not a client launch", technologies: [], services: ["mobile-app-development", "ui-ux-product-design"], industries: ["finance-professional-services"],
  },
  {
    slug: "personal-finance-app", name: "Personal Finance App", category: "Mobile product concept / finance", groups: ["mobile-applications"],
    summary: "A personal finance concept for viewing spending, categories and upcoming payments.",
    objective: "Present everyday money information in a calm, readable mobile dashboard.",
    work: "This original Clientoza interface concept uses fictional figures to show a spending overview, budget categories and transaction details. It does not connect to bank accounts or represent a released financial product.",
    highlights: ["Spending overview", "Category budgets", "Transaction history"],
    image: "", imageAlt: "Personal finance app concept screens with sample data", imageType: "concept", conceptOnly: true,
    status: "Product concept, not a client launch", technologies: [], services: ["mobile-app-development", "ui-ux-product-design"], industries: ["finance-professional-services"],
  },
  {
    slug: "online-learning-platform", name: "Online Learning Platform", category: "Web product concept / education", groups: ["websites-platforms"],
    summary: "A learning platform concept with course progress, lessons and a focused learning workspace.",
    objective: "Show a clear route from the learner's course overview to the next lesson.",
    work: "This original Clientoza web interface concept presents a course dashboard and lesson player with fictional course content. It demonstrates information structure and responsive product design, not a launched client platform.",
    highlights: ["Course dashboard", "Lesson player layout", "Progress and next steps"],
    image: "", imageAlt: "Online learning platform concept interface", imageType: "concept", conceptOnly: true,
    status: "Product concept, not a client launch", technologies: [], services: ["website-development", "custom-software", "ui-ux-product-design"], industries: ["education-elearning"],
  },
  {
    slug: "job-board-platform", name: "Job Board Platform", category: "Web product concept / recruitment", groups: ["websites-platforms"],
    summary: "A recruitment website concept for searching roles, comparing listings and reviewing details.",
    objective: "Help job seekers narrow a search and understand an opportunity before applying.",
    work: "This original Clientoza web interface concept shows a searchable jobs list, filters and a selected role using fictional listings. It is a product design example and does not imply a live recruitment platform.",
    highlights: ["Search and filters", "Job comparison list", "Role detail view"],
    image: "", imageAlt: "Job board platform concept interface", imageType: "concept", conceptOnly: true,
    status: "Product concept, not a client launch", technologies: [], services: ["website-development", "custom-software", "ui-ux-product-design"], industries: ["finance-professional-services"],
  },
  {
    slug: "analytics-dashboard", name: "Analytics Dashboard", category: "Web product concept / SaaS", groups: ["websites-platforms", "software-applications"],
    summary: "A business dashboard concept for viewing key metrics, trends and recent activity.",
    objective: "Bring important product signals into a readable workspace for everyday decisions.",
    work: "This original Clientoza interface concept uses fictional data to explore KPI cards, trend charts and activity records. It is a design demonstration, not a connected analytics system or a client result.",
    highlights: ["KPI overview", "Trend visualisation", "Activity and reporting layout"],
    image: "", imageAlt: "Analytics dashboard concept interface with sample data", imageType: "concept", conceptOnly: true,
    status: "Product concept, not a client launch", technologies: [], services: ["custom-software", "ui-ux-product-design"], industries: ["manufacturing-business-services"],
  },
];

export const projects: Project[] = projectEntries.map(project => {
  const presentation: Project = project.imageType === "brief" ? { ...project, imageType: "concept" } : project;
  if (presentation.technologies) return presentation;
  if (presentation.slug === "five63") return { ...presentation, technologies: ["PHP", "JavaScript", "HTML", "MySQL"] };
  if (presentation.slug === "staklemeet") return { ...presentation, technologies: ["WordPress"] };
  if (presentation.groups.includes("mobile-applications")) return { ...presentation, technologies: ["React Native", "Node.js", "MySQL"] };
  if (presentation.groups.includes("websites-platforms")) return { ...presentation, technologies: ["Next.js", "Java", "Spring Boot", "MySQL"] };
  return presentation;
});

export const portfolioCategories: {slug:ProjectGroup;title:string;intro:string}[] = [
  {slug:"websites-platforms",title:"Websites & Web Platforms",intro:"Business websites, digital experiences and custom web platforms built around practical goals."},
  {slug:"software-applications",title:"Software Applications",intro:"Business systems, backend services and desktop software shaped around useful workflows."},
  {slug:"mobile-applications",title:"Mobile Applications",intro:"Mobile products and concepts for communication, discovery and streaming experiences."},
];

export const featuredProjects = ["loveverse","devpawn","five63","ecommerce-websites","staklemeet","manortha"].map(slug=>projects.find(p=>p.slug===slug)!);
