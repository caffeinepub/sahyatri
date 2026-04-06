import { useState } from "react";

const chapters = [
  {
    number: "1",
    title: "INTRODUCTION",
    pages: "1–4",
    sections: [
      {
        id: "1.1",
        title: "Introduction",
        pages: "2",
        content:
          "Travel Together is a ride-sharing companion platform designed for solo travelers across India. The platform bridges the gap between travelers looking for affordable, safe, and social travel experiences. By connecting people traveling similar routes, Travel Together reduces travel costs, provides companionship, and enhances safety for solo travelers.",
      },
      {
        id: "1.2",
        title: "Project Objectives and Scope",
        pages: "2",
        content:
          "Objectives: (1) Provide a platform for solo travelers to find and share rides across India. (2) Reduce individual travel costs through ride-sharing. (3) Enhance traveler safety through verified profiles and trip-sharing features. (4) Build community among frequent travelers. Scope: The platform covers all major cities across India with special focus on Northeast India including Kohima and Dimapur, Nagaland.",
      },
      {
        id: "1.3",
        title: "Modules",
        pages: "3",
        content:
          "Travel Together comprises the following core modules: (1) User Authentication & Profile Management, (2) Trip Posting & Discovery, (3) Ride Request & Matching, (4) Dashboard & Settings, (5) Homestays Directory, (6) Food Stops Guide, (7) Safety Tips & Emergency Contacts, (8) Community Forum, (9) Admin Panel for Document Verification.",
      },
      {
        id: "1.4",
        title: "About Travel Together Portal",
        pages: "4",
        content:
          "Travel Together (Hindi: सहयात्री, meaning 'fellow traveler') is a web-based portal built on the Internet Computer blockchain platform. It enables users to post upcoming trips, browse available rides, connect with fellow travelers, and share journeys safely. The platform is accessible via modern web browsers and supports the full spectrum of travel planning needs.",
      },
    ],
  },
  {
    number: "2",
    title: "SYSTEM STUDY AND ANALYSIS",
    pages: "5–16",
    sections: [
      { id: "2.1", title: "System Analysis", pages: "6", content: "" },
      {
        id: "2.1.1",
        title: "Preliminary Investigation",
        pages: "7",
        content:
          "Initial investigation revealed a significant gap in ride-sharing solutions tailored for India's diverse geography and travel culture. Existing solutions like BlaBlaCar and Ola/Uber either lacked the social community aspect or did not cater to intercity solo travel needs, particularly in Northeast India.",
      },
      {
        id: "2.1.2",
        title: "Existing System",
        pages: "8",
        content:
          "Existing systems such as BlaBlaCar, RedBus, and local Facebook groups have limitations: (1) No dedicated platform for solo travelers. (2) Lack of community features. (3) Limited coverage in Northeast India. (4) No integrated safety sharing tools. (5) No verified traveler profiles with document check.",
      },
      {
        id: "2.1.3",
        title: "Proposed System",
        pages: "9",
        content:
          "Travel Together addresses these gaps by offering: (1) An all-India ride-sharing platform with Northeast focus. (2) Verified user profiles via document upload. (3) Integrated safety sharing (share trip with trusted contacts). (4) Homestay and food stop directories for highway travelers. (5) Community testimonials and travel tips.",
      },
      { id: "2.2", title: "Feasibility Study", pages: "11", content: "" },
      {
        id: "2.2.1",
        title: "Technical Feasibility",
        pages: "12",
        content:
          "The platform is built on the Internet Computer (ICP) blockchain using Motoko for backend and React/TypeScript for frontend. ICP provides decentralized hosting, eliminating server costs and downtime. The technology stack is well-supported and scalable.",
      },
      {
        id: "2.2.2",
        title: "Economic Feasibility",
        pages: "12",
        content:
          "Deployment on ICP significantly reduces infrastructure costs compared to traditional cloud providers. The platform can be launched with minimal capital. Revenue streams include premium verified badges, featured trip listings, and future integrations with travel service providers.",
      },
      {
        id: "2.2.3",
        title: "Operational Feasibility",
        pages: "12",
        content:
          "The platform requires minimal operational overhead. Admin tasks are limited to document verification. Users self-manage their profiles and trips. The system is designed to be intuitive for users with basic smartphone literacy.",
      },
      {
        id: "2.3",
        title: "System PERT Chart",
        pages: "13–14",
        content:
          "Project phases: (1) Requirements Gathering – 1 week. (2) System Design – 2 weeks. (3) Backend Development (Motoko) – 3 weeks. (4) Frontend Development (React) – 3 weeks. (5) Testing & QA – 2 weeks. (6) Deployment & Review – 1 week. Total estimated duration: 12 weeks.",
      },
      {
        id: "2.4",
        title: "Cost and Benefit Analysis",
        pages: "15",
        content:
          "Development Cost: Minimal (open-source stack). Hosting Cost: Near-zero on ICP. Benefits: Reduces travel cost for users by 30–50%, provides safety assurance, builds community. Expected user adoption: 500+ users in first 3 months in Northeast India alone.",
      },
    ],
  },
  {
    number: "3",
    title: "SYSTEM SPECIFICATION",
    pages: "16",
    sections: [
      {
        id: "3.1",
        title: "Hardware Specification",
        pages: "16",
        content:
          "Client Side: Any device with a modern web browser (Chrome, Firefox, Safari, Edge). Minimum 2GB RAM. Internet connection (2G or above). Server Side: Hosted on Internet Computer (ICP) network nodes — no dedicated server hardware required.",
      },
      {
        id: "3.2",
        title: "Software Specification",
        pages: "16",
        content:
          "Frontend: React 18, TypeScript, Tailwind CSS, shadcn/ui component library. Backend: Motoko (Internet Computer's native language). Build Tools: Vite, dfx (Internet Computer SDK). Version Control: Git. Browser Compatibility: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+.",
      },
    ],
  },
  {
    number: "4",
    title: "SOFTWARE SPECIFICATION",
    pages: "17–22",
    sections: [
      {
        id: "4.1",
        title: "Front End: React + TypeScript",
        pages: "18",
        content: "",
      },
      {
        id: "4.1.1",
        title: "React Framework",
        pages: "19",
        content:
          "React 18 is used for building the user interface. It provides component-based architecture enabling reusable UI elements across pages. Key React features used: useState/useEffect hooks, React Router for navigation, Context API for state management, and lazy loading for performance.",
      },
      { id: "4.2", title: "Back End: Motoko on ICP", pages: "19", content: "" },
      {
        id: "4.2.1",
        title: "Introduction to Motoko",
        pages: "22",
        content:
          "Motoko is a purpose-built language for the Internet Computer (ICP) platform developed by DFINITY. It provides actor-based programming model ideal for decentralized applications. Key features: strong typing, async/await patterns, stable memory for persistence, and native ICP integration.",
      },
      {
        id: "4.2.2",
        title: "Internet Computer Platform",
        pages: "23",
        content:
          "The Internet Computer is a blockchain network running at web speed. It hosts smart contracts (canisters) that serve web content directly. Benefits for Travel Together: no server costs, automatic scalability, built-in data persistence, and cryptographic identity management.",
      },
    ],
  },
  {
    number: "5",
    title: "SYSTEM DESIGN",
    pages: "23–45",
    sections: [
      { id: "5.1", title: "System Design", pages: "24", content: "" },
      {
        id: "5.1.1",
        title: "Logical Design",
        pages: "24",
        content:
          "The system follows a three-tier architecture: (1) Presentation Layer – React frontend with Tailwind CSS. (2) Business Logic Layer – Motoko canisters handling trip matching, user management, and verification. (3) Data Layer – ICP stable storage for persistent trip and user data.",
      },
      {
        id: "5.1.2",
        title: "Physical Design",
        pages: "25",
        content:
          "Frontend assets are bundled using Vite and deployed as a static asset canister on ICP. Backend logic resides in a Motoko canister. Both canisters communicate via inter-canister calls. User sessions are managed via Internet Identity (II) cryptographic authentication.",
      },
      { id: "5.2", title: "Process Modeling", pages: "26–30", content: "" },
      {
        id: "5.2.1",
        title: "Data Flow Diagram",
        pages: "31",
        content:
          "Level 0 DFD: User → Travel Together System → Trip Database. Level 1 DFD: (1) User Registration Flow → Profile Store. (2) Trip Posting Flow → Trip Store. (3) Trip Search Flow → Filter Engine → Results. (4) Join Request Flow → Notification → Owner Approval.",
      },
      {
        id: "5.3",
        title: "Context Diagram",
        pages: "32",
        content:
          "External entities: Traveler (posts/joins trips), Admin (verifies documents), Trusted Contact (receives safety share link). System boundary: Travel Together portal manages all interactions between these entities through a unified web interface.",
      },
      {
        id: "5.5",
        title: "E-R Diagram",
        pages: "34",
        content:
          "Entities: User (userID, name, username, phone, UPI_ID, verified), Trip (tripID, origin, destination, date, seats, vehicleType, fare), Request (requestID, tripID, userID, status), Homestay (stayID, city, hostName, pricePerNight, amenities), FoodStop (stopID, name, highway, cuisine, rating). Relationships: User POSTS Trip (1:N), User SENDS Request (1:N), Trip HAS Request (1:N).",
      },
      {
        id: "5.6",
        title: "Input and Output Design",
        pages: "35",
        content:
          "Input Forms: Trip Search (origin, destination, date), Post Trip (route, vehicle, seats, fare, payment preference), User Registration (name, username, phone, password), Document Upload (ID proof image). Output Screens: Trip Listing Cards, Trip Detail View, Profile Page with stats and travel history, Dashboard with request management.",
      },
      {
        id: "5.7",
        title: "Screen Shots",
        pages: "36–40",
        content:
          "Key screens documented: (1) Home Page with search and popular routes. (2) Login/Signup with split-panel design. (3) Browse Trips with filters. (4) Trip Detail with join button and food stops. (5) User Profile with gradient hero and travel stats. (6) Dashboard with dark mode. (7) Homestays directory. (8) Safety Tips page. (9) Community page. (10) Admin document review panel.",
      },
      {
        id: "5.8",
        title: "Source Code",
        pages: "41–45",
        content:
          "Source code is organized into: /src/backend/ (Motoko canister files), /src/frontend/src/pages/ (React page components), /src/frontend/src/components/ (reusable UI components). Key files: main.mo (backend actor), App.tsx (routing), HomePage.tsx, TripsPage.tsx, ProfilePage.tsx, DashboardPage.tsx.",
      },
    ],
  },
  {
    number: "6",
    title: "SYSTEM TESTING",
    pages: "46–49",
    sections: [
      {
        id: "6.1",
        title: "System Testing",
        pages: "47",
        content:
          "System testing was performed across all modules to ensure functional correctness, performance, and security. Testing was conducted on Chrome, Firefox, and Safari browsers across desktop and mobile viewports.",
      },
      { id: "6.2", title: "Test Plan", pages: "47", content: "" },
      {
        id: "6.2.1",
        title: "Unit Testing",
        pages: "47",
        content:
          "Individual components tested: Search bar input validation, Trip card rendering, Form submission logic (Post Trip, Register), Profile stats calculation, Dark mode toggle persistence.",
      },
      {
        id: "6.2.2",
        title: "Integration Testing",
        pages: "48",
        content:
          "End-to-end flows tested: User registration → login → post trip → receive join request → approve. Search trip → view detail → send join request. Dashboard document upload → admin review → verification badge.",
      },
      {
        id: "6.2.3",
        title: "Validation Testing",
        pages: "48",
        content:
          "Form validation tested: Empty field submission blocked. Invalid phone number format rejected. Date picker prevents past dates. Seat count limited to vehicle capacity. UPI ID format validated.",
      },
      {
        id: "6.2.4",
        title: "White Box Testing",
        pages: "48",
        content:
          "Backend Motoko functions tested for: Correct trip storage and retrieval. User authentication flow. Join request state machine (pending → approved/rejected). Document verification status updates.",
      },
      {
        id: "6.2.5",
        title: "Output / User Acceptance Testing",
        pages: "48–49",
        content:
          "UAT conducted with 5 test users from Northeast India. Feedback incorporated: Added Kohima and Dimapur to city list. Improved mobile layout for trip cards. Added emergency contacts (112, 181, 1363) to safety page. Enhanced profile section with travel style tags.",
      },
    ],
  },
  {
    number: "7",
    title: "SYSTEM IMPLEMENTATION",
    pages: "50–52",
    sections: [
      {
        id: "7.1",
        title: "Implementation",
        pages: "51",
        content:
          "Travel Together was implemented in phases: Phase 1 – Core backend (user and trip management). Phase 2 – Frontend UI (home, browse, post trip). Phase 3 – Profile and dashboard features. Phase 4 – Expanded pages (homestays, food stops, safety, community). Phase 5 – Authentication enhancement (username/password + dark mode). The platform is deployed on the Internet Computer mainnet.",
      },
      {
        id: "7.2",
        title: "Maintenance",
        pages: "52",
        content:
          "Post-deployment maintenance plan: (1) Regular content updates for homestay and food stop listings. (2) City list expansion based on user demand. (3) Performance monitoring via ICP dashboard. (4) User feedback collection through community page. (5) Security patches as ICP SDK updates are released.",
      },
    ],
  },
  {
    number: "8",
    title: "CONCLUSION AND FUTURE ENHANCEMENT",
    pages: "54–55",
    sections: [
      {
        id: "8.1",
        title: "Conclusion",
        pages: "55",
        content:
          "Travel Together successfully addresses the need for a dedicated ride-sharing platform for Indian solo travelers. By leveraging the Internet Computer blockchain, the platform provides a secure, cost-effective, and community-driven solution. The platform empowers travelers to reduce costs, stay safe, and connect with fellow travelers across India.",
      },
      {
        id: "8.2",
        title: "Future Enhancements",
        pages: "55",
        content:
          "Planned future enhancements: (1) Real-time chat between matched travelers. (2) GPS route tracking and live trip sharing. (3) In-app payment integration for fare settlement. (4) Mobile app (PWA) for offline access. (5) AI-based trip matching recommendations. (6) Multilingual support (Hindi, Bengali, Meitei). (7) Carbon footprint calculator per shared trip.",
      },
    ],
  },
];

export function ProjectReportPage() {
  const [activeChapter, setActiveChapter] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [view, setView] = useState<"toc" | "content">("toc");

  const allSections = chapters.flatMap((c) => c.sections);

  function openSection(sectionId: string) {
    setActiveSection(sectionId);
    setView("content");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const currentSection = allSections.find((s) => s.id === activeSection);
  const currentChapter = chapters.find((c) =>
    c.sections.some((s) => s.id === activeSection),
  );

  return (
    <div className="min-h-screen bg-gray-50 print:bg-white">
      {/* Header */}
      <div className="bg-white border-b shadow-sm print:shadow-none">
        <div className="max-w-4xl mx-auto px-6 py-6 text-center">
          <p className="text-sm text-gray-500 uppercase tracking-widest mb-1">
            College Project Report
          </p>
          <h1 className="text-3xl font-bold text-gray-900 mb-1">
            Travel Together
          </h1>
          <p className="text-gray-600 italic">
            A Ride-Sharing Companion Portal for Solo Travelers in India
          </p>
          <div className="mt-4 flex justify-center gap-3">
            <button
              type="button"
              data-ocid="report.toc_button"
              onClick={() => setView("toc")}
              className={`px-4 py-1.5 rounded text-sm font-medium border transition ${
                view === "toc"
                  ? "bg-gray-900 text-white border-gray-900"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
              }`}
            >
              Table of Contents
            </button>
            <button
              type="button"
              data-ocid="report.content_button"
              onClick={() => setView("content")}
              className={`px-4 py-1.5 rounded text-sm font-medium border transition ${
                view === "content"
                  ? "bg-gray-900 text-white border-gray-900"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
              }`}
            >
              Full Content
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8">
        {view === "toc" ? (
          /* TABLE OF CONTENTS */
          <div className="bg-white shadow-sm rounded-lg overflow-hidden print:shadow-none">
            <div className="px-8 py-6 border-b bg-gray-50">
              <h2 className="text-xl font-bold text-center text-gray-900 underline tracking-wide">
                CONTENTS
              </h2>
              <div className="flex justify-between mt-4 text-xs font-semibold uppercase tracking-widest text-gray-500">
                <span className="w-12">CHAPTER</span>
                <span className="flex-1 pl-8">TITLE</span>
                <span className="w-16 text-right">PAGES</span>
              </div>
            </div>
            <div className="divide-y">
              {chapters.map((chapter) => (
                <div key={chapter.number} className="px-8 py-4">
                  {/* Chapter row */}
                  <div className="flex items-baseline gap-4 mb-3">
                    <span className="w-8 text-sm font-bold text-gray-900 shrink-0">
                      {chapter.number}
                    </span>
                    <button
                      type="button"
                      data-ocid={`report.chapter_${chapter.number}.button`}
                      onClick={() =>
                        setActiveChapter(
                          activeChapter === chapter.number
                            ? null
                            : chapter.number,
                        )
                      }
                      className="flex-1 text-left font-bold text-gray-900 hover:text-blue-700 transition text-sm uppercase tracking-wide"
                    >
                      {chapter.title}
                    </button>
                    <span className="w-16 text-right text-sm text-gray-600 shrink-0">
                      {chapter.pages}
                    </span>
                  </div>
                  {/* Sections */}
                  {chapter.sections
                    .filter((s) => s.content !== "")
                    .map((section) => (
                      <div
                        key={section.id}
                        className="flex items-baseline gap-4 py-0.5 ml-4"
                      >
                        <span className="w-8 shrink-0" />
                        <button
                          type="button"
                          data-ocid={`report.section_${section.id.replace(/\./g, "_")}.link`}
                          onClick={() => openSection(section.id)}
                          className="flex-1 text-left text-sm text-gray-700 hover:text-blue-600 hover:underline transition"
                        >
                          {section.id} &nbsp; {section.title}
                        </button>
                        <span className="w-16 text-right text-sm text-gray-500 shrink-0">
                          {section.pages}
                        </span>
                      </div>
                    ))}
                </div>
              ))}
              {/* Bibliography */}
              <div className="px-8 py-4">
                <div className="flex items-baseline gap-4 mb-1">
                  <span className="w-8 shrink-0" />
                  <span className="flex-1 font-bold text-gray-900 text-sm uppercase tracking-wide">
                    Bibliography and References
                  </span>
                  <span className="w-16 text-right text-sm text-gray-600">
                    56
                  </span>
                </div>
                <div className="flex items-baseline gap-4 py-0.5 ml-4">
                  <span className="w-8 shrink-0" />
                  <span className="flex-1 text-sm text-gray-700">
                    Online Reference
                  </span>
                  <span className="w-16 text-right text-sm text-gray-500">
                    57
                  </span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* FULL CONTENT */
          <div className="space-y-10">
            {currentSection && view === "content" && activeSection ? (
              /* Single section view */
              <div>
                <button
                  type="button"
                  data-ocid="report.back_button"
                  onClick={() => setView("toc")}
                  className="mb-6 text-sm text-blue-600 hover:underline flex items-center gap-1"
                >
                  ← Back to Table of Contents
                </button>
                <div className="bg-white shadow-sm rounded-lg px-8 py-8">
                  <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">
                    Chapter {currentChapter?.number} — {currentChapter?.title}
                  </p>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    {currentSection.id}. {currentSection.title}
                  </h2>
                  <p className="text-gray-700 leading-relaxed text-base whitespace-pre-line">
                    {currentSection.content}
                  </p>
                </div>
                <div className="mt-6 flex justify-between">
                  {(() => {
                    const idx = allSections.findIndex(
                      (s) => s.id === activeSection,
                    );
                    const prevSection = allSections
                      .slice(0, idx)
                      .reverse()
                      .find((s) => s.content);
                    const nextSection = allSections
                      .slice(idx + 1)
                      .find((s) => s.content);
                    return (
                      <>
                        <button
                          type="button"
                          data-ocid="report.prev_button"
                          onClick={() =>
                            prevSection && openSection(prevSection.id)
                          }
                          disabled={!prevSection}
                          className="px-4 py-2 text-sm border rounded hover:bg-gray-50 disabled:opacity-30 transition"
                        >
                          ← Previous
                        </button>
                        <button
                          type="button"
                          data-ocid="report.next_button"
                          onClick={() =>
                            nextSection && openSection(nextSection.id)
                          }
                          disabled={!nextSection}
                          className="px-4 py-2 text-sm border rounded hover:bg-gray-50 disabled:opacity-30 transition"
                        >
                          Next →
                        </button>
                      </>
                    );
                  })()}
                </div>
              </div>
            ) : (
              /* All content view */
              chapters.map((chapter) => (
                <div
                  key={chapter.number}
                  className="bg-white shadow-sm rounded-lg overflow-hidden"
                >
                  <div className="bg-gray-900 text-white px-8 py-4">
                    <h2 className="font-bold text-lg tracking-wide">
                      Chapter {chapter.number}: {chapter.title}
                      <span className="ml-3 text-sm font-normal text-gray-400">
                        pp. {chapter.pages}
                      </span>
                    </h2>
                  </div>
                  <div className="divide-y">
                    {chapter.sections
                      .filter((s) => s.content)
                      .map((section) => (
                        <div key={section.id} className="px-8 py-5">
                          <h3 className="font-semibold text-gray-900 mb-2">
                            {section.id}. {section.title}
                            <span className="ml-2 text-xs text-gray-400 font-normal">
                              p. {section.pages}
                            </span>
                          </h3>
                          <p className="text-gray-700 text-sm leading-relaxed">
                            {section.content}
                          </p>
                        </div>
                      ))}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Bibliography */}
        {view === "content" && !activeSection && (
          <div className="mt-10 bg-white shadow-sm rounded-lg overflow-hidden">
            <div className="bg-gray-900 text-white px-8 py-4">
              <h2 className="font-bold text-lg tracking-wide">
                Bibliography and References
              </h2>
            </div>
            <div className="px-8 py-6">
              <h3 className="font-semibold text-gray-900 mb-3">
                Online References
              </h3>
              <ol className="list-decimal pl-5 space-y-2 text-sm text-gray-700">
                <li>
                  Internet Computer Protocol — https://internetcomputer.org
                </li>
                <li>
                  Motoko Programming Language Guide —
                  https://internetcomputer.org/docs/motoko
                </li>
                <li>React Official Documentation — https://react.dev</li>
                <li>Tailwind CSS Documentation — https://tailwindcss.com</li>
                <li>BlaBlaCar Platform Analysis — https://www.blablacar.in</li>
                <li>India Road Safety Statistics — https://morth.nic.in</li>
                <li>
                  Northeast India Tourism Data — https://incredibleindia.org
                </li>
              </ol>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
