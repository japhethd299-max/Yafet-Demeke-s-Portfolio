import { useState, useEffect, useRef } from "react";
import {
  Shield, Terminal, Lock, Radio, ChevronRight, Mail, Github, Linkedin,
  ExternalLink, Menu, X, Wifi, ScanLine, KeyRound, Bug, FileWarning
} from "lucide-react";

// ---- Design tokens -------------------------------------------------------
// Background:  #0B0F14 (near-black graphite, cooler than pure black)
// Panel:       #10161D
// Panel line:  #1D2733
// Text:        #E7EDF2
// Muted text:  #7C8B99
// Signal amber:#FFB454  (signature accent — phosphor-terminal amber, not neon green)
// Alert red:   #FF6B6B  (reserved for "severity" tags only)
// Display face: IBM Plex Mono  |  Body face: IBM Plex Sans

const palette = {
  bg: "#0B0F14",
  panel: "#10161D",
  panel2: "#141B23",
  line: "#1D2733",
  text: "#E7EDF2",
  muted: "#7C8B99",
  amber: "#FFB454",
  amberDim: "#8A6431",
  red: "#FF6B6B",
  green: "#5FD98A",
};

const fontMono = "'IBM Plex Mono', 'JetBrains Mono', monospace";
const fontSans = "'IBM Plex Sans', 'Inter', sans-serif";

// ---- Content (edit me) ----------------------------------------------------

const NAV = [
  { id: "home", label: "~/home" },
  { id: "about", label: "~/about" },
  { id: "skills", label: "~/skills" },
  { id: "projects", label: "~/case-files" },
  { id: "experience", label: "~/log" },
  { id: "contact", label: "~/contact" },
];

const SKILLS = [
  { name: "Network Security", level: 88, tag: "SIGNAL" },
  { name: "Penetration Testing", level: 80, tag: "SIGNAL" },
  { name: "Python / Bash Scripting", level: 85, tag: "SIGNAL" },
  { name: "Linux Administration", level: 90, tag: "SIGNAL" },
  { name: "Web App Security (OWASP)", level: 75, tag: "SIGNAL" },
  { name: "Digital Forensics", level: 65, tag: "SIGNAL" },
  { name: "Cryptography Fundamentals", level: 70, tag: "SIGNAL" },
  { name: "SIEM & Log Analysis", level: 72, tag: "SIGNAL" },
];

const TOOLS = [
  "Wireshark", "Nmap", "Burp Suite", "Metasploit", "Kali Linux",
  "Splunk", "Git", "Docker", "OpenSSL", "John the Ripper",
];

const PROJECTS = [
  {
    id: "case-01",
    severity: "HIGH",
    title: "Campus Network Vulnerability Assessment",
    summary:
      "Mapped and scanned a simulated university network segment, identifying 14 exploitable misconfigurations and producing a remediation report modeled on real pentest deliverables.",
    stack: ["Nmap", "Nessus", "Python"],
    link: "#",
  },
  {
    id: "case-02",
    severity: "MED",
    title: "Phishing Detection Trainer",
    summary:
      "Built a lightweight tool that scores raw email headers and body content for common phishing indicators (spoofed domains, urgency language, mismatched links).",
    stack: ["Python", "Flask", "Regex"],
    link: "#",
  },
  {
    id: "case-03",
    severity: "HIGH",
    title: "Encrypted File Vault CLI",
    summary:
      "A command-line vault that encrypts local files with AES-256, using a key-derivation function to turn a passphrase into a secure key rather than storing it directly.",
    stack: ["Python", "Cryptography", "CLI"],
    link: "#",
  },
  {
    id: "case-04",
    severity: "LOW",
    title: "Home Lab: Segmented SOC Sandbox",
    summary:
      "A self-hosted lab running a firewall, an IDS, and a log-collection pipeline to practice detecting and triaging simulated intrusions end to end.",
    stack: ["pfSense", "Suricata", "Splunk"],
    link: "#",
  },
];

const LOG = [
  {
    time: "2025 — Present",
    title: "B.Sc. Computer Science — Cybersecurity Track",
    org: "University",
    note: "Coursework in network security, applied cryptography, and digital forensics.",
  },
  {
    time: "2025",
    title: "Independent Study",
    org: "Home Lab",
    note: "Built a segmented lab environment to practice detection engineering and incident response.",
  },
  {
    time: "2024",
    title: "Started CTF Practice",
    org: "TryHackMe / HackTheBox",
    note: "Working through web exploitation, privilege escalation, and forensics challenges.",
  },
];

// ---- Small building blocks -------------------------------------------------

function Eyebrow({ children }) {
  return (
    <div
      className="flex items-center gap-2 mb-4"
      style={{ color: palette.amber, fontFamily: fontMono, fontSize: "0.8rem", letterSpacing: "0.15em" }}
    >
      <span>&gt;</span>
      <span>{children}</span>
      <span className="inline-block w-2 h-3" style={{ background: palette.amber, animation: "blink 1.1s steps(1) infinite" }} />
    </div>
  );
}

function SectionHeading({ index, title }) {
  return (
    <div className="flex items-baseline gap-3 mb-10">
      <span style={{ fontFamily: fontMono, color: palette.amberDim, fontSize: "0.85rem" }}>{index}</span>
      <h2
        className="text-2xl md:text-3xl font-semibold"
        style={{ fontFamily: fontMono, color: palette.text, letterSpacing: "0.01em" }}
      >
        {title}
      </h2>
      <div className="flex-1 h-px ml-2" style={{ background: palette.line }} />
    </div>
  );
}

function SeverityTag({ level }) {
  const colors = {
    HIGH: palette.red,
    MED: palette.amber,
    LOW: palette.green,
  };
  return (
    <span
      className="px-2 py-0.5 rounded text-xs font-medium"
      style={{
        fontFamily: fontMono,
        color: colors[level],
        border: `1px solid ${colors[level]}55`,
        background: `${colors[level]}14`,
        letterSpacing: "0.05em",
      }}
    >
      {level}
    </span>
  );
}

// ---- Terminal typing hero ---------------------------------------------------

function TerminalHero() {
  const lines = [
    "$ whoami",
    "yafet_demeke",
    "$ cat role.txt",
    "Cybersecurity Student — network defense & applied crypto",
    "$ ./scan_status --self",
    "Status: ONLINE · Open to internship & CTF collabs",
  ];
  const [visibleLines, setVisibleLines] = useState([]);
  const [charIndex, setCharIndex] = useState(0);
  const [lineIndex, setLineIndex] = useState(0);

  useEffect(() => {
    if (lineIndex >= lines.length) return;
    const current = lines[lineIndex];
    if (charIndex < current.length) {
      const t = setTimeout(() => setCharIndex((c) => c + 1), lineIndex % 2 === 0 ? 35 : 14);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setVisibleLines((v) => [...v, current]);
        setLineIndex((l) => l + 1);
        setCharIndex(0);
      }, 260);
      return () => clearTimeout(t);
    }
  }, [charIndex, lineIndex]);

  const currentPartial = lineIndex < lines.length ? lines[lineIndex].slice(0, charIndex) : null;

  return (
    <div
      className="rounded-lg overflow-hidden w-full max-w-xl"
      style={{ border: `1px solid ${palette.line}`, background: palette.panel, boxShadow: "0 30px 60px -20px rgba(0,0,0,0.6)" }}
    >
      <div
        className="flex items-center gap-2 px-4 py-2.5"
        style={{ borderBottom: `1px solid ${palette.line}`, background: palette.panel2 }}
      >
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#FF6B6B55" }} />
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#FFB45455" }} />
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#5FD98A55" }} />
        </div>
        <span style={{ fontFamily: fontMono, fontSize: "0.7rem", color: palette.muted }} className="ml-2">
          session — secure_shell
        </span>
      </div>
      <div className="p-5 min-h-[220px]" style={{ fontFamily: fontMono, fontSize: "0.85rem", lineHeight: 1.9 }}>
        {visibleLines.map((l, i) => (
          <div key={i} style={{ color: l.startsWith("$") ? palette.muted : palette.text }}>
            {l.startsWith("$") ? <span style={{ color: palette.amber }}>{l}</span> : l}
          </div>
        ))}
        {currentPartial !== null && (
          <div style={{ color: lines[lineIndex].startsWith("$") ? palette.amber : palette.text }}>
            {currentPartial}
            <span className="inline-block w-2 h-3 ml-0.5" style={{ background: palette.amber, animation: "blink 1s steps(1) infinite" }} />
          </div>
        )}
      </div>
    </div>
  );
}

// ---- Skill bar --------------------------------------------------------------

function SkillBar({ name, level, delay }) {
  const [width, setWidth] = useState(0);
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !seen) {
          setSeen(true);
          setTimeout(() => setWidth(level), delay);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [seen, level, delay]);

  return (
    <div ref={ref} className="mb-5">
      <div className="flex justify-between mb-1.5" style={{ fontFamily: fontMono, fontSize: "0.8rem" }}>
        <span style={{ color: palette.text }}>{name}</span>
        <span style={{ color: palette.amber }}>{width}%</span>
      </div>
      <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: palette.line }}>
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${width}%`, background: `linear-gradient(90deg, ${palette.amberDim}, ${palette.amber})` }}
        />
      </div>
    </div>
  );
}

// ---- Main component -----------------------------------------------------

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = NAV.map((n) => document.getElementById(n.id)).filter(Boolean);
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { threshold: 0.4 }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={{ background: palette.bg, color: palette.text, fontFamily: fontSans, minHeight: "100vh" }} className="relative">
      <style>{`
        @keyframes blink { 0%, 49% { opacity: 1 } 50%, 100% { opacity: 0 } }
        @keyframes scanline { 0% { transform: translateY(-100%); } 100% { transform: translateY(100%); } }
        html { scroll-behavior: smooth; }
        ::selection { background: ${palette.amber}; color: #0B0F14; }
      `}</style>

      {/* subtle grid backdrop */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.05]"
        style={{
          backgroundImage: `linear-gradient(${palette.text} 1px, transparent 1px), linear-gradient(90deg, ${palette.text} 1px, transparent 1px)`,
          backgroundSize: "44px 44px",
        }}
      />

      {/* Nav */}
      <header
        className="sticky top-0 z-40 backdrop-blur"
        style={{ background: `${palette.bg}CC`, borderBottom: `1px solid ${palette.line}` }}
      >
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2" style={{ fontFamily: fontMono }}>
            <Shield size={18} style={{ color: palette.amber }} />
            <span className="font-semibold tracking-tight">yafet_demeke</span>
          </div>
          <nav className="hidden md:flex items-center gap-1">
            {NAV.map((n) => (
              <button
                key={n.id}
                onClick={() => scrollTo(n.id)}
                className="px-3 py-1.5 rounded text-sm transition-colors"
                style={{
                  fontFamily: fontMono,
                  color: active === n.id ? palette.amber : palette.muted,
                  background: active === n.id ? `${palette.amber}12` : "transparent",
                }}
              >
                {n.label}
              </button>
            ))}
          </nav>
          <button className="md:hidden" onClick={() => setMenuOpen((v) => !v)} style={{ color: palette.text }}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden px-6 pb-4 flex flex-col gap-1">
            {NAV.map((n) => (
              <button
                key={n.id}
                onClick={() => scrollTo(n.id)}
                className="text-left px-3 py-2 rounded text-sm"
                style={{ fontFamily: fontMono, color: active === n.id ? palette.amber : palette.muted }}
              >
                {n.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="home" className="relative max-w-5xl mx-auto px-6 pt-16 md:pt-24 pb-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <Eyebrow>SECURE_CONNECTION_ESTABLISHED</Eyebrow>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4" style={{ fontFamily: fontMono }}>
            Yafet Demeke
          </h1>
          <p className="text-lg md:text-xl mb-6" style={{ color: palette.muted }}>
            Cybersecurity student focused on <span style={{ color: palette.text }}>network defense</span>,{" "}
            <span style={{ color: palette.text }}>applied cryptography</span>, and finding the gap before someone else does.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => scrollTo("projects")}
              className="flex items-center gap-2 px-5 py-2.5 rounded font-medium transition-transform hover:-translate-y-0.5"
              style={{ background: palette.amber, color: "#0B0F14", fontFamily: fontMono, fontSize: "0.9rem" }}
            >
              View case files <ChevronRight size={16} />
            </button>
            <button
              onClick={() => scrollTo("contact")}
              className="flex items-center gap-2 px-5 py-2.5 rounded font-medium transition-colors"
              style={{ border: `1px solid ${palette.line}`, color: palette.text, fontFamily: fontMono, fontSize: "0.9rem" }}
            >
              Get in touch
            </button>
          </div>
        </div>
        <div className="flex justify-center md:justify-end">
          <TerminalHero />
        </div>
      </section>

      {/* About */}
      <section id="about" className="max-w-5xl mx-auto px-6 py-20">
        <SectionHeading index="01" title="about.md" />
        <div className="grid md:grid-cols-3 gap-10">
          <div className="md:col-span-2 space-y-4" style={{ color: palette.muted, lineHeight: 1.8 }}>
            <p>
              I'm Yafet, a cybersecurity student who likes taking systems apart to understand how they break —
              then figuring out how to stop that from happening to someone else. Most of my learning happens
              outside the classroom: home-lab builds, CTF challenges, and reading incident write-ups line by line.
            </p>
            <p>
              I'm especially interested in the overlap between <span style={{ color: palette.text }}>network security</span>{" "}
              and <span style={{ color: palette.text }}>defensive tooling</span> — the kind of work where a small
              misconfiguration is the difference between a quiet Tuesday and an incident report.
            </p>
            <p>
              Right now I'm looking for internships, CTF teams, and open-source security projects to contribute to.
            </p>
          </div>
          <div className="rounded-lg p-5" style={{ background: palette.panel, border: `1px solid ${palette.line}` }}>
            <div className="flex items-center gap-2 mb-4" style={{ fontFamily: fontMono, fontSize: "0.8rem", color: palette.amber }}>
              <FileWarning size={14} /> QUICK_FACTS
            </div>
            <ul className="space-y-3 text-sm" style={{ color: palette.muted }}>
              <li className="flex justify-between"><span>Focus</span><span style={{ color: palette.text }}>Network Sec</span></li>
              <li className="flex justify-between"><span>Status</span><span style={{ color: palette.green }}>Open to work</span></li>
              <li className="flex justify-between"><span>Base</span><span style={{ color: palette.text }}>Addis Ababa, ET</span></li>
              <li className="flex justify-between"><span>Platform</span><span style={{ color: palette.text }}>Linux</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="max-w-5xl mx-auto px-6 py-20">
        <SectionHeading index="02" title="skills.log" />
        <div className="grid md:grid-cols-2 gap-x-16">
          {SKILLS.map((s, i) => (
            <SkillBar key={s.name} name={s.name} level={s.level} delay={i * 80} />
          ))}
        </div>
        <div className="mt-10">
          <div className="flex items-center gap-2 mb-4" style={{ fontFamily: fontMono, fontSize: "0.8rem", color: palette.amber }}>
            <ScanLine size={14} /> TOOLKIT
          </div>
          <div className="flex flex-wrap gap-2">
            {TOOLS.map((t) => (
              <span
                key={t}
                className="px-3 py-1.5 rounded text-sm"
                style={{ fontFamily: fontMono, color: palette.text, background: palette.panel, border: `1px solid ${palette.line}` }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="max-w-5xl mx-auto px-6 py-20">
        <SectionHeading index="03" title="case_files/" />
        <div className="grid md:grid-cols-2 gap-5">
          {PROJECTS.map((p) => (
            <a
              key={p.id}
              href={p.link}
              className="group rounded-lg p-6 flex flex-col transition-all hover:-translate-y-1"
              style={{ background: palette.panel, border: `1px solid ${palette.line}` }}
            >
              <div className="flex items-center justify-between mb-3">
                <span style={{ fontFamily: fontMono, fontSize: "0.75rem", color: palette.muted }}>{p.id}</span>
                <SeverityTag level={p.severity} />
              </div>
              <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: fontMono }}>{p.title}</h3>
              <p className="text-sm mb-4 flex-1" style={{ color: palette.muted, lineHeight: 1.7 }}>{p.summary}</p>
              <div className="flex items-center justify-between">
                <div className="flex gap-2 flex-wrap">
                  {p.stack.map((s) => (
                    <span key={s} style={{ fontFamily: fontMono, fontSize: "0.7rem", color: palette.amber }}>#{s}</span>
                  ))}
                </div>
                <ExternalLink size={14} style={{ color: palette.muted }} className="group-hover:translate-x-0.5 transition-transform" />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Experience / Log */}
      <section id="experience" className="max-w-5xl mx-auto px-6 py-20">
        <SectionHeading index="04" title="~/timeline" />
        <div className="relative pl-8" style={{ borderLeft: `1px solid ${palette.line}` }}>
          {LOG.map((entry, i) => (
            <div key={i} className="relative pb-10 last:pb-0">
              <div
                className="absolute -left-[41px] top-1 w-3.5 h-3.5 rounded-full"
                style={{ background: palette.bg, border: `2px solid ${palette.amber}` }}
              />
              <div style={{ fontFamily: fontMono, fontSize: "0.75rem", color: palette.amber }} className="mb-1">
                {entry.time}
              </div>
              <h3 className="font-semibold mb-1">{entry.title}</h3>
              <div className="text-sm mb-1" style={{ color: palette.muted }}>{entry.org}</div>
              <p className="text-sm" style={{ color: palette.muted, lineHeight: 1.7 }}>{entry.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-5xl mx-auto px-6 py-20">
        <SectionHeading index="05" title="contact.sh" />
        <div className="rounded-lg p-8 md:p-10" style={{ background: palette.panel, border: `1px solid ${palette.line}` }}>
          <div className="flex items-start gap-3 mb-6">
            <Lock size={18} style={{ color: palette.amber }} className="mt-1" />
            <div>
              <p style={{ color: palette.text }} className="mb-1 font-medium">Let's connect</p>
              <p style={{ color: palette.muted }} className="text-sm">
                Open to internships, CTF teams, and security-focused collaborations.
              </p>
            </div>
          </div>
          <div className="grid sm:grid-cols-3 gap-3">
            <a
              href="mailto:JaphethD299@gmail.com"
              className="flex items-center gap-2 px-4 py-3 rounded transition-colors"
              style={{ border: `1px solid ${palette.line}`, fontFamily: fontMono, fontSize: "0.85rem" }}
            >
              <Mail size={16} style={{ color: palette.amber }} /> Email
            </a>
            <a
              href="https://github.com/japhethd299-max"
              className="flex items-center gap-2 px-4 py-3 rounded transition-colors"
              style={{ border: `1px solid ${palette.line}`, fontFamily: fontMono, fontSize: "0.85rem" }}
            >
              <Github size={16} style={{ color: palette.amber }} /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/japhethd299"
              className="flex items-center gap-2 px-4 py-3 rounded transition-colors"
              style={{ border: `1px solid ${palette.line}`, fontFamily: fontMono, fontSize: "0.85rem" }}
            >
              <Linkedin size={16} style={{ color: palette.amber }} /> LinkedIn
            </a>
          </div>
        </div>
      </section>

      <footer className="max-w-5xl mx-auto px-6 py-8 flex items-center justify-between" style={{ borderTop: `1px solid ${palette.line}` }}>
        <span style={{ fontFamily: fontMono, fontSize: "0.75rem", color: palette.muted }}>
          © {new Date().getFullYear()} yafet_demeke — end_of_file
        </span>
        <div className="flex items-center gap-1.5" style={{ fontFamily: fontMono, fontSize: "0.75rem", color: palette.green }}>
          <Radio size={12} /> status: online
        </div>
      </footer>
    </div>
  );
}
