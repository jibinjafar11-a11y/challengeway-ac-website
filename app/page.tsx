"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock3,
  Fan,
  Layers3,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Snowflake,
  Star,
  Wind,
  Wrench,
} from "lucide-react";
import { useMemo } from "react";

const services = [
  {
    title: "Annual Maintenance Contracts",
    desc: "Preventive AC servicing plans for homes, offices, retail spaces, and industrial facilities.",
    icon: ShieldCheck,
  },
  {
    title: "AC Repair",
    desc: "Fast diagnosis and repair for airflow issues, refrigerant leaks, thermostat faults, and weak cooling.",
    icon: Wrench,
  },
  {
    title: "Installation & Replacement",
    desc: "Energy-efficient installation for split, packaged, cassette, central, and inverter AC systems.",
    icon: Fan,
  },
  {
    title: "Duct Cleaning & Optimization",
    desc: "Improve indoor air quality and cooling efficiency with thorough duct inspection and cleaning.",
    icon: Wind,
  },
];

const acTypes = [
  "Split Units",
  "Central AC",
  "Cassette AC",
  "Packaged Units",
  "Inverter AC",
  "VRF / VRV Systems",
  "Chiller Systems",
  "Ceiling Mounted AC",
];

const process = [
  "Inspection & diagnostics",
  "Filter, coil, and airflow cleaning",
  "Repairs and refrigerant checks",
  "Final testing and performance optimization",
];

const stats = [
  { value: "2006", label: "Serving since" },
  { value: "AMC", label: "Preventive maintenance focus" },
  { value: "24/7", label: "Rapid response mindset" },
  { value: "All Types", label: "AC systems supported" },
];

function ParticleField() {
  const particles = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        id: i,
        left: `${(i * 13) % 100}%`,
        top: `${(i * 17) % 100}%`,
        delay: i * 0.25,
        duration: 5 + (i % 5),
        size: 4 + (i % 4) * 2,
      })),
    []
  );

  return (
    <div className="particle-layer" aria-hidden="true">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="particle"
          style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
          animate={{ y: [-20, -160], x: [0, 18, -12, 0], opacity: [0, 0.85, 0] }}
          transition={{ repeat: Infinity, duration: p.duration, delay: p.delay, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

function ACOrb() {
  return (
    <motion.div
      className="ac-orb-wrap"
      animate={{ rotateX: -8, rotateY: 18 }}
      transition={{ duration: 0.6 }}
      style={{ transformStyle: "preserve-3d", perspective: 1200 }}
    >
      <div className="ac-orb-glow" />
      <motion.div
        className="ac-unit"
        animate={{ y: [0, -10, 0], rotateZ: [0, 1.5, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        style={{ transformStyle: "preserve-3d" }}
      >
        <div className="ac-top-glow" />
        <div className="ac-top-panel" />
        <div className="ac-core">
          <div className="ac-grid">
            {Array.from({ length: 24 }).map((_, i) => (
              <motion.div
                key={i}
                className="ac-grid-dot"
                animate={{ opacity: [0.25, 0.95, 0.25], scale: [1, 1.05, 1] }}
                transition={{ repeat: Infinity, duration: 2 + (i % 4), delay: i * 0.05 }}
              />
            ))}
          </div>
        </div>
      </motion.div>

      {Array.from({ length: 4 }).map((_, i) => (
        <motion.div
          key={i}
          className="ac-ring"
          style={{ transform: `translate3d(-50%, -50%, ${i * 18}px) rotateX(72deg) rotateZ(${i * 16}deg)` }}
          animate={{ rotateZ: [i * 16, i * 16 + 360] }}
          transition={{ repeat: Infinity, duration: 16 + i * 4, ease: "linear" }}
        />
      ))}

      {Array.from({ length: 7 }).map((_, i) => (
        <motion.div
          key={`beam-${i}`}
          className="air-beam"
          style={{ width: 240 + i * 28, marginLeft: -(120 + i * 14) }}
          animate={{ x: [-60, 70], opacity: [0, 0.8, 0] }}
          transition={{ repeat: Infinity, duration: 2.8, delay: i * 0.18, ease: "easeOut" }}
        />
      ))}
    </motion.div>
  );
}

function SectionTitle({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy: string;
}) {
  return (
    <div className="section-title">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <p className="copy">{copy}</p>
    </div>
  );
}

export default function Page() {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 220]);

  return (
    <div className="site-shell">
      <div className="bg-fixed" aria-hidden="true">
        <motion.div style={{ y: bgY }} className="bg-lights">
          <div className="light light-a" />
          <div className="light light-b" />
          <div className="light light-c" />
        </motion.div>
        <ParticleField />
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <div>
            <p className="brand">Challenge Way AC</p>
            <p className="brand-sub">Abu Dhabi HVAC Specialists</p>
          </div>
          <nav className="desktop-nav">
            <a href="#services">Services</a>
            <a href="#amc">AMC</a>
            <a href="#systems">AC Types</a>
            <a href="#contact">Contact</a>
          </nav>
          <a href="#contact" className="header-cta">
            Request Service
          </a>
        </div>
      </header>

      <main className="site-main">
        <section className="hero container">
          <motion.div style={{ y: heroY }}>
            <div className="hero-pill">
              <Snowflake size={16} /> 3D HVAC Experience
            </div>
            <h1>Premium AC maintenance website for a company built on reliability.</h1>
            <p className="hero-copy">
              A futuristic 3D landing page for annual maintenance contracts, AC repair, installation, and preventive service in Abu Dhabi.
            </p>
            <div className="hero-actions">
              <a href="#contact" className="btn btn-primary">
                Get Free Quote <ArrowRight size={16} />
              </a>
              <a href="#services" className="btn btn-secondary">
                Explore Services
              </a>
            </div>
            <div className="stats-grid">
              {stats.map((item) => (
                <div key={item.label} className="stat-card">
                  <div className="stat-value">{item.value}</div>
                  <div className="stat-label">{item.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="hero-visual">
            <ACOrb />
          </div>
        </section>

        <section className="container section">
          <div className="glass-panel">
            <SectionTitle
              eyebrow="About the company"
              title="Challenge Way Air Conditioning & Refrigeration Maintenance LLC"
              copy="Serving Abu Dhabi since 2006, the company focuses on AC maintenance, annual contracts, repairs, installation, and servicing for residential, commercial, and industrial properties."
            />
            <div className="feature-grid">
              {[
                [Building2, "Residential, commercial, and industrial AC support"],
                [Clock3, "Fast scheduling and preventive maintenance coverage"],
                [CheckCircle2, "Trusted service for multiple AC system types"],
              ].map(([Icon, text], idx) => {
                const DynamicIcon = Icon as typeof Building2;
                return (
                  <div key={idx} className="feature-card">
                    <DynamicIcon size={24} />
                    <p>{text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="services" className="container section">
          <SectionTitle
            eyebrow="Core services"
            title="Designed to convert AC service inquiries into booked jobs"
            copy="The layout emphasizes the company’s strongest revenue drivers: annual maintenance contracts, urgent repairs, efficient installation, and duct optimization."
          />
          <div className="services-grid">
            {services.map((service, i) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: i * 0.08 }}
                  className="service-card"
                >
                  <div className="service-icon">
                    <Icon size={24} />
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </section>

        <section id="amc" className="container section">
          <div className="amc-grid">
            <div className="amc-card">
              <p className="eyebrow">3D AMC focus</p>
              <h3>Show preventive maintenance as a system, not just a checklist</h3>
              <div className="check-list">
                {[
                  "Filter cleaning and airflow optimization",
                  "Refrigerant and performance checks",
                  "Compressor, coil, and thermostat inspection",
                  "Reduced emergency repair risk",
                ].map((item) => (
                  <div key={item} className="check-row">
                    <CheckCircle2 size={18} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <SectionTitle
                eyebrow="Annual maintenance contracts"
                title="A visual story around system lifespan, efficiency, and lower repair costs"
                copy="This section is built to help customers understand the value of scheduled AC maintenance by presenting the cooling cycle, cleaning flow, and service milestones in a premium, easy-to-grasp way."
              />
              <div className="benefit-grid">
                {[
                  "Lower long-term operating cost",
                  "Better cooling efficiency",
                  "Improved indoor air quality",
                  "Longer system lifespan",
                ].map((item) => (
                  <div key={item} className="benefit-card">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="systems" className="container section">
          <SectionTitle
            eyebrow="Systems supported"
            title="All major AC formats represented as premium service categories"
            copy="The design supports split, central, cassette, packaged, inverter, VRF/VRV, chiller, and ceiling-mounted systems with a clear service taxonomy."
          />
          <div className="systems-grid">
            {acTypes.map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="system-card"
              >
                <Layers3 size={28} />
                <h3>{item}</h3>
                <p>Maintenance-ready layout block for this equipment category.</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="container section">
          <div className="dual-grid">
            <div className="workflow-card">
              <SectionTitle
                eyebrow="Maintenance workflow"
                title="A clean four-step service process"
                copy="Built for credibility and clarity, especially for AMC buyers comparing providers."
              />
              <div className="process-list">
                {process.map((step, i) => (
                  <div key={step} className="process-row">
                    <div className="process-index">{i + 1}</div>
                    <div>{step}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="testimonial-card">
              <p className="eyebrow">Client confidence</p>
              <h3>Testimonials and trust blocks built for service businesses</h3>
              <div className="testimonial-list">
                {[
                  "Quick response and professional technicians.",
                  "Reliable maintenance schedule and cleaner airflow after service.",
                  "Strong presentation for facility managers and residential customers alike.",
                ].map((quote) => (
                  <div key={quote} className="quote-card">
                    <div className="stars">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star key={idx} size={16} fill="currentColor" />
                      ))}
                    </div>
                    <p>“{quote}”</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="container section">
          <div className="contact-grid">
            <div className="contact-card">
              <SectionTitle
                eyebrow="Contact"
                title="Service-ready contact section"
                copy="Structured for quote requests, emergency support calls, and AMC lead capture."
              />
              <div className="contact-list">
                <div className="contact-row">
                  <Phone size={18} />
                  <span>+971 50 385 6924</span>
                </div>
                <div className="contact-row">
                  <Mail size={18} />
                  <span>sales@challengewayac.com</span>
                </div>
                <div className="contact-row">
                  <MapPin size={18} />
                  <span>Shop No.6, Mussaffah M34/6, Abu Dhabi, UAE</span>
                </div>
              </div>
            </div>

            <form className="form-card">
              <div className="form-grid">
                <input placeholder="Full name" />
                <input placeholder="Phone number" />
                <input className="span-2" placeholder="Email address" />
                <select className="span-2" defaultValue="Annual maintenance contract">
                  <option>Annual maintenance contract</option>
                  <option>AC repair</option>
                  <option>AC installation</option>
                  <option>Duct cleaning</option>
                  <option>Other service</option>
                </select>
                <textarea className="span-2" rows={5} placeholder="Tell us about your AC issue or maintenance requirement" />
              </div>
              <button className="btn btn-primary submit-btn" type="button">
                Submit Request
              </button>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}
