// Projects section (#projects): a featured "how I build with AI agents" story,
// then expandable project cards (problem -> what was built, with a native
// <details> "Read more" holding the full write-up), and a GitHub link.
// Styling extends docs/design/mockup-c-ink.html (section head, hairline
// borders, ink-raised surfaces, pixel stack chips).

type Project = {
  name: string;
  context: string; // where/when/who, e.g. "Fidelity LEAP program · team project"
  problem: string;
  built: string; // short summary shown on the card face
  stack: string[];
  result?: string; // headline number, underlined like the mockup's .metric
  featured?: boolean; // spans the full grid width on md+
  links?: { label: string; href: string }[];
  details: { heading: string; items: string[] }[]; // the "Read more" write-up
};

const projects: Project[] = [
  {
    name: "MarketHive",
    context: "Fidelity LEAP program · team project · 2026",
    problem:
      "A full-stack equities trading platform, built and shipped to production during Fidelity's LEAP program.",
    built:
      "Clients place trades and track portfolios, analysts and admins get their own dashboards, and order status streams live to the browser. I owned the production deployment on AWS end to end.",
    stack: ["Angular", "TypeScript", "Java 21", "Spring Boot", "PostgreSQL", "Kafka", "AWS", "Jenkins"],
    featured: true,
    links: [
      { label: "Backend repo", href: "https://github.com/ShadiSoufan44/ceo-trading-platform-backend" },
      { label: "Frontend repo", href: "https://github.com/minagark/ceo-trading-platform" },
    ],
    details: [
      {
        heading: "How it works",
        items: [
          "An Angular single-page app talks to a Spring Boot REST API (Java 21) built in layers: controllers, services, repositories, with DTOs at the API boundary so database entities never leak over HTTP.",
          "Orders are processed through Kafka consumers, and status changes are pushed to the browser over WebSockets (STOMP), so a trade updates on screen as it fills instead of the client polling.",
          "PostgreSQL holds users, portfolios, orders and market data. The schema is code: versioned Flyway migrations, including indexes for the analyst reporting queries.",
          "Three roles (Client, Analyst, Admin) each get their own views, protected by stateless JWT authentication with refresh tokens and Spring Security role checks.",
        ],
      },
      {
        heading: "Production deployment (I owned this)",
        items: [
          "Deployed the containerized Spring Boot API on an EC2 instance.",
          "Hosted the Angular build on S3 behind a CloudFront CDN, served on a custom domain through DNS.",
          "Ran PostgreSQL and Kafka on Lightsail instances, connected to the EC2 VPC through VPC peering so database and broker traffic stays on private networking.",
          "Pointed the app's config at the AWS-hosted Kafka and Postgres and exposed Spring Actuator health endpoints. The platform was fully live.",
          "Set up the Jenkins CI/CD pipeline with its first SonarQube static-analysis stage, which teammates then extended.",
        ],
      },
      {
        heading: "Features I built",
        items: [
          "Live order-status updates end to end: the backend WebSocket notifier and the Angular service that subscribes to it.",
          "The Client, Analyst and Admin role model (JPA single-table inheritance) and the services behind each role.",
          "The initial schema and user foundation, and the OpenAPI contract the frontend and backend teams built against.",
          "Angular screens: the trade screen and trade confirmation, portfolio and holdings views with market data, account loading, and the frontend API service layer. I also did the migration to Angular Material.",
        ],
      },
    ],
  },
  {
    name: "Personal Cloud Storage",
    context: "Personal project · solo · 2026",
    problem: "Self-hosted storage for my photos and files, reachable from my phone anywhere without opening my home network to the internet.",
    built:
      "A Node.js photo server running on my own PC and a SwiftUI iOS app that pairs with it by QR code, with multi-device networking secured over Tailscale.",
    stack: ["Node.js", "Express", "SwiftUI", "Tailscale", "sharp"],
    details: [
      {
        heading: "Server",
        items: [
          "A custom Express REST API for albums and photos: create, rename and delete albums, edit album metadata, upload photos and videos, serve originals, and delete files.",
          "A photo-processing pipeline: thumbnails are generated on demand at the requested width with sharp and cached on disk, and EXIF capture dates are extracted with exifr.",
          "Storage is one folder per album with a metadata.json sidecar, so the files stay readable without the app.",
          "Runs as a Windows Service (via NSSM), so it starts at boot without anyone logging in.",
        ],
      },
      {
        heading: "Networking and security",
        items: [
          "Reachable on home Wi-Fi directly and from anywhere over Tailscale, a private WireGuard mesh. No port forwarding and no public internet exposure.",
          "An API-key check stays on as defense in depth, even though the Tailscale tunnel is already authenticated and encrypted.",
        ],
      },
      {
        heading: "iOS app",
        items: [
          "SwiftUI app that pairs with the server by scanning a QR code the server prints (host and key), with manual entry as a fallback.",
          "Credentials are stored in the iOS Keychain. The networking layer is unit-tested against a mocked URL protocol, alongside tests for pairing and Keychain storage.",
        ],
      },
    ],
  },
  {
    name: "SwipeMe",
    context: "Hack the Heights 2025 · built with a teammate",
    problem:
      "Students with spare dining-hall meal swipes and students who need one had no easy way to find each other.",
    built:
      "A SwiftUI iOS marketplace that matches swipe givers with swipe seekers by dining hall, with a feed that updates in real time. Built over the hackathon weekend.",
    stack: ["SwiftUI", "Firebase", "Firestore"],
    links: [{ label: "Repo", href: "https://github.com/ichiu03/SwipeMe" }],
    details: [
      {
        heading: "How it works",
        items: [
          "A student posts as a giver or a seeker, picks the dining halls that work for them (Addies, Eagle's Nest, Lower Live, Mac, The Rat), and adds a grade and major.",
          "The feed is backed by Cloud Firestore snapshot listeners, so new posts and accepted posts appear for everyone live, without refreshing.",
          "Accepting a post matches the two students. A Matches tab then shows who you matched with and how to reach them, so the swipe can happen in person.",
        ],
      },
      {
        heading: "Architecture",
        items: [
          "MVVM in SwiftUI: Codable models mapped straight to Firestore documents, with view models that own the create, accept, fetch and delete operations.",
        ],
      },
    ],
  },
  {
    name: "ASL Alphabet Classification",
    context: "Machine Learning course · team of four",
    problem: "Classifying American Sign Language alphabet signs from images, and seeing what the model is actually looking at.",
    built:
      "A recognition pipeline in PyTorch and scikit-learn that compares four model families on two datasets, with Grad-CAM for interpretability.",
    stack: ["PyTorch", "scikit-learn", "Python"],
    result: "99% test accuracy",
    links: [{ label: "Repo and paper", href: "https://github.com/ichiu03/ASL_MLGroupProject" }],
    details: [
      {
        heading: "Approach",
        items: [
          "Trained and compared logistic regression, a random forest, a convolutional neural network, and an SVM trained on CNN feature embeddings, ranked by cross-validated out-of-sample error.",
          "Used two datasets: one low-variance, and one rich and diverse to reflect real-world photos, testing how well each model generalizes beyond the images it was trained on.",
          "Augmented images with random mirroring, discoloration and other transforms to raise data variance and help the models generalize.",
          "Applied Grad-CAM to see which parts of each image drove a prediction.",
        ],
      },
    ],
  },
  {
    name: "All Abroad",
    context: "Personal project · iOS",
    problem: "An anonymous way for travelers in European cities to find and talk to each other.",
    built:
      "An anonymous social media platform for travelers, built in Xcode with SwiftUI and full Firebase integration.",
    stack: ["SwiftUI", "Firebase"],
    details: [
      {
        heading: "What I built",
        items: [
          "A SwiftUI iOS app where travelers post and talk anonymously, organized around European cities.",
          "Full Firebase integration: Firebase Authentication for accounts and Cloud Functions for server-side logic.",
        ],
      },
    ],
  },
  {
    name: "bed-head",
    context: "My first personal project · 2024",
    problem: "An alarm clock with a social twist: when it goes off, it sends you straight to the camera for a just-woke-up photo.",
    built:
      "A SwiftUI alarm-clock app that, when an alarm goes off, opens a full-screen front-camera capture. The friends feed was planned but not built.",
    stack: ["Swift", "SwiftUI", "AVFoundation", "UserNotifications"],
    details: [
      {
        heading: "What I built",
        items: [
          "Alarm scheduling with calendar-based local notifications, custom alarm sounds, and an optional repeat for the next day.",
          "Notification categories and actions that route a fired alarm straight into a full-screen camera screen.",
          "A full-screen camera, adapted from an open-source AVFoundation camera service and changed to open on the front camera.",
          "A sound picker for alarm tones, with Firebase configured for the planned social side.",
        ],
      },
    ],
  },
  {
    name: "DNS Server",
    context: "Computer Networks course",
    problem: "Translating domain names to addresses reliably, under real-world network conditions.",
    built:
      "A custom DNS server in Java with full query resolution, caching, and dynamic record management.",
    stack: ["Java", "Networking"],
    details: [
      {
        heading: "What I built",
        items: [
          "Full query resolution for incoming domain-name lookups.",
          "Caching for repeat lookups.",
          "Dynamic record management.",
          "Built to keep translating domain names reliably under real-world network conditions.",
        ],
      },
    ],
  },
  {
    name: "MLFQ Scheduler in xv6",
    context: "Operating Systems course",
    problem: "Round-robin alone treats every process the same. A multi-level feedback queue favors short, interactive work over long CPU-bound jobs.",
    built:
      "A multi-level feedback queue scheduler in the xv6 teaching kernel, written in C.",
    stack: ["C", "xv6", "OS kernels"],
    details: [
      {
        heading: "What I built",
        items: [
          "Four priority levels.",
          "Dynamic priority demotion.",
          "Time-quantum management and preemption.",
          "Round-robin scheduling within each priority level.",
        ],
      },
    ],
  },
];

const agentRoles = ["Implementer", "Tester", "Reviewer"];

function Chips({ items, label = "Stack" }: { items: string[]; label?: string }) {
  return (
    <ul className="mt-5 flex list-none flex-wrap gap-2 p-0" aria-label={label}>
      {items.map((item) => (
        <li
          key={item}
          className="border border-line bg-ink-raised px-2.5 pt-1.5 pb-[5px] font-pixel text-lg leading-none text-mist"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="m-0 font-pixel text-lg leading-none tracking-[0.1em] text-mist uppercase">
      {children}
    </p>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <li
      className={`group flex flex-col border border-line p-5 transition-colors hover:border-sakura-dk sm:p-6 ${
        project.featured ? "md:col-span-2" : ""
      }`}
    >
      <h3 className="m-0 font-pixel text-[30px] leading-none font-normal transition-colors group-hover:text-sakura-lt">
        {project.name}
      </h3>
      <p className="mt-2 mb-0 font-pixel text-lg leading-none text-sakura">{project.context}</p>
      <div className="mt-4">
        <Label>Problem</Label>
        <p className="mt-2 mb-0 text-[15px] text-mist">{project.problem}</p>
      </div>
      <div className="mt-4">
        <Label>Built</Label>
        <p className="mt-2 mb-0 text-[15px] opacity-90">
          {project.built}
          {project.result && (
            <>
              {" "}
              Reached{" "}
              <span className="font-semibold shadow-[inset_0_-2px_0_rgba(226,69,47,0.7)]">
                {project.result}
              </span>
              .
            </>
          )}
        </p>
      </div>
      <Chips items={project.stack} />

      <details className="group/details mt-5 border-t border-line pt-4">
        <summary className="flex w-fit cursor-pointer list-none items-center gap-2 font-pixel text-xl leading-none text-washi transition-colors hover:text-sakura focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-sakura [&::-webkit-details-marker]:hidden">
          <span
            aria-hidden="true"
            className="inline-block text-vermilion transition-transform group-open/details:rotate-90"
          >
            &#9656;
          </span>
          <span className="group-open/details:hidden">Read more</span>
          <span className="hidden group-open/details:inline">Show less</span>
          <span className="sr-only"> about {project.name}</span>
        </summary>
        <div className={project.featured ? "mt-5 grid gap-6 md:grid-cols-3" : "mt-5 space-y-5"}>
          {project.details.map((block) => (
            <div key={block.heading}>
              <Label>{block.heading}</Label>
              <ul className="mt-2 mb-0 list-none space-y-2 p-0 text-[15px] opacity-90">
                {block.items.map((item) => (
                  <li key={item} className="relative pl-4">
                    <span aria-hidden="true" className="absolute left-0 text-sakura-dk">
                      &middot;
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {project.links && (
          <ul className="mt-5 flex list-none flex-wrap gap-x-5 gap-y-2 p-0">
            {project.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-pixel text-lg leading-none text-sakura underline-offset-4 hover:underline"
                >
                  {link.label} &rarr;
                </a>
              </li>
            ))}
          </ul>
        )}
      </details>
    </li>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="border-t border-line pt-20 pb-24 sm:pt-28 sm:pb-32"
    >
      <div className="mx-auto max-w-[1080px] px-4 sm:px-8">
        <div className="mb-9 grid grid-cols-[1fr_auto] items-end gap-6 sm:mb-14">
          <h2
            id="projects-title"
            className="m-0 font-pixel text-[clamp(44px,7vw,72px)] leading-[0.9] font-normal"
          >
            <span className="mb-2.5 block text-[22px] tracking-[0.1em] text-sakura">02 /</span>
            Projects
          </h2>
          <p
            aria-hidden="true"
            className="m-0 font-['Hiragino_Mincho_ProN','Yu_Mincho',serif] text-[15px] tracking-[0.5em] text-mist opacity-75 [writing-mode:vertical-rl]"
          >
            制作
          </p>
        </div>

        {/* Featured: how I build with AI agents */}
        <article
          aria-labelledby="agents-title"
          className="border border-line border-l-2 border-l-vermilion bg-ink-raised p-5 sm:p-8"
        >
          <p className="m-0 font-pixel text-[22px] leading-none tracking-[0.08em] text-sakura">
            Featured
          </p>
          <h3
            id="agents-title"
            className="mt-3 mb-0 font-pixel text-[clamp(32px,5vw,44px)] leading-none font-normal"
          >
            How I build with AI agents
          </h3>
          <p className="mt-4 mb-0 max-w-[40rem] text-mist">
            Two ways I use language models as part of how software gets built, not just as a
            feature inside it.
          </p>

          <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-10">
            <div className="border-t border-line pt-6">
              <Label>At Decodables</Label>
              <h4 className="mt-3 mb-0 font-pixel text-[26px] leading-none font-normal">
                A pipeline that checks its own work
              </h4>
              <p className="mt-3 mb-0 opacity-90">
                I built a closed-loop agentic GPT-4 pipeline that generates dyslexia-tailored
                stories, scores each one for decodability, and refines it until it clears a{" "}
                <span className="font-semibold shadow-[inset_0_-2px_0_rgba(226,69,47,0.7)]">
                  92% threshold
                </span>
                . The work was prompt engineering plus automated evaluation and self-correction.
              </p>
              <Chips items={["GPT-4", "Prompt engineering", "Auto-evaluation"]} label="Techniques" />
            </div>

            <div className="border-t border-line pt-6">
              <Label>Day to day</Label>
              <h4 className="mt-3 mb-0 font-pixel text-[26px] leading-none font-normal">
                Claude Code as an orchestrator
              </h4>
              <p className="mt-3 mb-0 opacity-90">
                I align on the vision with one main agent. It plans the work and delegates focused
                tasks to specialized agents with tight context, backed by a markdown wiki the
                agents maintain. This website was built that way.
              </p>

              {/* Small flow: me -> main agent -> specialists, with the shared wiki */}
              <ol
                aria-label="How work flows between agents"
                className="mt-5 flex list-none flex-col gap-2 p-0 font-pixel text-lg leading-none"
              >
                <li className="flex items-center gap-2 text-washi">
                  <span className="text-vermilion" aria-hidden="true">
                    &#9656;
                  </span>
                  Me + main agent: vision and plan
                </li>
                <li className="flex flex-wrap items-center gap-2 pl-5 text-mist">
                  <span aria-hidden="true">&rarr;</span>
                  {agentRoles.map((role) => (
                    <span
                      key={role}
                      className="border border-line bg-ink px-2.5 pt-1.5 pb-[5px] text-mist"
                    >
                      {role}
                    </span>
                  ))}
                </li>
                <li className="flex items-center gap-2 pl-5 text-mist">
                  <span aria-hidden="true">&harr;</span>
                  Shared markdown wiki
                </li>
              </ol>
            </div>
          </div>
        </article>

        {/* Project cards: compact face, full write-up behind "Read more" */}
        <ul className="mt-10 grid list-none items-start gap-4 p-0 sm:mt-12 md:grid-cols-2 md:gap-5">
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </ul>

        <a
          href="https://github.com/ichiu03"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex items-center gap-2.5 border-2 border-line px-[22px] pt-[13px] pb-3 font-pixel text-2xl leading-none text-washi no-underline transition-colors hover:border-sakura hover:text-sakura focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-sakura"
        >
          More on GitHub
          <span className="text-xl" aria-hidden="true">
            &rarr;
          </span>
        </a>
      </div>
    </section>
  );
}
