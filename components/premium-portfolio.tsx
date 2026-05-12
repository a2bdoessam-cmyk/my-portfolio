"use client";

import Image from "next/image";
import { Canvas, useFrame } from "@react-three/fiber";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  ArrowUp,
  ArrowUpRight,
  Award,
  BadgeCheck,
  BarChart3,
  Binary,
  Brain,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  Eye,
  ExternalLink,
  Facebook,
  FileSpreadsheet,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Menu,
  MessageCircle,
  PlayCircle,
  PieChart,
  Phone,
  Rocket,
  Send,
  Sparkles,
  SquareTerminal,
  X,
  type LucideIcon
} from "lucide-react";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

type SkillGroup = {
  title: string;
  icon: LucideIcon;
  accent: string;
  skills: string[];
};

type Project = {
  title: string;
  description: string;
  tools: string[];
  insights: string[];
  images: string[];
  github: string;
  demo: string;
};

type SocialLink = {
  label: string;
  href: string;
  icon: LucideIcon;
  imageSrc?: string;
};

type Service = {
  title: string;
  description: string;
  features: string[];
  visualStyle: string;
  icon: LucideIcon;
  iconSrc?: string;
  accent: string;
};

const navItems = [
  "About",
  "Skills",
  "Projects",
  "Services",
  "Education",
  "Certificates",
  "Contact"
];

const socials: SocialLink[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/abdulrahman-essam-64ba8b296",
    icon: Linkedin,
    imageSrc: "/icons/icons8-linkedin-48.png"
  },
  {
    label: "GitHub",
    href: "https://github.com/a2bdoessam-cmyk",
    icon: Github
  },
  {
    label: "Gmail",
    href: "mailto:a2bdoessam@gmail.com",
    icon: Mail,
    imageSrc: "/icons/icons8-gmail-50.png"
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/201096708436",
    icon: MessageCircle,
    imageSrc: "/icons/icons8-whatsapp-50.png"
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/1BCXmcAqhA/",
    icon: Facebook,
    imageSrc: "/icons/icons8-facebook-50.png"
  }
];

const stats = [
  { label: "Projects completed", value: "12+", detail: "Dashboards, reports, analysis" },
  { label: "Tools mastered", value: "4", detail: "Excel, SQL, Python, Power BI" }
];

const skillGroups: SkillGroup[] = [
  {
    title: "Data Analysis & BI",
    icon: BarChart3,
    accent: "#28D8FF",
    skills: [
      "Data Analysis",
      "Data Cleaning",
      "Data Visualization",
      "Dashboard Development",
      "Financial Analysis",
      "Statistical Analysis",
      "Business Intelligence"
    ]
  },
  {
    title: "Programming & Tools",
    icon: Code2,
    accent: "#8B5CF6",
    skills: ["Python", "SQL", "Excel", "Power BI"]
  },
  {
    title: "Python Libraries",
    icon: Binary,
    accent: "#34D399",
    skills: ["Pandas", "NumPy", "Matplotlib", "Plotly", "Streamlit"]
  },
  {
    title: "Power BI & Modeling",
    icon: PieChart,
    accent: "#60A5FA",
    skills: ["DAX", "Power Query", "Data Modeling", "KPI Reporting"]
  },
  {
    title: "Soft Skills",
    icon: Brain,
    accent: "#F472B6",
    skills: [
      "Problem Solving",
      "Analytical Thinking",
      "Business Understanding",
      "Data-Driven Decision Making"
    ]
  }
];

const projects: Project[] = [
  {
    title: "Executive Power BI Performance Dashboard",
    description:
      "A modern BI report experience for tracking commercial performance, operational trends, and KPI movement.",
    tools: ["Power BI", "DAX", "Power Query", "Data Modeling"],
    insights: ["KPI variance tracking", "Trend and segment analysis", "Decision-ready executive views"],
    images: ["/projects/power-bi-dashboard.jpeg", "/projects/power-bi-report.jpg"],
    github: "https://github.com/a2bdoessam-cmyk",
    demo: "#contact"
  },
  {
    title: "Customer Analytics Dashboard",
    description:
      "Customer-focused analytics dashboard built to identify behavior patterns, value segments, and opportunity areas.",
    tools: ["Power BI", "Excel", "Data Visualization"],
    insights: ["Customer segmentation", "Revenue contribution views", "Retention signal tracking"],
    images: ["/projects/customer-dashboard.jpeg"],
    github: "https://github.com/a2bdoessam-cmyk",
    demo: "#contact"
  },
  {
    title: "Python Analytics App",
    description:
      "Interactive Python dashboard workflow for cleaning, exploring, and communicating data stories with visual clarity.",
    tools: ["Python", "Pandas", "Plotly", "Streamlit"],
    insights: ["Automated exploration", "Interactive visual filters", "Reusable analysis pipeline"],
    images: ["/projects/python-dashboard.jpg"],
    github: "https://github.com/a2bdoessam-cmyk",
    demo: "#contact"
  },
  {
    title: "Excel Business Reporting System",
    description:
      "Excel dashboard structure for business reporting, financial monitoring, and recurring KPI communication.",
    tools: ["Excel", "Pivot Tables", "Financial Analysis", "KPI Reporting"],
    insights: ["Financial summary views", "Clean reporting layout", "Faster recurring decisions"],
    images: ["/projects/excel-dashboard.jpg"],
    github: "https://github.com/a2bdoessam-cmyk",
    demo: "#contact"
  }
];

const services: Service[] = [
  {
    title: "Python Analytics Solutions",
    description:
      "Build powerful data analysis workflows using Python for cleaning, processing, automation, visualization, and extracting actionable insights from complex datasets.",
    features: ["Data Cleaning", "Automation Scripts", "Exploratory Data Analysis", "Visualization", "Pandas & NumPy", "Streamlit Apps"],
    visualStyle: "Python logo, code motion, floating charts",
    icon: Code2,
    iconSrc: "/icons/icons8-python-50.png",
    accent: "#FFD43B"
  },
  {
    title: "SQL Data Analysis & Querying",
    description:
      "Analyze and manage structured data using advanced SQL queries for reporting, trend analysis, KPI tracking, and business insights.",
    features: ["Complex Queries", "Joins & Aggregations", "KPI Analysis", "Database Reporting", "Data Extraction", "Performance Insights"],
    visualStyle: "Database animation, neon SQL glow, query terminal effect",
    icon: SquareTerminal,
    iconSrc: "/icons/icons8-sql-48.png",
    accent: "#28D8FF"
  },
  {
    title: "Power BI Dashboard Development",
    description:
      "Design interactive and visually engaging Power BI dashboards that transform raw data into clear business insights and decision-support systems.",
    features: ["Interactive Dashboards", "DAX Measures", "KPI Reporting", "Power Query", "Data Modeling", "Executive Reports"],
    visualStyle: "Floating dashboard cards, animated charts, BI-style UI",
    icon: PieChart,
    iconSrc: "/icons/icons8-power-bi-2021-50.png",
    accent: "#F2C811"
  },
  {
    title: "Excel Reporting & Financial Analysis",
    description:
      "Create professional Excel reports, financial models, automated sheets, and business analysis solutions for smarter operational and financial decisions.",
    features: ["Financial Analysis", "Pivot Tables", "Advanced Formulas", "Dynamic Reports", "Business Reporting", "Excel Automation"],
    visualStyle: "Spreadsheet motion effect, financial charts, clean corporate look",
    icon: FileSpreadsheet,
    accent: "#34D399"
  }
];

const chooseMe = [
  ["Business + technical mindset", "Accounting and financial analysis foundations paired with modern analytics tooling."],
  ["Clear dashboard design", "Information architecture that helps decision-makers scan, compare, and act quickly."],
  ["Strong analytical thinking", "Careful pattern recognition, validation, and question-driven exploration."],
  ["Data-driven problem solving", "Comfort turning messy datasets into practical recommendations and measurable KPIs."],
  ["Attention to detail", "Clean modeling, precise reporting, and careful treatment of business definitions."],
  ["Simple communication", "Complex data translated into language that teams and clients can use immediately."]
];

const certificates = [
  "/certificates/certificate-1.jpg",
  "/certificates/certificate-2.jpg",
  "/certificates/certificate-3.jpg",
  "/certificates/certificate-4.jpg",
  "/certificates/certificate-5.jpg"
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0 }
};

function AnalyticsScene() {
  return (
    <Canvas camera={{ position: [0, 0.5, 7.2], fov: 40 }} dpr={[1, 1.7]}>
      <ambientLight intensity={0.9} />
      <pointLight position={[4, 5, 4]} intensity={34} color="#28D8FF" />
      <pointLight position={[-4, -2, 3]} intensity={22} color="#34D399" />
      <HoloRig />
      <ParticleField />
    </Canvas>
  );
}

function AnimatedBar({ height, index, x, z }: { height: number; index: number; x: number; z: number }) {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    const pulse = 1 + Math.sin(clock.elapsedTime * 1.8 + index * 0.72) * 0.12;
    mesh.current.scale.y = pulse;
    mesh.current.position.y = -1.35 + (height * pulse) / 2;
  });

  return (
    <mesh ref={mesh} position={[x, -1.35 + height / 2, z]}>
      <boxGeometry args={[0.2, height, 0.2]} />
      <meshStandardMaterial
        color={index % 2 ? "#28D8FF" : "#34D399"}
        emissive={index % 2 ? "#0EA5E9" : "#059669"}
        emissiveIntensity={0.86}
        roughness={0.22}
        metalness={0.86}
      />
    </mesh>
  );
}

function HoloRig() {
  const group = useRef<THREE.Group>(null);
  const heights = useMemo(() => [0.8, 1.55, 1.2, 2.4, 1.85, 2.95, 2.25, 3.35], []);
  const lineCurve = useMemo(() => {
    const points = heights.map((height, index) => {
      return new THREE.Vector3(
        (index - (heights.length - 1) / 2) * 0.42,
        -1.05 + height,
        -0.46 + Math.sin(index * 0.8) * 0.18
      );
    });
    return new THREE.CatmullRomCurve3(points);
  }, [heights]);

  useFrame(({ clock, mouse }) => {
    if (!group.current) return;
    group.current.rotation.y = clock.elapsedTime * 0.15 + mouse.x * 0.18;
    group.current.rotation.x = -0.12 + mouse.y * 0.09;
    group.current.position.y = Math.sin(clock.elapsedTime * 0.8) * 0.11;
  });

  return (
    <group ref={group} position={[0.7, -0.2, 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -1.42, 0]}>
        <ringGeometry args={[1.25, 2.7, 96]} />
        <meshBasicMaterial color="#28D8FF" transparent opacity={0.18} side={THREE.DoubleSide} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -1.39, 0]}>
        <circleGeometry args={[1.1, 96]} />
        <meshBasicMaterial color="#2563EB" transparent opacity={0.06} />
      </mesh>
      <gridHelper args={[5.4, 16, "#28D8FF", "#164e63"]} position={[0, -1.34, 0]} />
      {heights.map((height, index) => {
        const x = (index - (heights.length - 1) / 2) * 0.42;
        return (
          <AnimatedBar key={height + index} height={height} index={index} x={x} z={Math.sin(index) * 0.28} />
        );
      })}
      <mesh position={[0, 0.1, 0]}>
        <tubeGeometry args={[lineCurve, 96, 0.018, 8, false]} />
        <meshBasicMaterial color="#F2C811" transparent opacity={0.95} />
      </mesh>
      <mesh position={[0, 0.25, 0]} rotation={[0.7, 0.45, 0.2]}>
        <torusKnotGeometry args={[1.05, 0.024, 160, 12]} />
        <meshBasicMaterial color="#9BEFFF" transparent opacity={0.72} />
      </mesh>
      <mesh position={[1.95, 0.12, -0.72]} rotation={[0.08, -0.42, 0.03]}>
        <planeGeometry args={[1.5, 0.9, 6, 4]} />
        <meshBasicMaterial color="#28D8FF" transparent opacity={0.08} wireframe />
      </mesh>
    </group>
  );
}

function ParticleField() {
  const points = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const values = new Float32Array(780);
    const fract = (value: number) => value - Math.floor(value);
    for (let i = 0; i < values.length; i += 3) {
      const seed = i + 1;
      values[i] = (fract(Math.sin(seed * 12.9898) * 43758.5453) - 0.5) * 11;
      values[i + 1] = (fract(Math.sin(seed * 78.233) * 24634.6345) - 0.5) * 7;
      values[i + 2] = (fract(Math.sin(seed * 37.719) * 13758.2468) - 0.5) * 7;
    }
    return values;
  }, []);

  useFrame(({ clock }) => {
    if (!points.current) return;
    points.current.rotation.y = clock.elapsedTime * 0.035;
    points.current.rotation.x = Math.sin(clock.elapsedTime * 0.4) * 0.03;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.026} color="#9BEFFF" transparent opacity={0.62} />
    </points>
  );
}

function SectionHeader({
  eyebrow,
  title,
  body
}: {
  eyebrow: string;
  title: string;
  body?: string;
}) {
  return (
    <motion.div
      className="mb-10"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.7 }}
      variants={fadeUp}
    >
      <span className="eyebrow">
        <Sparkles size={14} />
        {eyebrow}
      </span>
      <h2 className="section-title mt-5 text-balance">{title}</h2>
      {body ? <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300">{body}</p> : null}
    </motion.div>
  );
}

function IconButton({
  href,
  label,
  icon: Icon,
  imageSrc
}: {
  href: string;
  label: string;
  icon: LucideIcon;
  imageSrc?: string;
}) {
  return (
    <motion.a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      aria-label={label}
      title={label}
      whileHover={{ y: -4, scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      className="grid size-11 place-items-center rounded-md border border-cyan-300/20 bg-white/[0.055] text-slate-200 transition hover:border-cyan-300/55 hover:text-cyan-200 hover:shadow-glow"
    >
      {imageSrc ? (
        <Image src={imageSrc} alt="" width={22} height={22} className="size-[22px] object-contain" />
      ) : (
        <Icon size={19} />
      )}
    </motion.a>
  );
}

function PreviewImage({
  src,
  alt,
  className,
  sizes
}: {
  src: string;
  alt: string;
  className: string;
  sizes?: string;
}) {
  if (src.startsWith("blob:")) {
    return <img src={src} alt={alt} className={`absolute inset-0 h-full w-full ${className}`} />;
  }

  return <Image src={src} alt={alt} fill sizes={sizes} className={className} />;
}

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#070A12]/72 backdrop-blur-xl">
      <nav className="section-shell flex h-16 items-center justify-between" aria-label="Main navigation">
        <a href="#home" className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-md bg-cyan-300/12 text-sm font-black text-cyan-100 ring-1 ring-cyan-300/30">
            AE
          </span>
          <span className="hidden text-sm font-semibold text-slate-100 sm:block">Abdulrahman Essam</span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replaceAll(" ", "-")}`}
              className="rounded-md px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/[0.06] hover:text-cyan-100"
            >
              {item}
            </a>
          ))}
        </div>

        <a
          href="/resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="hidden items-center gap-2 rounded-md border border-cyan-300/28 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-300/16 md:flex"
        >
          <Eye size={16} />
          View CV
        </a>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation"
          className="grid size-10 place-items-center rounded-md border border-white/10 bg-white/[0.06] text-slate-100 lg:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open ? (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="section-shell pb-4 lg:hidden"
        >
          <div className="grid gap-2 rounded-lg border border-white/10 bg-slate-950/90 p-3">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replaceAll(" ", "-")}`}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-slate-200 hover:bg-white/[0.06]"
              >
                {item}
              </a>
            ))}
          </div>
        </motion.div>
      ) : null}
    </header>
  );
}

function Hero() {
  const roles = ["BI Dashboards", "Financial Analysis", "SQL Insights", "Python Analytics"];
  const [roleIndex, setRoleIndex] = useState(0);
  const [videoOpen, setVideoOpen] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => setRoleIndex((index) => (index + 1) % roles.length), 1800);
    return () => window.clearInterval(timer);
  }, [roles.length]);

  return (
    <section id="home" className="relative min-h-[92vh] overflow-hidden pt-16">
      <div className="absolute inset-0 opacity-80">
        <AnalyticsScene />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#0B0F19_0%,rgba(11,15,25,.88)_36%,rgba(11,15,25,.34)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#0b0f19] to-transparent" />

      <div className="section-shell relative z-10 grid min-h-[calc(92vh-4rem)] items-center gap-10 py-16 lg:grid-cols-[1.05fr_.95fr]">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <span className="eyebrow">
            <Rocket size={14} />
            Analytics Portfolio
          </span>
          <h1 className="mt-6 font-display text-[clamp(3rem,9vw,7.4rem)] font-black leading-[0.88] tracking-normal text-white">
            Abdulrahman Essam
          </h1>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <p className="text-xl font-semibold text-cyan-100 md:text-2xl">
              Data Analyst & Business Intelligence Specialist
            </p>
            <span className="rounded-md border border-mint/30 bg-mint/10 px-3 py-1 text-sm font-bold text-mint">
              {roles[roleIndex]}
            </span>
          </div>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            I transform complex data into actionable insights through analytics, visualization,
            and intelligent dashboard solutions.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-md bg-cyan-300 px-5 py-3 text-sm font-black text-slate-950 shadow-glow transition hover:bg-cyan-200"
            >
              <BarChart3 size={18} />
              View Projects
              <ArrowUpRight className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" size={17} />
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-white/12 bg-white/[0.07] px-5 py-3 text-sm font-bold text-white transition hover:border-cyan-300/45 hover:bg-white/[0.1]"
            >
              <Eye size={18} />
              View CV
            </a>
            <button
              type="button"
              onClick={() => setVideoOpen(true)}
              className="inline-flex items-center gap-2 rounded-md border border-amber-300/30 bg-amber-300/10 px-5 py-3 text-sm font-bold text-amber-100 transition hover:bg-amber-300/16"
            >
              <PlayCircle size={18} />
              Watch Work Video
            </button>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md border border-mint/30 bg-mint/10 px-5 py-3 text-sm font-bold text-mint transition hover:bg-mint/15"
            >
              <Send size={18} />
              Contact Me
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {socials.map((social, index) => (
              <motion.div
                key={social.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 + index * 0.08 }}
              >
                <IconButton {...social} />
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 34 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.18 }}
          className="glass premium-border scan-lines ml-auto w-full max-w-[460px] rounded-lg p-4"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-white/10 bg-slate-950">
            <Image
              src="/images/abdulrahman-essam.jpg"
              alt="Abdulrahman Essam"
              fill
              priority
              sizes="(max-width: 768px) 90vw, 460px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#07101f] via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 grid gap-3">
              <div className="rounded-lg border border-cyan-300/18 bg-slate-950/72 p-4 backdrop-blur">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-bold text-slate-100">Recruiter Signal</span>
                  <span className="text-xs font-bold text-mint">Available</span>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {["SQL", "Power BI", "Python"].map((tool) => (
                    <span key={tool} className="rounded-md bg-white/[0.07] px-2 py-2 text-center text-xs font-bold text-cyan-100">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {videoOpen ? (
        <motion.div
          className="fixed inset-0 z-[75] grid place-items-center bg-black/82 p-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          role="dialog"
          aria-modal="true"
          aria-label="Work introduction video"
        >
          <button
            type="button"
            aria-label="Close video"
            onClick={() => setVideoOpen(false)}
            className="absolute right-5 top-5 grid size-11 place-items-center rounded-md bg-white/10 text-white hover:bg-white/16"
          >
            <X size={22} />
          </button>
          <div className="w-full max-w-5xl overflow-hidden rounded-lg border border-white/12 bg-slate-950 shadow-sharp">
            <video
              src="/video/video.mp4"
              poster="/video/video-Cover.jpg"
              controls
              autoPlay
              className="aspect-video w-full bg-black object-contain"
            >
              <track kind="captions" />
            </video>
          </div>
        </motion.div>
      ) : null}
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section-shell py-24">
      <SectionHeader eyebrow="About Me" title="Analytical thinking with business context." />
      <div className="grid gap-6 lg:grid-cols-[1.15fr_.85fr]">
        <motion.div
          className="glass rounded-lg p-6 md:p-8"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          variants={fadeUp}
        >
          <p className="text-lg leading-9 text-slate-300">
            I am a Data Analyst with a strong passion for transforming complex data into clear,
            actionable insights. Using tools like Excel, SQL, Python, and Power BI, I develop
            analytical solutions and interactive dashboards that support data-driven decision-making.
            In addition, I have experience with financial reporting and financial analysis, allowing
            me to combine analytical thinking with business and financial understanding. I am driven
            by curiosity, problem-solving, and uncovering insights that create real business value
            across multiple domains.
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="glass rounded-lg p-5"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -6 }}
            >
              <div className="text-4xl font-black text-white">{stat.value}</div>
              <div className="mt-3 font-bold text-cyan-100">{stat.label}</div>
              <p className="mt-2 text-sm leading-6 text-slate-400">{stat.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section-shell py-24">
      <SectionHeader
        eyebrow="Skills"
        title="A modern analytics stack for insight-rich decisions."
        body="Core capabilities across data preparation, BI modeling, dashboard delivery, financial reporting, and communication."
      />
      <div className="grid gap-5 lg:grid-cols-2">
        {skillGroups.map((group, index) => {
          const GroupIcon = group.icon;
          return (
            <motion.article
              key={group.title}
              className="glass premium-border rounded-lg p-5 transition"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.07 }}
              whileHover={{ y: -6 }}
            >
              <div className="flex items-center gap-4">
                <span
                  className="grid size-12 place-items-center rounded-md border border-white/10"
                  style={{ color: group.accent, backgroundColor: `${group.accent}14` }}
                >
                  <GroupIcon size={25} />
                </span>
                <div>
                  <h3 className="text-lg font-black text-white">{group.title}</h3>
                  <div className="mt-2 h-1.5 w-40 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: group.accent }}
                      initial={{ width: "12%" }}
                      whileInView={{ width: `${78 + index * 4}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                    />
                  </div>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ y: -3, scale: 1.03 }}
                    className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.055] px-3 py-2 text-sm font-semibold text-slate-200"
                  >
                    <BadgeCheck size={15} style={{ color: group.accent }} />
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

function Projects() {
  const [activeImages, setActiveImages] = useState<Record<string, number>>({});

  return (
    <section id="projects" className="section-shell py-24">
      <SectionHeader
        eyebrow="Projects"
        title="Dashboard-ready project stories with measurable business context."
        body="Each card supports screenshots, tools, insights, repository links, and a full project route or demo link."
      />
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((project, index) => {
          const imageIndex = activeImages[project.title] ?? 0;
          return (
            <motion.article
              key={project.title}
              className="glass rounded-lg p-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -6 }}
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-white/10 bg-slate-950">
                <Image
                  src={project.images[imageIndex]}
                  alt={`${project.title} preview`}
                  fill
                  sizes="(max-width: 1024px) 92vw, 560px"
                  className="object-cover transition duration-700 hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 flex justify-between gap-3 bg-gradient-to-t from-slate-950 via-slate-950/74 to-transparent p-4">
                  <div className="flex gap-2">
                    {project.images.map((image, galleryIndex) => (
                      <button
                        key={image}
                        type="button"
                        aria-label={`Show ${project.title} image ${galleryIndex + 1}`}
                        onClick={() => setActiveImages((current) => ({ ...current, [project.title]: galleryIndex }))}
                        className={`h-1.5 w-8 rounded-full transition ${
                          imageIndex === galleryIndex ? "bg-cyan-200" : "bg-white/30 hover:bg-white/60"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="rounded-md bg-slate-950/70 px-2 py-1 text-xs font-bold text-cyan-100">
                    BI Preview
                  </span>
                </div>
              </div>

              <div className="p-2 pt-5">
                <h3 className="text-2xl font-black text-white">{project.title}</h3>
                <p className="mt-3 leading-7 text-slate-300">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <span key={tool} className="rounded-md border border-cyan-300/20 bg-cyan-300/[0.06] px-2.5 py-1.5 text-xs font-bold text-cyan-100">
                      {tool}
                    </span>
                  ))}
                </div>
                <div className="mt-5 grid gap-2">
                  {project.insights.map((insight) => (
                    <div key={insight} className="flex items-center gap-2 text-sm text-slate-300">
                      <Check size={15} className="text-mint" />
                      {insight}
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-white/12 bg-white/[0.06] px-4 py-2 text-sm font-bold text-white transition hover:border-cyan-300/40"
                  >
                    <Github size={16} />
                    GitHub
                  </a>
                  <a
                    href={project.demo}
                    className="inline-flex items-center gap-2 rounded-md bg-cyan-300 px-4 py-2 text-sm font-black text-slate-950 transition hover:bg-cyan-200"
                  >
                    <ExternalLink size={16} />
                    View Full Project
                  </a>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      <motion.div
        className="mt-6 grid gap-3 sm:grid-cols-3"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        {["Power BI reporting", "Python analysis apps", "Excel financial models"].map((slot) => (
          <div
            key={slot}
            className="rounded-lg border border-white/10 bg-white/[0.035] p-4 text-center text-sm font-semibold text-slate-300"
          >
            {slot}
          </div>
        ))}
      </motion.div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="section-shell py-24">
      <SectionHeader
        eyebrow="What I Offer"
        title="Focused analytics services for Python, SQL, Power BI, and Excel."
        body="Each service is structured around practical business outputs: clean data, clear reporting, reliable models, and dashboards that support decisions."
      />
      <div className="grid gap-5 lg:grid-cols-2">
        {services.map((service, index) => {
          const ServiceIcon = service.icon;
          return (
          <motion.article
            key={service.title}
            className="glass premium-border relative overflow-hidden rounded-lg p-6"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.06 }}
            whileHover={{ y: -7 }}
          >
            <div className="pointer-events-none absolute right-0 top-0 h-28 w-28 rounded-bl-full opacity-15" style={{ backgroundColor: service.accent }} />
            <div className="flex items-start gap-4">
              <span className="grid size-14 shrink-0 place-items-center rounded-md border border-white/10 bg-white/[0.055]">
                {service.iconSrc ? (
                  <Image src={service.iconSrc} alt="" width={34} height={34} className="size-[34px] object-contain" />
                ) : (
                  <ServiceIcon size={30} style={{ color: service.accent }} />
                )}
              </span>
              <div>
                <h3 className="text-xl font-black text-white">{service.title}</h3>
                <p className="mt-3 leading-7 text-slate-300">{service.description}</p>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {service.features.map((feature) => (
                <span
                  key={feature}
                  className="rounded-md border border-white/10 bg-white/[0.055] px-3 py-2 text-xs font-bold text-slate-200"
                >
                  {feature}
                </span>
              ))}
            </div>
            <div className="mt-5 rounded-md border border-white/10 bg-slate-950/45 px-3 py-2 text-xs font-semibold text-slate-400">
              {service.visualStyle}
            </div>
            <motion.div
              className="mt-5 h-1 origin-left rounded-full"
              style={{ backgroundColor: service.accent }}
              initial={{ scaleX: 0.22, opacity: 0.45 }}
              whileInView={{ scaleX: 1, opacity: 0.9 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: index * 0.08 }}
            />
          </motion.article>
          );
        })}
      </div>
    </section>
  );
}

function WhyChooseMe() {
  return (
    <section className="section-shell py-24">
      <SectionHeader eyebrow="Why Choose Me?" title="Business understanding meets polished analytical delivery." />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {chooseMe.map(([title, body], index) => (
          <motion.article
            key={title}
            className="glass rounded-lg p-6"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.06 }}
            whileHover={{ y: -7 }}
          >
            <span className="grid size-10 place-items-center rounded-md bg-cyan-300/10 text-cyan-100 ring-1 ring-cyan-300/20">
              <Sparkles size={18} />
            </span>
            <h3 className="mt-5 text-lg font-black text-white">{title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-400">{body}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="section-shell py-24">
      <SectionHeader eyebrow="Education & Certifications" title="Academic strength with ongoing professional training." />
      <div className="relative grid gap-6 before:absolute before:left-5 before:top-5 before:hidden before:h-[calc(100%-40px)] before:w-px before:bg-cyan-300/20 md:before:block">
        {[
          {
            title: "Benha University | Bachelor of Commerce (English Section)",
            meta: "Third Year Student",
            body: "Major: Accounting & Financial Analysis",
            icon: GraduationCap
          },
          {
            title: "NTI (National Telecommunication Institute)",
            meta: "Training programs and professional certificates",
            body: "Certificate slots are ready for analytics, BI, and technology training credentials.",
            icon: Award
          }
        ].map((item, index) => (
          <motion.article
            key={item.title}
            className="glass relative rounded-lg p-6 md:ml-14"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.12 }}
          >
            <span className="absolute -left-14 top-6 hidden size-10 place-items-center rounded-md bg-cyan-300 text-slate-950 md:grid">
              <item.icon size={20} />
            </span>
            <h3 className="text-xl font-black text-white">{item.title}</h3>
            <p className="mt-2 font-semibold text-cyan-100">{item.meta}</p>
            <p className="mt-3 leading-7 text-slate-400">{item.body}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Certificates() {
  const [active, setActive] = useState<number | null>(null);
  const activeImage = active === null ? null : certificates[active];

  return (
    <section id="certificates" className="section-shell py-24">
      <SectionHeader
        eyebrow="Certificates"
        title="A focused gallery for training proof, awards, and credentials."
      />
      <div className="grid gap-4 md:grid-cols-3">
        {certificates.map((image, index) => (
          <motion.button
            key={`${image}-${index}`}
            type="button"
            onClick={() => setActive(index)}
            className="group relative aspect-[4/3] overflow-hidden rounded-lg border border-white/10 bg-slate-950 text-left"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: Math.min(index * 0.04, 0.24) }}
          >
            <PreviewImage
              src={image}
              alt={`Certificate ${index + 1}`}
              sizes="(max-width: 768px) 92vw, 360px"
              className="object-cover transition duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/86 via-transparent to-transparent opacity-80" />
            <span className="absolute bottom-3 left-3 rounded-md bg-slate-950/78 px-2.5 py-1.5 text-xs font-bold text-cyan-100">
              Certificate {index + 1}
            </span>
          </motion.button>
        ))}
      </div>

      {activeImage ? (
        <motion.div
          className="fixed inset-0 z-[70] grid place-items-center bg-black/82 p-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            aria-label="Close certificate preview"
            onClick={() => setActive(null)}
            className="absolute right-5 top-5 grid size-11 place-items-center rounded-md bg-white/10 text-white hover:bg-white/16"
          >
            <X size={22} />
          </button>
          <button
            type="button"
            aria-label="Previous certificate"
            onClick={() => setActive((current) => (current === null ? 0 : (current - 1 + certificates.length) % certificates.length))}
            className="absolute left-5 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-md bg-white/10 text-white hover:bg-white/16"
          >
            <ChevronLeft size={24} />
          </button>
          <div className="relative h-[78vh] w-full max-w-5xl overflow-hidden rounded-lg border border-white/12 bg-slate-950">
            <PreviewImage src={activeImage} alt="Certificate preview" sizes="92vw" className="object-contain" />
          </div>
          <button
            type="button"
            aria-label="Next certificate"
            onClick={() => setActive((current) => (current === null ? 0 : (current + 1) % certificates.length))}
            className="absolute right-5 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-md bg-white/10 text-white hover:bg-white/16"
          >
            <ChevronRight size={24} />
          </button>
        </motion.div>
      ) : null}
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState<string | null>(null);

  const copyValue = async (label: string, value: string) => {
    await navigator.clipboard.writeText(value);
    setCopied(label);
    window.setTimeout(() => setCopied(null), 1600);
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "");
    const email = String(form.get("email") ?? "");
    const message = String(form.get("message") ?? "");
    const subject = encodeURIComponent(`Portfolio inquiry from ${name || "a visitor"}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);
    window.location.href = `mailto:a2bdoessam@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section-shell py-24">
      <SectionHeader eyebrow="Contact" title="Let's turn data into decisions." />
      <div className="grid gap-6 lg:grid-cols-[.85fr_1.15fr]">
        <motion.div
          className="glass rounded-lg p-6"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {[
            ["Phone", "01096708436", Phone],
            ["Email", "a2bdoessam@gmail.com", Mail]
          ].map(([label, value, Icon]) => {
            const ContactIcon = Icon as LucideIcon;
            return (
              <div key={label as string} className="mb-4 flex items-center justify-between gap-4 rounded-lg border border-white/10 bg-white/[0.045] p-4">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-md bg-cyan-300/10 text-cyan-100">
                    <ContactIcon size={18} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">{label as string}</p>
                    <p className="truncate font-semibold text-slate-100">{value as string}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue(label as string, value as string)}
                  className="grid size-10 shrink-0 place-items-center rounded-md border border-white/10 bg-white/[0.06] text-slate-100 hover:text-cyan-100"
                  aria-label={`Copy ${label as string}`}
                >
                  {copied === label ? <Check size={17} /> : <Copy size={17} />}
                </button>
              </div>
            );
          })}

          <div className="mt-6 flex flex-wrap gap-3">
            {socials.map((social) => (
              <IconButton key={social.label} {...social} />
            ))}
          </div>
        </motion.div>

        <motion.form
          onSubmit={onSubmit}
          className="glass rounded-lg p-6"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-bold text-slate-200">
              Name
              <input name="name" required className="rounded-md border border-white/10 bg-slate-950/60 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-300/60" />
            </label>
            <label className="grid gap-2 text-sm font-bold text-slate-200">
              Email
              <input name="email" type="email" required className="rounded-md border border-white/10 bg-slate-950/60 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-300/60" />
            </label>
          </div>
          <label className="mt-4 grid gap-2 text-sm font-bold text-slate-200">
            Message
            <textarea name="message" required rows={6} className="resize-none rounded-md border border-white/10 bg-slate-950/60 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-300/60" />
          </label>
          <button
            type="submit"
            className="mt-5 inline-flex items-center gap-2 rounded-md bg-cyan-300 px-5 py-3 text-sm font-black text-slate-950 transition hover:bg-cyan-200"
          >
            <Send size={17} />
            Send Message
          </button>
        </motion.form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="section-shell flex flex-col items-start justify-between gap-4 text-sm text-slate-400 md:flex-row md:items-center">
        <p>(c) 2026 Abdulrahman Essam. Data Analyst & Business Intelligence Specialist.</p>
        <div className="flex gap-3">
          {socials.slice(0, 3).map((social) => (
            <a key={social.label} href={social.href} target={social.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="font-semibold text-slate-300 hover:text-cyan-100">
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 720);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <motion.a
      href="#home"
      aria-label="Back to top"
      className="fixed bottom-5 right-5 z-50 grid size-12 place-items-center rounded-md border border-cyan-300/30 bg-slate-950/80 text-cyan-100 shadow-glow backdrop-blur"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
    >
      <ArrowUp size={20} />
    </motion.a>
  );
}

function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 950);
    return () => window.clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[90] grid place-items-center bg-[#070A12]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="text-center">
        <div className="mx-auto grid size-16 place-items-center rounded-lg border border-cyan-300/24 bg-cyan-300/8">
          <BarChart3 className="animate-pulse text-cyan-200" size={30} />
        </div>
        <div className="mt-5 h-1 w-52 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-1/2 animate-shimmer rounded-full bg-gradient-to-r from-transparent via-cyan-200 to-transparent" />
        </div>
      </div>
    </motion.div>
  );
}

export default function PremiumPortfolio() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 110, damping: 24, restDelta: 0.001 });
  const y = useTransform(scrollYProgress, [0, 1], [0, -70]);

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      document.documentElement.style.setProperty("--cursor-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--cursor-y", `${event.clientY}px`);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Abdulrahman Essam",
    jobTitle: "Data Analyst & Business Intelligence Specialist",
    email: "mailto:a2bdoessam@gmail.com",
    telephone: "+201096708436",
    url: "https://github.com/a2bdoessam-cmyk",
    sameAs: [
      "https://www.linkedin.com/in/abdulrahman-essam-64ba8b296",
      "https://github.com/a2bdoessam-cmyk",
      "https://www.facebook.com/share/1BCXmcAqhA/"
    ],
    knowsAbout: ["Data Analysis", "Business Intelligence", "Power BI", "SQL", "Python", "Excel", "Financial Analysis"]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Loader />
      <div className="cursor-dot" />
      <motion.div className="fixed left-0 right-0 top-0 z-[80] h-1 origin-left bg-gradient-to-r from-cyan-300 via-violet to-mint" style={{ scaleX }} />
      <Header />
      <main>
        <Hero />
        <motion.div style={{ y }}>
          <About />
          <Skills />
          <Projects />
          <Services />
          <WhyChooseMe />
          <Education />
          <Certificates />
          <Contact />
        </motion.div>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
