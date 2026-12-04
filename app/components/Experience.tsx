import type { ReactNode } from "react";

// Experience section (#experience), ported from the Experience block of
// docs/design/mockup-c-ink.html. Facts come from the resume; keep roles
// newest first. Only the standout numbers get the <Metric> underline.

type Job = {
  company: string;
  role: string;
  when: string;
  place: string;
  story: ReactNode[]; // short summary, always visible
  details: { heading: string; items: string[] }[]; // behind "Read more"
  stack: string[];
};

// Key number: brighter, semibold, thin vermilion underline.
function Metric({ children }: { children: ReactNode }) {
  return (
    <span className="font-semibold text-washi shadow-[inset_0_-2px_0_rgb(226_69_47/0.7)]">
      {children}
    </span>
  );
}

const jobs: Job[] = [
  {
    company: "Fidelity Investments",
    role: "Associate Software Engineer",
    when: "Aug 2026 – Present",
    place: "Boston, MA",
    story: [
      <>
        Selected for a rotational engineering team delivering strategic
        initiatives ranked among Fidelity&rsquo;s <Metric>top 25 priorities</Metric>.
        Developing an event-driven reconciliation framework that checks, event
        by event and in real time, that data landing in SingleStore matches
        its source.
      </>,
      <>
        Built a proof-of-concept environment combining Kafka event streaming,
        trade-processing business logic, SingleStore Pipelines and a SingleStore
        database to demonstrate ingestion and processing end to end.
      </>,
    ],
    details: [
      {
        heading: "Business need",
        items: [
          "Fidelity is moving data into SingleStore for faster reads and data analytics.",
          "That data arrives as Kafka events, and events can fail to arrive, carry wrong information, or arrive out of order. Any of those lets the target quietly drift from its source.",
          "The reconciliation framework catches that drift as it happens, and every mismatch is logged.",
        ],
      },
      {
        heading: "How it works",
        items: [
          "Source-agnostic by design: the source can be any system (usually a database), and the target is SingleStore.",
          "Real time and per event: as each event flows through, the framework compares source and target using record counts and hashes.",
          "Every mismatch is logged, so data-integrity issues are visible and traceable.",
        ],
      },
      {
        heading: "My work",
        items: [
          "Building the reconciliation framework in Spring Boot with Maven.",
          "Created the proof-of-concept environment integrating Kafka event streaming, trade-processing business logic, SingleStore Pipelines and a SingleStore database, to demonstrate the whole flow end to end.",
        ],
      },
    ],
    stack: ["Spring Boot", "Maven", "Kafka", "SingleStore", "Event-driven architecture"],
  },
  {
    company: "Fidelity Investments",
    role: "Software Engineering Intern",
    when: "Jun – Aug 2025",
    place: "Boston, MA",
    story: [
      <>
        Led development of the &ldquo;Saved Orders&rdquo; feature serving{" "}
        <Metric>10M+ users</Metric>: customers build an order ahead of time and
        send it whenever they&rsquo;re ready. It shipped to production and is
        live today.
      </>,
      <>
        Built in Kotlin and Java with Clean Architecture and MVVM, integrating
        GraphQL and REST APIs.
      </>,
    ],
    details: [
      {
        heading: "Business need",
        items: [
          "Saved Orders lets customers set up an order ahead of time, save it, and send it whenever they choose.",
        ],
      },
      {
        heading: "What I built",
        items: [
          "I was handed the Saved Orders concept and implemented it on Android, through to a production release.",
          "Clean Architecture with MVVM and a modular structure, keeping the UI, business logic and data layers separate.",
          "Integrated GraphQL and REST APIs, handled Android lifecycle management, and wrote comprehensive unit tests to reduce defects.",
        ],
      },
      {
        heading: "Team and delivery",
        items: [
          "Worked closely with the iOS side of the team to deliver the feature together.",
          "Presented in front of the company.",
          "Daily standups, code reviews and Agile sprints, with Git workflows and CI/CD pipelines for automated testing and production-ready releases.",
        ],
      },
    ],
    stack: ["Kotlin", "Java", "Android", "MVVM", "GraphQL", "REST"],
  },
  {
    company: "Decodables",
    role: "Fullstack Software Engineer",
    when: "Oct 2024 – May 2025",
    place: "Remote",
    story: [
      <>
        A startup making reading material for dyslexic kids, used by their
        teachers. Built a closed-loop agentic LLM pipeline (GPT-4) that writes
        dyslexia-tailored stories, scores their decodability and self-corrects
        until it clears a <Metric>92%</Metric> threshold.
      </>,
      <>
        Built an NLP engine in Python and NLTK that codifies phonics and
        syllable-type rules to score readability across a 10,000+ word corpus,
        reaching 90–100% accuracy against dyslexia accessibility standards.
      </>,
    ],
    details: [
      {
        heading: "Business need",
        items: [
          "Decodable text is built from specific phonics patterns and syllable types, which makes it readable for kids with dyslexia.",
          "Decodables generates that text, illustrated and read aloud, for teachers to use with their students.",
        ],
      },
      {
        heading: "How it works",
        items: [
          "The rule engine, built on NLTK, scores text against an extensive set of decodability rules based on phonics and syllable types.",
          "The agentic pipeline generates a story, the engine scores it, and the model rewrites it with targeted feedback until it passes, combining targeted prompt engineering with automated evaluation and self-correction.",
          "Multimodal AI: image generation and editing to illustrate stories, and text-to-speech for read-aloud support.",
        ],
      },
      {
        heading: "Shipped",
        items: [
          "Delivered in a FastAPI + Firebase product used by real teachers and students.",
        ],
      },
    ],
    stack: ["Python", "NLTK", "GPT-4", "FastAPI", "Firebase", "Prompt engineering"],
  },
  {
    company: "Exsilio Solutions",
    role: "Software Engineer & Tech Consultant Intern",
    when: "May – Aug 2023",
    place: "Remote",
    story: [
      <>
        Built and deployed cross-platform software installers for a client
        across Mac (arm64, x86_64 and Universal) and Windows, reducing
        installation failures.
      </>,
    ],
    details: [
      {
        heading: "What I built",
        items: [
          "Mac installers for Apple Silicon (arm64), Intel (x86_64), and Universal builds that run on both.",
          "Windows installers alongside them, for seamless compatibility across platforms.",
        ],
      },
    ],
    stack: ["macOS", "Windows", "Installers"],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="exp-title"
      className="border-t border-line py-20 sm:pt-28 sm:pb-32"
    >
      <div className="mx-auto max-w-[1080px] px-4 sm:px-8">
        <div className="mb-9 grid grid-cols-[1fr_auto] items-end gap-6 sm:mb-14">
          <h2
            id="exp-title"
            className="font-pixel text-[clamp(44px,7vw,72px)] leading-[0.9] font-normal"
          >
            <span className="mb-2.5 block text-[22px] tracking-[0.1em] text-sakura">
              01 /
            </span>
            Experience
          </h2>
          <p
            aria-hidden="true"
            className="text-[15px] tracking-[0.5em] text-mist opacity-75 [writing-mode:vertical-rl] [font-family:'Hiragino_Mincho_ProN','Yu_Mincho',serif]"
          >
            経歴
          </p>
        </div>

        <ol>
          {jobs.map((job) => (
            <li
              key={`${job.company}-${job.role}`}
              className="group grid grid-cols-1 gap-3 border-t border-line py-7 last:border-b md:grid-cols-[200px_1fr] md:gap-10 md:py-9"
            >
              <p className="font-pixel text-[21px] leading-[1.2] text-mist">
                {job.when}
                <span className="opacity-90 before:content-['·_'] ml-2.5 md:ml-0 md:mt-1 md:block md:before:content-none">
                  {job.place}
                </span>
              </p>
              <div className="min-w-0">
                <h3 className="font-pixel text-[34px] leading-none font-normal transition-colors group-hover:text-sakura-lt">
                  {job.company}
                  <span className="mt-2.5 block font-sans text-[15px] font-medium tracking-[0.01em] text-sakura">
                    {job.role}
                  </span>
                </h3>
                {job.story.map((line, i) => (
                  <p
                    key={i}
                    className="mt-3.5 max-w-[40rem] text-washi/90"
                  >
                    {line}
                  </p>
                ))}
                <ul aria-label="Stack" className="mt-[18px] flex flex-wrap gap-2">
                  {job.stack.map((tech) => (
                    <li
                      key={tech}
                      className="border border-line bg-ink-raised px-2.5 pt-1.5 pb-[5px] font-pixel text-lg leading-none text-mist"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
                <details className="group/details mt-5 max-w-[40rem] border-t border-line pt-4">
                  <summary className="flex w-fit cursor-pointer list-none items-center gap-2 font-pixel text-xl leading-none text-washi transition-colors hover:text-sakura focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-sakura [&::-webkit-details-marker]:hidden">
                    <span
                      aria-hidden="true"
                      className="inline-block text-vermilion transition-transform group-open/details:rotate-90"
                    >
                      &#9656;
                    </span>
                    <span className="group-open/details:hidden">Read more</span>
                    <span className="hidden group-open/details:inline">Show less</span>
                    <span className="sr-only">
                      {" "}
                      about {job.role} at {job.company}
                    </span>
                  </summary>
                  <div className="mt-5 space-y-5">
                    {job.details.map((block) => (
                      <div key={block.heading}>
                        <p className="m-0 font-pixel text-lg leading-none tracking-[0.1em] text-mist uppercase">
                          {block.heading}
                        </p>
                        <ul className="mt-2 mb-0 list-none space-y-2 p-0 text-[15px] text-washi/90">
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
                </details>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
