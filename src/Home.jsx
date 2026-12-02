import { useRef } from "react";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Code2,
  Database,
  BrainCircuit,
  Smartphone,
  Palette,
  ShieldCheck,
} from "lucide-react";
import "./Home.css";



function HeroSection() {
  return (
    <section className="home-hero home-hero-circuit">
      <div className="home-container hero-layout">

        {/* LEFT CONTENT */}
        <div className="hero-content">
          <div className="hero-top-label">
            <span className="hero-live-dot"></span>
            DEPLOY OPTIQ IQ · IT STAFFING & TECHNOLOGY SOLUTIONS
          </div>

          <h1>
            The Right Talent.
            The Right <span>Technology.</span>
            Built for What's Next.
          </h1>

          <p className="hero-description">
            Deploy Optiq IQ helps businesses strengthen their technology
            capabilities through IT staffing and tailored technology
            solutions. We connect business requirements with the expertise
            and support needed to move projects forward.
          </p>

          
          <div className="hero-buttons">
            <a href="/contact" className="home-btn home-btn-primary">
              Let's discuss your needs <span>↗</span>
            </a>

            <a href="/services" className="home-btn home-btn-outline hero-outline">
              Explore our services
            </a>
          </div>

          <div className="hero-note">
            <CheckCircle2 size={17} />
            The right people. The right technology. The right direction.
          </div>
        </div>

        {/* RIGHT CIRCUIT VISUAL */}
        <div className="hero-visual circuit-visual" aria-label="Animated technology circuit illustration">

          <div className="circuit-glow"></div>

          <svg
            className="circuit-svg"
            viewBox="0 0 800 680"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-hidden="true"
          >
            <defs>
              <filter id="circuitGlow">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              <filter id="softGlow">
                <feGaussianBlur stdDeviation="18" />
              </filter>
            </defs>

            {/* Background glow nodes */}
            <g className="circuit-halos">
              <circle cx="90" cy="220" r="48" fill="#ff3939" opacity=".10" />
              <circle cx="700" cy="75" r="72" fill="#ff3939" opacity=".08" />
              <circle cx="660" cy="335" r="40" fill="#ff3939" opacity=".09" />
              <circle cx="245" cy="550" r="36" fill="#ff3939" opacity=".08" />
            </g>

            {/* Circuit lines */}
            <g
              className="circuit-lines"
              stroke="#ff4141"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#circuitGlow)"
            >
              <path d="M90 220 H330" />
              <path d="M330 220 H490" />
              <path d="M490 220 H800" />

              <path d="M490 220 C570 220 600 170 600 110 V75 H800" />

              <path d="M330 220 V105 C330 65 300 55 270 55" />

              <path d="M330 220 V275" strokeDasharray="5 10" />

              <path d="M330 275 A55 55 0 1 1 275 330" />
              <path d="M275 330 L275 305 L258 320" />

              <path d="M385 320 H800" />

              <path d="M330 385 V455" strokeDasharray="5 10" />
              <path d="M90 385 H500" />
              <path d="M500 385 H550" />

              <path d="M550 385 C590 385 590 410 590 430 C590 470 645 470 645 430 C645 405 660 385 690 385 H800" />

              <path d="M500 385 L390 500 H245 V550 H420" />

              <path d="M420 500 V550" strokeDasharray="5 10" />

              <path d="M420 550 C420 615 370 650 300 650" />

              <path d="M690 385 V480 C690 520 720 520 720 560 V600" />
            </g>

            {/* Arrow heads */}
            <g fill="#ff4141" filter="url(#circuitGlow)">
              <path d="M270 55 L292 42 V68 Z" />
              <path d="M90 220 L112 207 V233 Z" />
              <path d="M90 385 L112 372 V398 Z" />
              <path d="M258 320 L245 298 L232 320 Z" />
              <path d="M720 600 L708 580 H732 Z" />
            </g>

            {/* Junction circles */}
            <g filter="url(#circuitGlow)">
              <circle cx="90" cy="220" r="11" fill="#fff" stroke="#ff4141" strokeWidth="5" />
              <circle cx="600" cy="75" r="10" fill="#fff" stroke="#ff4141" strokeWidth="5" />
              <circle cx="660" cy="335" r="10" fill="#fff" stroke="#ff4141" strokeWidth="5" />
              <circle cx="420" cy="550" r="10" fill="#fff" stroke="#ff4141" strokeWidth="5" />

              <rect x="480" y="210" width="20" height="20" fill="#fff" stroke="#ff4141" strokeWidth="4" transform="rotate(45 490 220)" />
              <rect x="235" y="310" width="20" height="20" fill="#fff" stroke="#ff4141" strokeWidth="4" transform="rotate(45 245 320)" />
              <rect x="235" y="540" width="20" height="20" rx="3" fill="#ff4141" />
              <rect x="710" y="590" width="20" height="20" rx="3" fill="#ff4141" />
            </g>
          </svg>

          

        </div>
      </div>

      <div className="hero-bottom">
        <span>PEOPLE & TECHNOLOGY</span>
        <span className="hero-line"></span>
        <span>BUSINESS PROGRESS</span>
      </div>
    </section>
  );
}


const disciplines = [
  {
    icon: Code2,
    title: "Front-End Development",
    description: "Build modern, responsive digital experiences with clean interfaces and accessible design.",
    tags: ["React", "Web Development", "HTML", "CSS"],
    tone: "coral",
  },
  {
    icon: Database,
    title: "Back-End Development",
    description: "Create reliable, scalable systems that support your products, platforms and data.",
    tags: ["Node.js", "Databases", "APIs", ".NET"],
    tone: "slate",
  },
  {
    icon: BrainCircuit,
    title: "AI and Machine Learning",
    description: "Explore intelligent solutions, automation and data-driven capabilities for your business.",
    tags: ["AI", "Machine Learning", "Data Science"],
    tone: "blue",
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    description: "Deliver useful mobile experiences across devices, platforms and customer journeys.",
    tags: ["Mobile Apps", "iOS", "Android"],
    tone: "blue",
  },
  {
    icon: Palette,
    title: "UX/UI Design",
    description: "Shape intuitive digital products through thoughtful research, design and prototyping.",
    tags: ["UX Design", "UI Design", "Prototyping"],
    tone: "teal",
  },
  {
    icon: ShieldCheck,
    title: "QA and Testing",
    description: "Support product quality with structured testing, validation and dependable release checks.",
    tags: ["Quality Assurance", "Automation", "Testing"],
    tone: "green",
  },
];

const technologyRowOne = [
  "React", ".NET", "Python", "C#", "Rails", "Node.js", "Java",
];
const technologyRowTwo = [
  "JavaScript", "Swift", "Angular", "PHP", "Android", "iOS", "Golang", "Vue.js",
];

const reasons = [
  {
    title: "The right people",
    text: "Our approach begins with understanding the skills, experience and expertise your requirement calls for.",
  },
  {
    title: "The right team",
    text: "From a single specialist to a coordinated team, we discuss the support that fits your project.",
  },
  {
    title: "The right place",
    text: "We consider your working model, collaboration needs and business environment.",
  },
  {
    title: "The right time",
    text: "We align on priorities and next steps so support can move forward when it is needed.",
  },
];

const teamRoles = [
  { image: "/images/team-01.png", role: "Software developers" },
  { image: "/images/team-02.png", role: "QA engineers" },
  { image: "/images/team-03.png", role: "UX designers" },
  { image: "/images/team-04.png", role: "Data specialists" },
  { image: "/images/team-05.png", role: "Project managers" },
];

const engagementModels = [
  {
    eyebrow: "STAFF AUGMENTATION",
    title: "Need a couple of extra software engineers on your team?",
    detail: "Add specialist skills to your existing team and keep your project moving with focused technical support.",
    dots: 7,
  },
  {
    eyebrow: "DEDICATED TEAMS",
    title: "Need a few teams to deliver several projects simultaneously?",
    detail: "Bring together the right mix of skills, shared priorities and coordinated delivery for larger initiatives.",
    dots: 9,
  },
  {
    eyebrow: "SOFTWARE OUTSOURCING",
    title: "Want to offload everything to us, from start to finish?",
    detail: "Discuss an end-to-end engagement with clear scope, communication and agreed delivery milestones.",
    dots: 9,
  },
];

const processSteps = [
  {
    number: "01",
    title: "Book a discovery call.",
    text: "Tell us more about your business or requirement. We will discuss your goals, challenges, skills and support needs.",
  },
  {
    number: "02",
    title: "Discuss solution and team structure.",
    text: "We review the details, explore suitable options and align on the engagement model, responsibilities and next steps.",
  },
  {
    number: "03",
    title: "Get started and track performance.",
    text: "Once we agree on the approach, we stay connected through clear communication and progress reviews.",
  },
];

function SectionEyebrow({ children }) {
  return <span className="home-ref-eyebrow">{children}</span>;
}

function DisciplinesSection() {
  return (
    <section className="home-ref-disciplines">
      <div className="home-ref-container">
        <div className="home-ref-section-head">
          <div>
            <SectionEyebrow>WHAT WE DO</SectionEyebrow>
            <h2>Every discipline, AI-augmented.<br />From first design to final release<span>.</span></h2>
          </div>
          <a href="/services" className="home-ref-small-link">Everything we do <ArrowRight size={16} /></a>
        </div>

        <div className="home-ref-discipline-grid">
          {disciplines.map(({ icon: Icon, title, description, tags, tone }) => (
            <article className="home-ref-discipline-card" key={title}>
              <span className={`home-ref-discipline-icon ${tone}`}><Icon size={23} /></span>
              <h3>{title}</h3>
              <p>{description}</p>
              <div className="home-ref-tags">
                {tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function TechnologyMarquee() {
  return (
    <section className="home-ref-tech-marquee" aria-label="Technology capabilities">
      <div className="home-ref-container">
        <div className="home-ref-marquee-heading">
          <h2>Yes, we cover the tech stack and AI coding tools you rely on<span>.</span></h2>
          <p>Our team has expertise in modern technologies and programming languages, supporting the needs of your project.</p>
        </div>
      </div>
      <div className="home-ref-marquee-window">
        <div className="home-ref-marquee-row left-to-right">
          <div className="home-ref-marquee-track">
            {[...technologyRowOne, ...technologyRowOne].map((tech, index) => (
              <span key={`row-one-${index}`}>{tech}</span>
            ))}
          </div>
        </div>
        <div className="home-ref-marquee-row right-to-left">
          <div className="home-ref-marquee-track">
            {[...technologyRowTwo, ...technologyRowTwo].map((tech, index) => (
              <span key={`row-two-${index}`}>{tech}</span>
            ))}
          </div>
        </div>
      </div>
      <a href="/technologies" className="home-ref-marquee-link">Our full expertise <ArrowRight size={15} /></a>
    </section>
  );
}


function TestimonialsSection() {
  const trackRef = useRef(null);

  const cards = [
    {
      logo: "DEPLOY OPTIQ IQ",
      label: "SOFTWARE DEVELOPMENT",
      quote:
        "Turn your business ideas into reliable, scalable digital solutions with a team focused on quality and delivery.",
      name: "Software Development",
      role: "Custom Digital Solutions",
    },
    {
      logo: "DEPLOY OPTIQ IQ",
      label: "ENGINEERING TEAMS",
      quote:
        "Build with the right technical expertise, collaborative teams and engineering support aligned with your goals.",
      name: "IT Staffing",
      role: "Flexible Engineering Teams",
    },
    {
      logo: "DEPLOY OPTIQ IQ",
      label: "QUALITY ASSURANCE",
      quote:
        "Create dependable digital experiences through structured testing, quality checks and continuous improvement.",
      name: "Quality Assurance",
      role: "Testing & Quality",
    },
    {
      logo: "DEPLOY OPTIQ IQ",
      label: "TECHNOLOGY SOLUTIONS",
      quote:
        "Choose practical technology solutions that help your business adapt, grow and work more efficiently.",
      name: "IT Solutions",
      role: "Technology Consulting",
    },
    {
      logo: "DEPLOY OPTIQ IQ",
      label: "LONG-TERM PARTNERSHIP",
      quote:
        "From planning to ongoing support, keep your technology journey moving with a dependable development partner.",
      name: "Project Partnership",
      role: "End-to-End Support",
    },
  ];

  const moveCarousel = (direction) => {
    if (!trackRef.current) return;

    const card = trackRef.current.querySelector(
      ".home-ref-testimonial-card"
    );

    if (!card) return;

    const gap = 22;
    const distance = card.getBoundingClientRect().width + gap;

    trackRef.current.scrollBy({
      left: direction * distance,
      behavior: "smooth",
    });
  };

  return (
    <section className="home-ref-testimonials">

      {/* LEFT BACKGROUND IMAGE */}
      <div className="home-ref-testimonials-photo">
        <img
          src="/images/team-06.png"
          alt="Deploy Optiq IQ team collaboration"
          loading="lazy"
        />
      </div>

      {/* RIGHT SIDE CONTENT */}
      <div className="home-ref-testimonials-content">

        
<div className="home-ref-testimonials-heading">

  <div className="home-ref-testimonials-title">
    <h2>
      Built on great partnerships.
      <br />
      Focused on <span>moving forward.</span>
    </h2>

    <p>
      We bring together technology, expertise and collaboration
      to help businesses build better digital solutions.
    </p>
  </div>

  <a href="/services">
    Our greatest hits <ArrowRight size={22} />
  </a>

</div>


        {/* FIVE HORIZONTAL CARDS */}
        <div
          className="home-ref-testimonials-track"
          ref={trackRef}
        >
          {cards.map((card, index) => (
            <article
              className="home-ref-testimonial-card"
              key={index}
            >

              <div className="home-ref-testimonial-top">
                <div className="home-ref-testimonial-logo">
                  <span>DO</span>
                  <strong>{card.logo}</strong>
                </div>

                <a
                  href="/services"
                  className="home-ref-testimonial-arrow"
                  aria-label={`Explore ${card.name}`}
                >
                  <ArrowRight size={23} />
                </a>
              </div>

              <div className="home-ref-testimonial-quote">
                <span className="home-ref-quote-mark">"</span>
                {card.quote}
                <span className="home-ref-quote-mark">"</span>
              </div>

              <div className="home-ref-testimonial-person">
                <strong>{card.name}</strong>
                <span>{card.role}</span>
              </div>

            </article>
          ))}
        </div>

        {/* CAROUSEL NAVIGATION */}
        <div className="home-ref-testimonials-navigation">

          <button
            type="button"
            onClick={() => moveCarousel(-1)}
            aria-label="Previous testimonial"
          >
            <ArrowLeft size={21} />
          </button>

          <button
            type="button"
            onClick={() => moveCarousel(1)}
            aria-label="Next testimonial"
          >
            <ArrowRight size={21} />
          </button>

        </div>

      </div>
    </section>
  );
}




function PartnersSection() {
  return (
    <section className="home-ref-partners">
      <div className="home-ref-partners-container">

        {/* LEFT SIDE TEXT */}
        <div className="home-ref-partners-copy">
          <span className="home-ref-partners-eyebrow">
            OUR TECHNOLOGY ECOSYSTEM
          </span>

          <h2>
            Built on the platforms
            we rely on<span>.</span>
          </h2>

          <p>
            We cover the technology stack and AI tools
            that help businesses build, scale and innovate.
          </p>

          <a
            href="/technologies"
            className="home-ref-partners-link"
          >
            Explore our technology stack
            <ArrowRight size={21} />
          </a>
        </div>

        {/* RIGHT SIDE IMAGE */}
        <div className="home-ref-partners-visual">
          <img
  src={`${import.meta.env.BASE_URL}images/technology-ecosystem.png.png`}
  alt="Deploy Optiq IQ Technology Ecosystem"
  loading="lazy"
  decoding="async"
/>
        </div>

      </div>
    </section>
  );
}

function AwardsSection() {
  const awards = [
    {
      name: "FINANCIAL TIMES",
      subtitle: "America's Fastest-Growing Companies 2025",
    },
    {
      name: "CIO 100",
      subtitle: "Top 100 U.S. IT Innovators 2025",
    },
    {
      name: "CLUTCH",
      subtitle: "Top Software Developers 2025",
    },
    {
      name: "OUTSOURCING 100",
      subtitle: "Top Global Outsourcing Providers 2024",
    },
    {
      name: "Inc. 5000",
      subtitle: "America's Fastest-Growing Companies 2024",
    },
    {
      name: "GLOBEE AWARDS",
      subtitle: "Company of the Year 2024",
    },
  ];

  return (
    <section className="awards-section">
      <div className="awards-black-box">

        {/* LEFT CONTENT */}
        <div className="awards-left">
          <span className="awards-eyebrow">OUR AWARDS</span>

          <h2>
            <span>Excellence.</span>
            Our minimum bar for client delivery.
          </h2>

          <p>
            Our commitment to quality, technical expertise
            and client success drives everything we do.
          </p>

          <a href="/about" className="awards-link">
            Discover our commitment <span>↗</span>
          </a>
        </div>

        {/* CENTRE STATISTICS */}
        <div className="awards-stats">

          <div className="stat-circle">
            <div className="circle-text">
              PROJECTS DELIVERED · PROJECTS DELIVERED ·
            </div>
            <div className="stat-content">
              <strong>01</strong>
              <span>Our focus</span>
            </div>
          </div>

          <div className="stat-circle second-circle">
            <div className="circle-text">
              CLIENT RELATIONSHIP · CLIENT RELATIONSHIP ·
            </div>
            <div className="stat-content">
              <strong>01</strong>
              <span>Our priority</span>
            </div>
          </div>

        </div>

        {/* RIGHT AWARDS GRID */}
        <div className="awards-grid">
          {awards.map((award, index) => (
            <div className="award-item" key={index}>
              <div className="award-logo">
                {award.name}
              </div>
              <p>{award.subtitle}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}


function WhyUsSection() {
  return (
    <section className="home-ref-why">
      <div className="home-ref-why-inner">
        <SectionEyebrow>WHY WORK WITH US</SectionEyebrow>
        <h2>No need to wonder.<br />Working with us is wonderful<span>.</span></h2>
        <div className="home-ref-reasons-grid">
          {reasons.map((reason) => (
            <article className="home-ref-reason" key={reason.title}>
              <CheckCircle2 size={18} />
              <div>
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function TeamSection() {
  return (
    <section className="home-ref-team">
      <div className="home-ref-container">
        <div className="home-ref-team-panel">
          <SectionEyebrow>PEOPLE WHO MOVE PROJECTS FORWARD</SectionEyebrow>
          <div className="home-ref-team-people">
            {teamRoles.map((person) => (
              <article className="home-ref-person" key={person.role}>
                <div className="home-ref-person-photo">
                  <img src={person.image} alt={person.role} loading="lazy" />
                </div>
                <span>{person.role}</span>
              </article>
            ))}
          </div>
          <h2>Let’s assemble your team<span>.</span></h2>
          <a href="/contact" className="home-ref-green-button">Schedule a Call <ArrowRight size={16} /></a>
        </div>
      </div>
    </section>
  );
}

function EngagementSection() {
  return (
    <section className="home-ref-engagement">
      <div className="home-ref-container">
        <div className="home-ref-engagement-head">
          <h2>Keep full control.<br />Or hand everything off to us<span>.</span></h2>
          <p>From embedded engineers to fully managed projects, we customise every engagement to fit your workflow, priorities and delivery needs.</p>
        </div>
        <div className="home-ref-engagement-grid">
          {engagementModels.map((model) => (
            <article className="home-ref-engagement-card" key={model.eyebrow} tabIndex="0">
              <span className="home-ref-card-eyebrow">{model.eyebrow}</span>
              <h3>{model.title}</h3>
              <p>{model.detail}</p>
              <div className="home-ref-dot-matrix" aria-hidden="true">
                {Array.from({ length: model.dots }, (_, index) => (
                  <i key={index} />
                ))}
              </div>
              <ArrowRight className="home-ref-engagement-arrow" size={20} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section className="home-ref-process">
      <div className="home-ref-container home-ref-process-layout">
        <div className="home-ref-process-visual">
          <div className="home-ref-process-copy">
            <SectionEyebrow>HOW WE WORK</SectionEyebrow>
            <h2>Our process.<br />Simple,<br />seamless,<br />streamlined<span>.</span></h2>
          </div>
          <img src="/images/team-06.png" alt="Technology professional ready to discuss your project" loading="lazy" />
        </div>
        <div className="home-ref-process-content">
          {processSteps.map((step) => (
            <article className="home-ref-process-step" key={step.number}>
              <span className="home-ref-process-number">{step.number}</span>
              <div>
                <span className="home-ref-process-label">STEP {step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </article>
          ))}
          <a href="/contact" className="home-ref-process-button">Schedule a Call <ArrowRight size={16} /></a>
        </div>
      </div>
    </section>
  );
}


function FinalCTASection() {
  return (
    <section className="final-cta-section">
      <div className="final-cta-container">

        <div className="final-cta-content">
          <h2>
            Want to accelerate software
            <br />
            development at your company?
            <span>See how we can help.</span>
          </h2>

          <a href="/contact" className="final-cta-button">
            Schedule a Call
            <ArrowRight size={18} />
          </a>
        </div>

        <div className="final-cta-visual">
          <div className="final-cta-image-back"></div>
          <img
            src="/images/Methodologies/methodology-cta-photo.png"
            alt="Technology professionals collaborating"
            loading="lazy"
          />
        </div>

      </div>
    </section>
  );
}




export default function Home() {
  return (
    <main className="home-page">
      <HeroSection />
      <DisciplinesSection />
      <TechnologyMarquee />

      <PartnersSection />
      <TestimonialsSection />

      <AwardsSection />
      <WhyUsSection />
      <TeamSection />
      <EngagementSection />
      <ProcessSection />

      {/* Final CTA - Immediately before footer */}
      <FinalCTASection />
    </main>
  );
}



