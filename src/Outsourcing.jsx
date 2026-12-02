
import React, { useState, useRef } from "react";

import {
  ArrowRight,
  ArrowUpRight,
  Users,
  UserRoundCheck,
  Layers3,
  Code2,
  Target,
  MessageSquareText,
  Workflow,
  ShieldCheck,
  Gauge,
  CheckCircle2,
  Handshake,
  ClipboardList,
  Rocket,
  Sparkles,
  ClipboardCheck,
  Zap,
  PiggyBank,
  TrendingUp,
  Network,
  X,
  Plus,
  Server,
  Database,
  Smartphone,
  CheckCheck,
  MessageCircle,
  BarChart3,
  Phone,
  GitBranch,
  ChevronRight,
} from "lucide-react";

import PageHero from "./components/PageHero";
import "./Outsourcing.css";

/* ENGAGEMENT MODELS */

const models = [
  {
    number: "01",
    icon: Users,
    title: "Dedicated development teams",
    text: "Build a consistent team around your product roadmap, priorities, and preferred ways of working.",
    points: [
      "A focused team aligned to your goals",
      "Ongoing collaboration and communication",
      "Capacity that can evolve with your roadmap",
    ],
  },
  {
    number: "02",
    icon: UserRoundCheck,
    title: "Staff augmentation",
    text: "Add specialist skills to your in-house team when a project needs extra expertise or delivery capacity.",
    points: [
      "Extend your existing team",
      "Bring in skills for specific needs",
      "Keep day-to-day direction in your hands",
    ],
  },
  {
    number: "03",
    icon: Layers3,
    title: "Project-based delivery",
    text: "Work toward a clearly defined scope with agreed deliverables, milestones, and a practical delivery plan.",
    points: [
      "A shared view of scope and outcomes",
      "Milestone-led execution",
      "Progress visibility throughout delivery",
    ],
  },
  {
    number: "04",
    icon: Code2,
    title: "End-to-end product development",
    text: "Bring discovery, design, engineering, testing, and release planning together under one coordinated approach.",
    points: [
      "Connected product lifecycle support",
      "Engineering and quality practices",
      "A clear path from idea to release",
    ],
  },
];

/* PROCESS STEPS */

const steps = [
  {
    icon: MessageSquareText,
    title: "Understand the need",
    text: "We learn about your goals, current team, delivery challenges, and the skills or capacity you need.",
  },
  {
    icon: Target,
    title: "Shape the engagement",
    text: "Together, we define the right collaboration model, responsibilities, expectations, and next steps.",
  },
  {
    icon: Workflow,
    title: "Work as one team",
    text: "We align communication, workflows, and delivery checkpoints so everyone stays connected.",
  },
  {
    icon: Gauge,
    title: "Review and improve",
    text: "We review progress, share feedback, and adapt the approach as priorities change.",
  },
];

/* PRINCIPLES */

const principles = [
  {
    icon: Handshake,
    title: "A collaborative approach",
    text: "Work alongside your people, processes, and existing partners—not in a silo.",
  },
  {
    icon: ShieldCheck,
    title: "Quality in the workflow",
    text: "Keep maintainability, testing, and thoughtful engineering part of delivery.",
  },
  {
    icon: ClipboardList,
    title: "Clear communication",
    text: "Agree on ownership, milestones, and progress updates from the start.",
  },
];

/* WHY SOFTWARE OUTSOURCING */

const outsourcingBenefits = [
  {
    icon: ClipboardCheck,
    title: "Own the strategy, offload execution.",
    description:
      "You set the direction. We run the build. Our team owns execution across your project's full lifecycle, from discovery through deployment. You stay focused on priorities and key decisions, not managing sprints or coordinating across functions.",
  },
  {
    icon: Zap,
    title: "Accelerate product delivery.",
    description:
      "Bring experienced engineers and an established delivery approach into your project. Reduce ramp-up time, maintain momentum, and move important product milestones forward with a team focused on execution.",
  },
  {
    icon: PiggyBank,
    title: "Get cost efficiency and quality.",
    description:
      "Access the capabilities your project needs without building every role in-house. Use a practical engagement model while keeping engineering standards, testing, and delivery quality in focus.",
  },
  {
    icon: TrendingUp,
    title: "Scale effortlessly to match scope.",
    description:
      "Adjust your engineering capacity as project requirements change. Add skills when you need them and adapt the team as priorities, timelines, and business goals evolve.",
  },
  {
    icon: Network,
    title: "Get specialized stack and industry expertise.",
    description:
      "Bring in technical experience across relevant technologies and delivery environments. Strengthen your team with specialized capabilities that support your product and business requirements.",
  },
];

/* =========================================
   FAQ CONTENT
========================================= */

const faqs = [
  {
    question: "What custom software development services do you offer?",
    answer:
      "We can discuss web and mobile application development, custom business applications, enterprise software, cloud-based applications and related technology requirements."
  },
  {
    question: "What programming languages and technologies do you support?",
    answer:
      "Our technology landscape includes frontend, backend, mobile, database, cloud and AI technologies. The appropriate stack depends on your project scope and technical requirements."
  },
  {
    question: "How much do software development services cost?",
    answer:
      "Costs depend on project scope, complexity, required skills, timeline and engagement model. Share your requirements so we can discuss the work in context."
  },
  {
    question: "Do you offer support after launch?",
    answer:
      "Ongoing support and maintenance requirements can be discussed as part of the project scope, including application updates, improvements and technical support."
  },
  {
    question: "Can you help with application modernization?",
    answer:
      "We can discuss existing systems, technical challenges and modernization goals to explore suitable application, platform or infrastructure improvements."
  },
  {
    question: "Why should we work with Deploy Optiq IQ?",
    answer:
      "We focus on understanding your business requirements and aligning them with relevant people and technology capabilities. We value clear communication and a collaborative approach."
  },
  {
    question: "What types of AI solutions can you build?",
    answer:
      "We can discuss AI and machine learning applications, generative AI, intelligent automation and AI-assisted workflows based on your business goals and data requirements."
  }
];

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqs.map((faq) => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer,
    },
  })),
};

/* TECHNOLOGY CATEGORIES */


const technologyCategories = [
  {
    title: "FRONTEND",
    technologies: [
      { name: "JavaScript", logo: "javascript" },
      { name: "React", logo: "react" },
      { name: "Vue", logo: "vuedotjs" },
      { name: "Angular", logo: "angular" },
      { name: "TypeScript", logo: "typescript" },
      { name: "Next.js", logo: "nextdotjs" },
    ],
  },
  {
    title: "BACKEND",
    technologies: [
      { name: "Node.js", logo: "nodedotjs" },
      { name: "Java", logo: "java" },
      { name: ".NET", logo: "dotnet" },
      { name: "Go", logo: "go" },
      { name: "PHP", logo: "php" },
      { name: "Ruby", logo: "ruby" },
      { name: "Django", logo: "django" },
      { name: "Laravel", logo: "laravel" },
      { name: "GraphQL", logo: "graphql" },
      { name: "API", logo: "api" },
    ],
  },
  {
    title: "AI & DATA",
    technologies: [
      { name: "AI", logo: "artificial-intelligence" },
      { name: "Generative AI", logo: "googlegemini" },
      { name: "Machine Learning", logo: "python" },
      { name: "Deep Learning", logo: "python" },
      { name: "Data Science", logo: "python" },
      { name: "Big Data", logo: "apachekafka" },
      { name: "Python", logo: "python" },
      { name: "SQL", logo: "mysql" },
    ],
  },
  {
    title: "CLOUD & DEVOPS",
    technologies: [
      { name: "DevOps", logo: "docker" },
      { name: "AWS", logo: "amazonaws" },
      { name: "Azure", logo: "microsoftazure" },
      { name: "Google Cloud", logo: "googlecloud" },
      { name: "Docker", logo: "docker" },
      { name: "Kubernetes", logo: "kubernetes" },
      { name: "CI/CD", logo: "githubactions" },
    ],
  },
  {
    title: "MOBILE",
    technologies: [
      { name: "iOS", logo: "apple" },
      { name: "Android", logo: "android" },
      { name: "React Native", logo: "react" },
      { name: "Flutter", logo: "flutter" },
      { name: "Swift", logo: "swift" },
      { name: "Kotlin", logo: "kotlin" },
    ],
  },
  {
    title: "DATABASES",
    technologies: [
      { name: "MongoDB", logo: "mongodb" },
      { name: "MySQL", logo: "mysql" },
      { name: "PostgreSQL", logo: "postgresql" },
      { name: "Redis", logo: "redis" },
      { name: "Oracle", logo: "oracle" },
    ],
  },
  {
    title: "CRM & ERP",
    technologies: [
      { name: "Salesforce", logo: "salesforce" },
      { name: "HubSpot", logo: "hubspot" },
      { name: "SAP", logo: "sap" },
      { name: "ServiceNow", logo: "servicenow" },
    ],
  },
];

const processItems = [
  {
    title: "Business Alignment",
    icon: Network,
    paragraphs: [
      "We don't just take requirements and execute. With a decade of experience behind them, our teams bring deep technical expertise and critical thinking to every engagement.",
      "Count on us to challenge assumptions and align our work to your actual KPIs. So the work centers on real business outcomes, not completed tickets."
    ]
  },
  {
    title: "Senior Cross-Functional Teams",
    icon: Users,
    paragraphs: [
      "Get access to experienced developers, designers, architects, and QA specialists working together as one coordinated team.",
      "Our cross-functional teams bring the right expertise to every stage of development, helping your project move forward with confidence."
    ]
  },
  {
    title: "Real-Time Collaboration",
    icon: MessageCircle,
    paragraphs: [
      "Stay connected with your development team through clear communication, regular updates, and collaborative workflows.",
      "We prioritize transparency and quick feedback so decisions are made faster and everyone stays aligned with project goals."
    ]
  },
  {
    title: "Enterprise-Grade Security",
    icon: ShieldCheck,
    paragraphs: [
      "Protect your business with security-conscious development practices, controlled access, and careful handling of project information.",
      "We consider security throughout the development lifecycle to help reduce risks and support reliable software delivery."
    ]
  },
  {
    title: "Project Rescue and Recovery",
    icon: BarChart3,
    paragraphs: [
      "Have a delayed project or a product that is not performing as expected? Our engineers can assess the situation and identify the next steps.",
      "We help teams address technical bottlenecks, improve delivery processes, and bring projects back on track."
    ]
  }
];

const teamImages = [
  {
    src: "/images/team-01.png",
    alt: "Software development professional at Deploy Optiq IQ"
  },
  {
    src: "/images/team-02.png",
    alt: "Technology professional in a modern office"
  },
  {
    src: "/images/team-03.png",
    alt: "Software engineering team professional"
  },
  {
    src: "/images/team-04.png",
    alt: "IT professional representing Deploy Optiq IQ"
  },
  {
    src: "/images/team-05.png",
    alt: "Software developer corporate portrait"
  },
  {
    src: "/images/team-06.png",
    alt: "Technology specialist corporate portrait"
  },
  {
    src: "/images/team-07.png",
    alt: "Professional software engineer"
  },
  {
    src: "/images/team-08.png",
    alt: "IT staffing and technology professional"
  },
  {
    src: "/images/team-09.png",
    alt: "Software development professional portrait"
  },
  {
    src: "/images/team-10.png",
    alt: "Technology team professional portrait"
  }
];




/* SECTION HEADING COMPONENT */

function SectionHeading({
  eyebrow,
  title,
  accent,
  text,
  centered = false,
}) {
  return (
    <div className={`out-heading ${centered ? "is-centered" : ""}`}>
      <span className="out-eyebrow">{eyebrow}</span>
      <h2>
        {title} {accent && <em>{accent}</em>}
      </h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export default function Outsourcing() {
  const [activeBenefit, setActiveBenefit] = useState(0);
  const [activeCase, setActiveCase] = useState(0);
  const [activeProcess, setActiveProcess] = useState(0);
  const [openFaq, setOpenFaq] = useState(-1);

  const techTrackRef = useRef(null);

  const scrollTechnologies = (direction) => {
    if (techTrackRef.current) {
      techTrackRef.current.scrollBy({
        left: direction * 280,
        behavior: "smooth",
      });
    }
  };

  return (
    <main className="outsourcing-page">

      {/* 1. OUTSOURCING HERO */}

      <PageHero
        tag="SOFTWARE DEVELOPMENT OUTSOURCING"
        title="Extend your team."
        accent="Expand what’s possible."
        desc="Add engineering capacity and specialist skills with a collaborative development partner. Keep your priorities in focus while delivery capability grows."
        variant="outsourcing"
        primaryText="Let's discuss your needs"
        secondaryText="Explore our services"
        primaryLink="/contact"
        secondaryLink="/services"
        proof="The right people. The right technology. The right direction."
      />

      {/* 2. WHY SOFTWARE OUTSOURCING */}

      <section className="out-why-section">
        <div className="out-why-container">

          <div className="out-why-copy">
            <span className="out-why-eyebrow">
              WHY SOFTWARE OUTSOURCING
            </span>

            <h2>
              Ship critical software
              <br />
              without the execution
              <br />
              overhead<span>.</span>
            </h2>

            <p>
              We've delivered hundreds of end-to-end software
              development projects across industries. 500+
              companies rely on us for proven, predictable
              delivery across the full software lifecycle.
            </p>
          </div>

          <div className="out-why-accordion">
            {outsourcingBenefits.map((item, index) => {
              const Icon = item.icon;
              const isActive = activeBenefit === index;

              return (
                <article
                  className={`out-why-item ${isActive ? "active" : ""}`}
                  key={item.title}
                >
                  <button
                    type="button"
                    className="out-why-trigger"
                    onClick={() =>
                      setActiveBenefit(isActive ? -1 : index)
                    }
                    aria-expanded={isActive}
                  >
                    <Icon className="out-why-icon" size={25} />
                    <span>{item.title}</span>

                    {isActive ? (
                      <X className="out-why-toggle" size={21} />
                    ) : (
                      <Plus className="out-why-toggle" size={21} />
                    )}
                  </button>

                  {isActive && (
                    <div className="out-why-description">
                      <p>{item.description}</p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

        </div>
      </section>

      {/* 3. HOW WE WORK */}

      <section className="out-how-section">
        <div className="out-how-container">

          <div className="out-how-heading">
            <div className="out-how-title">
              <span className="out-how-eyebrow">
                HOW WE WORK
              </span>

              <h2>
                Supply the specs.
                <br />
                We handle the heavy lifting<span>.</span>
              </h2>
            </div>

            <p className="out-how-description">
              Offload a project your team can't prioritize.
              Or bring us in when you don't have the engineering
              bench to ship it yourself. We run the full build,
              from scoping through post-launch support.
            </p>
          </div>

          <div className="out-how-panel">

            <div className="out-how-panel-content">
              <div className="out-how-panel-title">
                <div className="out-dot-grid out-dot-grid-orange">
                  {Array.from({ length: 12 }).map((_, index) => (
                    <span key={index} />
                  ))}
                </div>

                <h3>End-to-End Outsourcing</h3>
              </div>

              <div className="out-how-features">
                <div className="out-how-feature">
                  <h4>Full-Stack Team</h4>
                  <p>
                    We stand up a dedicated cross-functional
                    team specific to your project that owns
                    end-to-end delivery.
                  </p>
                </div>

                <div className="out-how-feature">
                  <h4>Fully Managed</h4>
                  <p>
                    Our team runs day-to-day execution using
                    agile practices. You stay at the strategic
                    level: priorities, feedback, sign off.
                  </p>
                </div>

                <div className="out-how-feature">
                  <h4>Built-in Visibility</h4>
                  <p>
                    We keep you informed with regular status
                    updates, software demos, and milestone
                    reviews along the way.
                  </p>
                </div>
              </div>

              <a href="/contact" className="out-how-button">
                Get Started with Outsourcing
                <ArrowRight size={23} />
              </a>
            </div>

            <div className="out-how-image">
              <img
                src="/images/outsourcing/outsourcing-team.jpg"
                alt="Software development outsourcing team"
                loading="lazy"
              />
            </div>

          </div>
        </div>
      </section>

      {/* 4. ALSO AVAILABLE */}

      <section className="out-also-section">
        <div className="out-also-container">

          <span className="out-also-eyebrow">
            ALSO AVAILABLE
          </span>

          <div className="out-also-grid">

            <a href="/services" className="out-also-card">
              <div className="out-also-card-heading">
                <div className="out-dot-grid out-dot-grid-dedicated">
                  {Array.from({ length: 12 }).map((_, index) => (
                    <span key={index} />
                  ))}
                </div>

                <h3>Dedicated Teams</h3>
                <ArrowRight size={23} />
              </div>

              <p>
                Spin up a self-managing team that embeds directly
                into your org. Typically focused on a specific
                product or workstream, our engineers handle
                day-to-day execution while a dedicated tech PM
                coordinates priorities and tasks with your leaders.
              </p>
            </a>

            <a href="/services" className="out-also-card">
              <div className="out-also-card-heading">
                <div className="out-dot-grid out-dot-grid-staff">
                  {Array.from({ length: 12 }).map((_, index) => (
                    <span key={index} />
                  ))}
                </div>

                <h3>Staff Augmentation</h3>
                <ArrowRight size={23} />
              </div>

              <p>
                Slot senior engineers directly into your existing
                team. They work your hours, follow your processes,
                and report to your leads — operating like in-house
                engineers from day one. You retain full management
                control while filling critical gaps fast.
              </p>
            </a>

          </div>
        </div>
      </section>

      {/* 5. SOFTWARE DEVELOPMENT CASE STUDIES */}

      <section className="out-projects-section">
        <div className="out-projects-container">

          <div className="out-projects-heading">
            <div>
              <span className="out-projects-label">
                SOFTWARE DEVELOPMENT CASE STUDIES
              </span>

              <h2>
                18+ projects delivered.
                <br />
                Building solutions that move businesses forward<span>.</span>
              </h2>
            </div>

            <p>
              We bring together technology, engineering expertise
              and dedicated teams to turn business ideas into
              reliable software solutions.
            </p>
          </div>

          <div className="out-case-carousel">
            <div
              className="out-case-track"
              style={{
                transform: activeCase === 1
                  ? "translateX(calc(-25% - 5px))"
                  : "translateX(0)",
              }}
            >

              <article className="out-case-card">
                <div className="out-case-logo">Deploy Optiq IQ</div>
                <p>
                  Building <mark>scalable software solutions</mark>
                  that help businesses improve operations and
                  accelerate digital growth.
                </p>
                <span className="out-case-link">
                  Read Case Study <ArrowRight size={17} />
                </span>
                <span className="out-case-arrow">↗</span>
              </article>

              <article className="out-case-card">
                <div className="out-case-logo">Digital Platforms</div>
                <p>
                  Creating modern digital platforms with
                  <mark> seamless user experiences</mark> and
                  reliable performance.
                </p>
                <span className="out-case-link">
                  Read Case Study <ArrowRight size={17} />
                </span>
                <span className="out-case-arrow">↗</span>
              </article>

              <article className="out-case-card">
                <div className="out-case-logo">Enterprise Solutions</div>
                <p>
                  Developing business applications to
                  <mark> streamline workflows</mark> and
                  support everyday operations.
                </p>
                <span className="out-case-link">
                  Read Case Study <ArrowRight size={17} />
                </span>
                <span className="out-case-arrow">↗</span>
              </article>

              <article className="out-case-card">
                <div className="out-case-logo">Cloud & Technology</div>
                <p>
                  Delivering modern cloud solutions for
                  <mark> flexible and scalable infrastructure</mark>
                  and connected systems.
                </p>
                <span className="out-case-link">
                  Read Case Study <ArrowRight size={17} />
                </span>
                <span className="out-case-arrow">↗</span>
              </article>

              <article className="out-case-card">
                <div className="out-case-logo">Custom Software</div>
                <p>
                  Turning business requirements into
                  <mark> purpose-built software</mark> designed
                  around real user needs.
                </p>
                <span className="out-case-link">
                  Read Case Study <ArrowRight size={17} />
                </span>
                <span className="out-case-arrow">↗</span>
              </article>

            </div>
          </div>

          <div className="out-case-navigation">
            <button
              type="button"
              aria-label="Previous case studies"
              disabled={activeCase === 0}
              onClick={() =>
                setActiveCase((current) => Math.max(0, current - 1))
              }
            >
              ‹
            </button>

            <button
              type="button"
              aria-label="Next case studies"
              disabled={activeCase === 1}
              onClick={() =>
                setActiveCase((current) => Math.min(1, current + 1))
              }
            >
              ›
            </button>
          </div>

        </div>
      </section>

      {/* 6. CUSTOM SOFTWARE SOLUTIONS */}

      <section className="out-solutions-section">
        <div className="out-solutions-container">

          <div className="out-solutions-heading">
            <div>
              <span className="out-solutions-eyebrow">
                CUSTOM SOFTWARE SOLUTIONS
              </span>

              <h2>
                Outsource any software project.
                <br />
                At any stage. From start to finish<span>.</span>
              </h2>
            </div>

            <p>
              Our capabilities span the full spectrum of software development
              outsourcing. Call us in for everything from new builds and product
              scaling to stalled projects that need rescuing.
            </p>
          </div>

          <div className="out-solutions-grid">

            <a href="/services" className="out-solution-card">
              <div className="out-solution-title">
                <span className="out-solution-icon orange">
                  <Code2 size={29} />
                </span>
                <h3>Custom App Development</h3>
              </div>
              <p>
                Turn requirements into a production-ready product. We build web
                apps, internal tools, customer-facing platforms, and enterprise
                systems from the ground up.
              </p>
              <ArrowRight className="out-solution-arrow" size={20} />
            </a>

            <a href="/services" className="out-solution-card">
              <div className="out-solution-title">
                <span className="out-solution-icon navy">
                  <Sparkles size={29} />
                </span>
                <h3>AI &amp; Data Science</h3>
              </div>
              <p>
                Bring AI and predictive intelligence into your product. We build
                machine learning models, data pipelines, predictive analytics,
                AI features, and AI-native solutions.
              </p>
              <ArrowRight className="out-solution-arrow" size={20} />
            </a>

            <a href="/services" className="out-solution-card">
              <div className="out-solution-title">
                <span className="out-solution-icon dark">
                  <Server size={29} />
                </span>
                <h3>Infrastructure &amp; DevOps</h3>
              </div>
              <p>
                Release faster and with more confidence. We develop CI/CD
                pipelines, containerize your stack, automate infrastructure,
                and engineer reliability into every deployment.
              </p>
              <ArrowRight className="out-solution-arrow" size={20} />
            </a>

            <a href="/services" className="out-solution-card">
              <div className="out-solution-title">
                <span className="out-solution-icon yellow">
                  <Database size={29} />
                </span>
                <h3>Cloud Development</h3>
              </div>
              <p>
                Scale without infrastructure constraints. We design cloud-native
                architectures, migrate on-premise systems, and deploy across AWS,
                Azure, and GCP.
              </p>
              <ArrowRight className="out-solution-arrow" size={20} />
            </a>

            <a href="/services" className="out-solution-card">
              <div className="out-solution-title">
                <span className="out-solution-icon blue">
                  <Smartphone size={29} />
                </span>
                <h3>Mobile App Development</h3>
              </div>
              <p>
                Reach your users wherever they are. We build native and
                cross-platform mobile applications for iOS and Android,
                from prototype through production.
              </p>
              <ArrowRight className="out-solution-arrow" size={20} />
            </a>

            <a href="/services" className="out-solution-card">
              <div className="out-solution-title">
                <span className="out-solution-icon green">
                  <CheckCheck size={29} />
                </span>
                <h3>Quality Assurance &amp; Testing</h3>
              </div>
              <p>
                Validate software across every dimension. We conduct functional,
                performance, security, and regression testing using both manual
                and automated approaches.
              </p>
              <ArrowRight className="out-solution-arrow" size={20} />
            </a>

          </div>

          <div className="out-solutions-footer">
            <a href="/services">
              All Solutions <ArrowRight size={18} />
            </a>
          </div>

        </div>
      </section>

      {/* 7. COMPREHENSIVE TECH COVERAGE */}

      
{/* 7. COMPREHENSIVE TECH COVERAGE */}

<section className="out-tech-section">
  <div className="out-tech-container">

    <div className="out-tech-heading">
      <div>
        <span className="out-tech-eyebrow">
          COMPREHENSIVE TECH COVERAGE
        </span>

        <h2>
          Your stack is our stack:
          <br />
          <u>100+ technologies</u> covered<span>.</span>
        </h2>
      </div>

      <p>
        From frontend to infrastructure, we assemble specialized
        teams with engineers experienced in the technologies
        specific to your project.
      </p>
    </div>

    <div className="out-tech-track" ref={techTrackRef}>
      {technologyCategories.map((category) => (
        <div className="out-tech-category" key={category.title}>
          <h4>{category.title}</h4>

          <div className="out-tech-list">
            {category.technologies.map((technology) => (
              <div className="out-tech-item" key={technology.name}>
                <img
                  src={`/images/technologies/${technology.logo}.svg`}
                  alt={`${technology.name} logo`}
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
                <span>{technology.name}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>

    <div className="out-tech-bottom">
      <a href="/technologies" className="out-tech-all">
        All Technologies <ArrowRight size={17} />
      </a>

      <div className="out-tech-controls">
        <button
          type="button"
          aria-label="Previous technologies"
          onClick={() => scrollTechnologies(-1)}
        >
          ‹
        </button>

        <button
          type="button"
          aria-label="Next technologies"
          onClick={() => scrollTechnologies(1)}
        >
          ›
        </button>
      </div>
    </div>

  </div>
</section>


{/* AI-ASSISTED SOFTWARE DEVELOPMENT */}

<section className="out-ai-section">
  <div className="out-ai-container">

    <div className="out-ai-content">
      <span className="out-ai-eyebrow">
        AI-ASSISTED SOFTWARE DEVELOPMENT
      </span>

      <h2>
        Work with AI-augmented developers.
      </h2>

      <p>
        Our software development teams use modern AI coding tools
        to ship faster than ever while producing cleaner,
        more consistent code.
      </p>
    </div>

    <div className="out-ai-visual">
      <img
        src="/images/ai-developer-tools.png"
        alt="AI-assisted software development tools"
        loading="lazy"
      />
    </div>

  </div>
</section>

    
{/* NEARSHORE COMPARISON SECTION */}

<section className="out-compare-section">
  <div className="out-compare-container">

    <div className="out-compare-heading">
      <div>
        <span className="out-compare-eyebrow">
          NEARSHORE VS. OTHER OUTSOURCING OPTIONS
        </span>

        <h2>
          Cost-effective engineering.
          <br />
          Strong quality standards<span>.</span>
        </h2>
      </div>

      <p>
        The real value of a software outsourcing decision comes from
        the combination of price, communication quality, talent depth,
        and time zone alignment. Our nearshore model consistently
        delivers the strongest mix for US companies.
      </p>
    </div>

    <div className="out-compare-table">

      {/* LEFT LABELS */}

      <div className="out-compare-labels">
        <div className="out-compare-label-space"></div>

        <div>Time Zone Alignment</div>
        <div>Collaboration Speed</div>
        <div>Talent Seniority</div>
        <div>Vetted Experience</div>
        <div>Communication Skills</div>
        <div>Cultural Fit</div>
        <div>Cost</div>
      </div>

      {/* NEARSHORE COLUMN */}

      <div className="out-compare-column out-compare-featured">

        <div className="out-compare-column-heading">
          <span>NEARSHORING WITH</span>
          <h3 className="out-compare-brand">
  <img
    src="/deploy-optiq-logo.jpeg"
    alt="Deploy Optiq IQ logo"
  />
  <span>Deploy Optiq IQ</span>
</h3>
        </div>

        <div className="out-compare-value">Full overlap with U.S.</div>
        <div className="out-compare-value">Real-time collaboration</div>
        <div className="out-compare-value">Senior-level expertise</div>
        <div className="out-compare-value">Carefully vetted talent</div>
        <div className="out-compare-value">Strong English proficiency</div>
        <div className="out-compare-value">Strong alignment with US</div>
        <div className="out-compare-value">Cost-effective engineering</div>

        <a href="/contact" className="out-compare-cta">
          Build My Team Now
        </a>

      </div>

      {/* OFFSHORE COLUMN */}

      <div className="out-compare-column">

        <div className="out-compare-column-heading">
          <h3>Typical Offshore<br />Vendor</h3>
        </div>

        <div className="out-compare-value">10–12 hours apart</div>
        <div className="out-compare-value">Overnight handoffs</div>
        <div className="out-compare-value">Junior-heavy</div>
        <div className="out-compare-value">Varies</div>
        <div className="out-compare-value">Frequent barriers</div>
        <div className="out-compare-value">Variable alignment</div>
        <div className="out-compare-value">Rates may vary</div>

      </div>

      {/* ONSHORE COLUMN */}

      <div className="out-compare-column">

        <div className="out-compare-column-heading">
          <h3>Onshore<br />in US</h3>
        </div>

        <div className="out-compare-value">Full overlap with US</div>
        <div className="out-compare-value">Real-time collaboration</div>
        <div className="out-compare-value">Senior-level</div>
        <div className="out-compare-value">Varies</div>
        <div className="out-compare-value">Native English</div>
        <div className="out-compare-value">High alignment with US</div>
        <div className="out-compare-value">Higher cost</div>

      </div>

    </div>
  </div>
</section>


{/* SOFTWARE DEVELOPMENT PROCESS */}

<section className="out-process-section">
  <div className="out-process-container">

    {/* SECTION HEADING */}

    <div className="out-process-heading">
      <div>
        <span className="out-process-eyebrow">
          OUR SOFTWARE DEVELOPMENT PROCESS
        </span>

        <h2>
          Maximize confidence.
          <br />
          Minimize risk.
        </h2>
      </div>

      <p>
        We've eliminated the failure points that make end-to-end
        outsourcing feel risky. So you can hand off projects
        without creating a development black box.
      </p>
    </div>

    {/* PROCESS CONTENT */}

    <div className="out-process-content">

      {/* LEFT TABS */}

      <div className="out-process-tabs">
        {processItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <button
              type="button"
              key={item.title}
              className={`out-process-tab ${
                activeProcess === index ? "active" : ""
              }`}
              onClick={() => setActiveProcess(index)}
              aria-pressed={activeProcess === index}
            >
              <span className="out-process-icon">
                <Icon size={23} strokeWidth={1.8} />
              </span>

              <span>{item.title}</span>
            </button>
          );
        })}
      </div>

      {/* RIGHT CONTENT CARD */}

      <div className="out-process-description">
        {processItems[activeProcess].paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

    </div>
  </div>
</section>

{/* KICK OFF PROJECTS SECTION */}
<section className="out-kickoff-section">
  <div className="out-kickoff-container">

    {/* LEFT CONTENT */}
    <div className="out-kickoff-left">
      <h2>
        Kick off projects in 2-4
        <br />
        weeks.
      </h2>

      <div className="out-kickoff-steps">

        <div className="out-kickoff-step">
          <div className="out-kickoff-icon">
            <Phone size={27} />
          </div>
          <div className="out-kickoff-step-content">
            <h3>Discuss solutions and decide team structure.</h3>
            <p>
              Tell us about your business, challenges, and project needs.
            </p>
          </div>
        </div>

        <div className="out-kickoff-step">
          <div className="out-kickoff-icon">
            <GitBranch size={27} />
          </div>
          <div className="out-kickoff-step-content">
            <h3>Onboard your team and get to work.</h3>
            <p>
              We’ll align the project specifications, then select and onboard the right team.
            </p>
          </div>
        </div>

        <div className="out-kickoff-step">
          <div className="out-kickoff-icon">
            <TrendingUp size={27} />
          </div>
          <div className="out-kickoff-step-content">
            <h3>We track performance on an ongoing basis.</h3>
            <p>
              We make sure our engineers meet your quantity and quality of work standards at all times.
            </p>
          </div>
        </div>

      </div>
    </div>

    {/* RIGHT ENQUIRY FORM */}
    <div className="out-kickoff-form-card">
      <h3>Accelerate projects with top nearshore engineers:</h3>

      <form onSubmit={(e) => e.preventDefault()}>
        <input
          type="text"
          placeholder="Your name"
          required
        />

        <input
          type="email"
          placeholder="Your work email"
          required
        />

        <textarea
          placeholder="Tell us what you need."
          rows="5"
          required
        />

        <button type="submit">
          Connect With Us
        </button>
      </form>
    </div>

  </div>
</section>

{/* =====================================
          FAQ SECTION
      ====================================== */}

      <section
        className="srv-faq-section"
        aria-labelledby="srv-faq-title"
      >
        <div className="srv-container">

          <div className="srv-faq-heading">

            <div>
              <span className="srv-eyebrow">FREQUENTLY ASKED QUESTIONS</span>

              <h2 id="srv-faq-title">
                What businesses ask about our software development services<span>.</span>
              </h2>
            </div>

            <p>
              Have questions about our services, technology capabilities
              or working approach? Explore common questions or contact
              our team to discuss your requirements.
            </p>

          </div>

          <div className="srv-faq-grid">

            {faqs.map((faq, index) => (
              <article
                className="srv-faq-item"
                key={faq.question}
              >
                <h3>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenFaq(openFaq === index ? -1 : index)
                    }
                    aria-expanded={openFaq === index}
                    aria-controls={`srv-faq-answer-${index}`}
                  >
                    <span>{faq.question}</span>

                    <ChevronRight
                      size={17}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                {openFaq === index && (
                  <p
                    id={`srv-faq-answer-${index}`}
                  >
                    {faq.answer}
                  </p>
                )}

              </article>
            ))}

          </div>
        </div>

        {/* FAQ SEARCH STRUCTURED DATA */}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqStructuredData)
          }}
        />

      </section>

{/* OUR PEOPLE SECTION */}

<section
  className="srv-team-section"
  aria-labelledby="srv-team-title"
>
  <div className="srv-container srv-team-heading">
    <div>
      <span className="srv-eyebrow">OUR PEOPLE</span>

      <h2 id="srv-team-title">
        See why the biggest names in tech choose our
        software development services<span>.</span>
      </h2>
    </div>
  </div>

  <div
    className="srv-team-marquee"
    aria-label="A showcase of professional technology team portraits"
  >
    <div className="srv-team-track">

      {/* FIRST IMAGE GROUP */}

      <div className="srv-team-group">
        {teamImages.map((person) => (
          <div
            className="srv-team-image"
            key={`first-${person.src}`}
          >
            <img
              src={person.src}
              alt={person.alt}
              loading="lazy"
              decoding="async"
            />
          </div>
        ))}
      </div>

      {/* DUPLICATE GROUP FOR INFINITE LOOP */}

      <div className="srv-team-group" aria-hidden="true">
        {teamImages.map((person) => (
          <div
            className="srv-team-image"
            key={`second-${person.src}`}
          >
            <img
              src={person.src}
              alt=""
              loading="lazy"
              decoding="async"
            />
          </div>
        ))}
      </div>

    </div>
  </div>
</section>

      
    </main>
  );
}
