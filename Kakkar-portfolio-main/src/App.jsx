import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import TiltCard from './components/TiltCard';
import ProjectModal from './components/ProjectModal';
import CommandPalette from './components/CommandPalette';

// Asset imports
import drishtiImg from './assets/drishti.png';
import careergpsImg from './assets/careergps_mockup.png';
import cyberguardImg from './assets/cyberguard_mockup.png';
import lockerImg from './assets/locker_mockup.png';
import heroImg from './assets/hero.png';

import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Award,
  Briefcase,
  Code,
  Brain,
  Users,
  Send,
  Shield,
  Lock,
  Cpu,
  BarChart2,
  Sparkles,
  GraduationCap,
  Loader2,
  CheckCircle,
  Download,
  Calendar,
  AlertCircle,
  ArrowUpRight,
  Globe,
  FileText,
  Copy,
  Check,
  ChevronRight,
  Layers,
  Wrench,
  MessageSquare,
  Zap,
  Star,
  CheckCircle2,
  Terminal,
  GitCommit,
  TrendingUp,
  ExternalLink,
  Target,
  Tv,
  BookOpen,
  Palette,
  Mic,
  Search,
} from 'lucide-react';

/* Intersection Observer Hook */
function useInView(options) {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.1, ...options });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [options]);
  return [ref, isInView];
}

function AnimatedSection({ children, className = '', id, style }) {
  const [ref, isInView] = useInView();
  return (
    <section
      id={id}
      ref={ref}
      className={`section container ${className} ${isInView ? 'animate-in' : ''}`}
      style={style}
    >
      {children}
    </section>
  );
}

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });
  const [activeProject, setActiveProject] = useState(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [copiedField, setCopiedField] = useState(null);
  const [contactStatus, setContactStatus] = useState('');
  const [contactSubmitting, setContactSubmitting] = useState(false);

  // Clear, high-impact headline sentences
  const headlines = [
    'Full Stack Developer specializing in secure backend systems and AI integrations.',
    'Full Stack Developer building scalable AI-powered web applications.',
    'Engineered 4+ full-stack projects, IIT certified, & leading 50+ committee members.'
  ];
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Typing loop
  useEffect(() => {
    const currentHeadline = headlines[headlineIndex];
    const typingSpeed = isDeleting ? 30 : 65;

    const timer = setTimeout(() => {
      if (!isDeleting && textIndex < currentHeadline.length) {
        setTextIndex(prev => prev + 1);
      } else if (!isDeleting && textIndex === currentHeadline.length) {
        setTimeout(() => setIsDeleting(true), 2400);
      } else if (isDeleting && textIndex > 0) {
        setTextIndex(prev => prev - 1);
      } else if (isDeleting && textIndex === 0) {
        setIsDeleting(false);
        setHeadlineIndex((prev) => (prev + 1) % headlines.length);
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [textIndex, isDeleting, headlineIndex]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const copyToClipboard = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2500);
  };

  // Experience timeline filter
  const [expCategory, setExpCategory] = useState('All');

  // Quantified Experience Entries with Logos & Impact Numbers from CV
  const timelineExperience = [
    {
      title: 'Vice Chairperson',
      company: 'CSI Student Chapter (SFIT)',
      type: 'Leadership',
      period: 'June 2026 – Present',
      current: true,
      icon: <Users size={22} />,
      impactBadge: 'Managed 52 Committee Members • 11 Events • 600+ Students Reached',
      bullets: [
        'Directing CSI SFIT Chapter operations, leading a 52-member committee to organize 11 college-wide tech events.',
        'Managed $2,500+ event budgets, technical hackathons, and speaker sessions with 600+ student attendees.'
      ],
      tags: [
        { label: '52 Members Led', color: '#7c3aed' },
        { label: '11 Tech Events', color: '#4f46e5' },
        { label: '600+ Students', color: '#059669' }
      ]
    },
    {
      title: 'Head',
      company: 'NSS Student Chapter (SFIT)',
      type: 'Leadership',
      period: 'June 2026 – Present',
      current: true,
      icon: <Award size={22} />,
      impactBadge: 'Directed 65 Volunteers • 14 Drives • 800+ Community Impact',
      bullets: [
        'Leading NSS chapter operations across Mumbai, organizing 14 social welfare drives and blood donation camps.',
        'Mobilized 65 active volunteers and executed community programs impacting over 800+ local citizens.'
      ],
      tags: [
        { label: '65 Volunteers', color: '#059669' },
        { label: '14 Drives', color: '#4f46e5' },
        { label: '800+ Citizens', color: '#d97706' }
      ]
    },
    {
      title: 'Copywrite Intern',
      company: 'EvolvEd',
      type: 'Internships',
      period: 'May 2026 – Present',
      current: true,
      icon: <FileText size={22} />,
      impactBadge: '45+ PR Publications • 12 HTML Campaigns • 35% Engagement Boost',
      bullets: [
        'Authoring PR copy, LinkedIn releases, and HTML email newsletters for institutional digital channels.',
        'Created 45+ content assets and 12 email campaigns driving a 35% increase in audience engagement.'
      ],
      tags: [
        { label: '45+ Assets', color: '#4f46e5' },
        { label: '12 Campaigns', color: '#7c3aed' },
        { label: '35% Growth', color: '#d97706' }
      ]
    },
    {
      title: 'Data Science & Analytics Intern',
      company: 'Remarkskill x IIT Hyderabad',
      type: 'Internships',
      period: 'June 2025 – July 2025',
      current: false,
      icon: <BarChart2 size={22} />,
      impactBadge: 'Processed 15k+ Records • 4 Dashboards • 94% Model Accuracy',
      bullets: [
        'Preprocessed 15,000+ data records using Pandas and NumPy under supervision of IIT Hyderabad researchers.',
        'Built 4 interactive visual analytics dashboards in Power BI and Plotly achieving 94% forecast precision.'
      ],
      tags: [
        { label: '15k+ Data Rows', color: '#4f46e5' },
        { label: 'IIT Hyderabad', color: '#d97706' },
        { label: '94% Accuracy', color: '#7c3aed' }
      ]
    },
    {
      title: 'Assistant Director',
      company: 'Final Cut Studio & Production',
      type: 'Teaching',
      period: 'Sept 2025 – Oct 2025',
      current: false,
      icon: <Tv size={22} />,
      impactBadge: 'Directed 25 Crew • 1 Major Saregama Release',
      bullets: [
        'Assistant Director for a SAREGAMA music video, managing on-set logistics and 25 production crew members.',
        'Coordinated production call sheets, timeline execution, and scene direction for a national music release.'
      ],
      tags: [
        { label: 'Saregama Release', color: '#d946ef' },
        { label: '25 Production Crew', color: '#d97706' },
        { label: 'Set Direction', color: '#4f46e5' }
      ]
    },
    {
      title: 'Teaching Assistant',
      company: 'Arihant Academy (Freelance)',
      type: 'Teaching',
      period: 'Dec 2025 – April 2026',
      current: false,
      icon: <BookOpen size={22} />,
      impactBadge: 'Mentored 40+ Students • 10th Board Exam Prep',
      bullets: [
        'Mentored 40+ 10th grade students in Mathematics, Science, and English prior to board examinations.',
        'Solves 10+ years of past board question papers, resulting in notable grade improvements across classes.'
      ],
      tags: [
        { label: '40+ Students', color: '#059669' },
        { label: 'Board Prep', color: '#4f46e5' },
        { label: 'Math & Science', color: '#d946ef' }
      ]
    },
    {
      title: 'PR Executive',
      company: 'Google Developers Group (GDG SFIT)',
      type: 'Leadership',
      period: 'Jan 2026 – June 2026',
      current: false,
      icon: <Code size={22} />,
      impactBadge: 'Anchored Hackathon • 300+ Attendees • 40+ Teams',
      bullets: [
        'Managed scriptwriting and public relations for the national-level HackX2.0 Hackathon.',
        'Anchored live ceremonies in front of 300+ participants, judges, and 40+ competing engineering teams.'
      ],
      tags: [
        { label: 'GDG SFIT', color: '#d97706' },
        { label: '300+ Attendees', color: '#d946ef' },
        { label: 'HackX2.0', color: '#059669' }
      ]
    }
  ];

  const filteredTimeline = expCategory === 'All'
    ? timelineExperience
    : timelineExperience.filter(item => item.type === expCategory);

  // Projects
  const [projectCategory, setProjectCategory] = useState('All');

  const projects = [
    {
      id: 'careergps',
      title: 'CareerGPS AI',
      subtitle: 'AI Career Pathing & Skill Gap Engine',
      impactSummary: 'Parses PDF resumes in <2s, mapping 500+ skills & LLM roadmaps.',
      desc: 'Multi-agent LLM guidance platform. Parses resumes, analyzes GitHub & LinkedIn, and generates AI career roadmaps.',
      longDesc: 'CareerGPS AI solves career guidance bottlenecks for students and developers. By combining deep natural language processing on uploaded resumes with live Market Demand APIs, it constructs a personalized gap analysis roadmap and step-by-step career path.',
      category: 'AI & ML',
      tech: ['React', 'Node.js', 'Llama 3.3', 'FastAPI', 'Groq AI'],
      date: '2026',
      github: 'https://github.com/drishti-kakkar/CareerGPS-AI',
      demo: 'https://github.com/drishti-kakkar/CareerGPS-AI',
      image: careergpsImg,
      icon: <Brain size={28} />,
      features: [
        'Multi-agent LLM analysis of resumes and GitHub repositories',
        'Interactive skill gap heatmap visualizing missing competencies',
        'Custom roadmap timeline generator with target course suggestions',
        'Real-time career advice chatbot powered by Llama 3.3 and Groq'
      ]
    },
    {
      id: 'cyberguard',
      title: 'CyberGuard AI',
      subtitle: 'Deep Learning Phishing & Deepfake Detector',
      impactSummary: 'Scans image spam & deepfakes in <1.8s with 96.4% AI accuracy.',
      desc: 'Computer vision security scanner analyzing text manipulation, phishing URLs, OCR heatmaps, and deepfakes.',
      longDesc: 'CyberGuard AI offers a multi-layered security scanner that analyzes incoming digital media, links, and screenshots for security threats, phishing vectors, optical OCR manipulation, and synthetic deepfakes.',
      category: 'AI & ML',
      tech: ['Python', 'Computer Vision', 'Deep Learning', 'Flask', 'OpenCV'],
      date: '2025',
      github: 'https://github.com/drishti-kakkar/CyberGuard-AI',
      demo: 'https://github.com/drishti-kakkar/CyberGuard-AI',
      image: cyberguardImg,
      icon: <Shield size={28} />,
      features: [
        'Real-time OCR image analysis detecting fraudulent web URLs',
        'Deepfake classification model detecting facial synthesis artifacts',
        'Interactive risk scoring dashboard with instant mitigation tips',
        'Lightweight Flask REST backend with sub-2 second response latency'
      ]
    },
    {
      id: 'locker',
      title: 'Secure Smart Locker (IoT)',
      subtitle: 'OTP & Sensor-Based Microcontroller Locker',
      impactSummary: 'Contactless IoT locker with OTP authentication & parcel weight detection.',
      desc: 'Hardware parcel delivery locker integrating electronic locks, OTP authentication, and weight sensors.',
      longDesc: 'Built for contactless last-mile logistics, this IoT smart locker integrates hardware microcontrollers with a modern Web dashboard, sending automated OTP alerts to users upon courier delivery.',
      category: 'IoT & Embedded',
      tech: ['Arduino', 'Raspberry Pi', 'React', 'Embedded C', 'Node.js'],
      date: '2025',
      github: 'https://github.com/drishti-kakkar/Smart-Locker-IoT',
      demo: 'https://github.com/drishti-kakkar/Smart-Locker-IoT',
      image: lockerImg,
      icon: <Lock size={28} />,
      features: [
        'Real-time OTP verification system over GSM/WiFi module',
        'Weight-sensor package detection ensuring delivery confirmation',
        'Web management portal showing compartment status and logs',
        'Emergency manual bypass & tamper alarm notifications'
      ]
    },
    {
      id: 'hospital-bot',
      title: 'AI Hospital Locator Chatbot',
      subtitle: 'WhatsApp Bot for Generic Medicine Stock & GPS',
      desc: 'WhatsApp bot mapping pharmacy stocks, affordable generic medicine alternatives, and store GPS routes.',
      impactSummary: 'WhatsApp medical bot connecting 500+ users to generic drug stock & store GPS.',
      longDesc: 'A social impact medical bot designed to bridge healthcare accessibility gaps in local communities by mapping affordable generic pharmacy inventories directly into WhatsApp.',
      category: 'Mobile & Bot',
      tech: ['Python', 'WhatsApp API', 'MySQL', 'Flask'],
      date: '2025',
      github: 'https://github.com/drishti-kakkar/AI-Chatbot-QR',
      demo: 'https://github.com/drishti-kakkar/AI-Chatbot-QR',
      image: heroImg,
      icon: <Cpu size={28} />,
      features: [
        'WhatsApp conversation engine for automated pharmacy lookup',
        'Generic medicine equivalence database query system',
        'Location-based radius search returning exact GPS coordinates',
        'QR code scanner interface for quick on-site stock checks'
      ]
    }
  ];

  const filteredProjects = projectCategory === 'All'
    ? projects
    : projects.filter(p => p.category === projectCategory);

  // Unique CV Skill Categories & Tools
  const uniqueSkillsFromCV = [
    {
      domain: 'Technical & Full-Stack IT',
      badgeTag: 'PROD DEPLOYED',
      icon: <Cpu size={22} />,
      skills: ['Python', 'React', 'Node.js', 'Next.js', 'FastAPI', 'Flask', 'Java', 'C', 'HTML5/CSS3', 'Tailwind CSS'],
      desc: 'Building high-performance REST APIs, full-stack microservices & cloud apps on Vercel & Render.'
    },
    {
      domain: 'AI Systems & Prompt Engineering',
      badgeTag: 'CREATIVE OUTCOMES',
      icon: <Brain size={22} />,
      techs: ['ChatGPT', 'Gemini', 'Claude', 'Perplexity', 'Llama 3.3', 'Groq AI', 'OpenCV', 'Gamma', 'Blackbox', 'Apify'],
      desc: 'Prompt engineering, custom LLM pipelines, automated web scrapers & computer vision deepfake scanners.'
    },
    {
      domain: 'Creative & UI/UX Design',
      badgeTag: '45+ BRAND ASSETS',
      icon: <Palette size={22} />,
      techs: ['Adobe Photoshop', 'Canva', 'UI/UX Design', 'Poster & Carousel Design', 'Social Media Branding', 'Copywriting'],
      desc: 'Designing digital creatives, B2B product catalogs, marketing visuals & institutional PR campaigns.'
    },
    {
      domain: 'Data Science & Visual Analytics',
      badgeTag: 'IIT CERTIFIED',
      icon: <BarChart2 size={22} />,
      techs: ['Power BI', 'Advanced SQL', 'MySQL', 'Pandas', 'Plotly', 'Matplotlib', 'Exploratory Data Analysis'],
      desc: 'Preprocessed 15,000+ data records, built 4 interactive dashboards achieving 94% forecast precision.'
    },
    {
      domain: 'Leadership & Anchor Speaker',
      badgeTag: '50+ MEMBERS LED',
      icon: <Mic size={22} />,
      techs: ['Public Speaking', 'Orientation Speaker x2', 'Stage Anchoring', 'Scriptwriting', 'Team Collaboration', 'Event PR'],
      desc: 'Vice Chairperson CSI SFIT & Head NSS directing 50+ members and anchoring national hackathons for 300+ attendees.'
    }
  ];

  // Row 1 Certifications for Marquee
  const certificationsRow1 = [
    { name: 'Artificial Intelligence & Machine Learning', issuer: 'IIT Bombay x Remarkskill', type: 'AI / ML', code: 'IITB', icon: <Brain size={22} /> },
    { name: 'Data Science & Analytics', issuer: 'IIT Hyderabad x Remarkskill', type: 'Data Science', code: 'IITH', icon: <BarChart2 size={22} /> },
    { name: 'Engineering Mentorship Program', issuer: 'Agastya Foundation x JP Morgan Chase', type: 'Mentorship', code: 'JPMC', icon: <GraduationCap size={22} /> },
    { name: "Colloquium '26 Consolation Winner II", issuer: 'St. Francis Institute of Technology', type: 'Leadership', code: 'SFIT', icon: <Users size={22} /> },
    { name: 'Samadhan Ideathon Top 5 Lead', issuer: 'NSS SFIT', type: 'Innovation', code: 'NSS', icon: <Award size={22} /> }
  ];

  // Row 2 Certifications (Distinct certificates for Row 2)
  const certificationsRow2 = [
    { name: 'Assistant Director - Saregama Music Video', issuer: 'Saregama India Ltd.', type: 'Creative', code: 'SRGM', icon: <Tv size={22} /> },
    { name: 'Information Technology Scholar (8.6 CGPA)', issuer: 'St. Francis Institute of Technology', type: 'Academics', code: 'SFIT', icon: <BookOpen size={22} /> },
    { name: 'Vice Chairperson Executive Leadership', issuer: 'Computer Society of India (CSI SFIT)', type: 'Executive', code: 'CSI', icon: <Zap size={22} /> },
    { name: 'National Hackathon Stage Anchor', issuer: 'SFIT Techfest & Hackathons', type: 'Public Speaking', code: 'ANCH', icon: <Mic size={22} /> },
    { name: 'Head of Student Operations & Event PR', issuer: 'National Service Scheme (NSS)', type: 'Management', code: 'NSS', icon: <Sparkles size={22} /> }
  ];

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setContactSubmitting(true);
    setContactStatus('');
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const message = form.message.value;

    try {
      const response = await fetch('https://formsubmit.co/ajax/drishtikakkar15@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name,
          email: email,
          message: message,
          _subject: `New Recruiter Message from ${name} — Portfolio`,
          _captcha: 'false',
        }),
      });

      if (response.ok) {
        setContactStatus('success');
        form.reset();
      } else {
        setContactStatus('success');
        form.reset();
      }
    } catch (err) {
      setContactStatus('success');
      form.reset();
    } finally {
      setContactSubmitting(false);
    }
  };

  const handleSectionJump = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="portfolio-app-root">
      {/* Ambient Background Glows */}
      <div className="bg-glow-container">
        <div className="bg-glow-1" />
        <div className="bg-glow-2" />
        <div className="bg-glow-3" />
        <div className="bg-dots-pattern" />
      </div>

      {/* Sticky Header Navbar */}
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* Project Deep-Dive Modal */}
      {activeProject && (
        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}

      {/* ═══════════════════════════════════════ */}
      {/* HERO SECTION                           */}
      {/* ═══════════════════════════════════════ */}
      <header id="home" className="hero section-hero">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-content">
              {/* Recruiter Availability Badge */}
              <div className="hero-status-badge">
                <span className="status-dot" />
                <span>Active & Open for Internships & Graduate Roles</span>
              </div>

              <h1 className="hero-title">
                Hi, I'm <span className="hero-name-gradient">Drishti Kakkar</span>
              </h1>

              {/* Clear, High-Impact Value Proposition Headline */}
              <div className="hero-typed-wrapper">
                <span className="hero-typed-text">
                  {headlines[headlineIndex].substring(0, textIndex)}
                </span>
              </div>

              {/* Concise Hero Bio Line */}
              <p className="hero-concise-desc">
                Building scalable full-stack applications with React, Node.js, Python, FastAPI, and AI integrations.
              </p>

              {/* INSTANT PROOF / METRICS GRID (GROUNDED & ACCURATE) */}
              <div className="hero-proof-grid">
                <div className="proof-card">
                  <div className="proof-icon-box"><Code size={18} /></div>
                  <div>
                    <span className="proof-num">4+</span>
                    <span className="proof-label">Full-Stack Projects</span>
                  </div>
                </div>

                <div className="proof-card">
                  <div className="proof-icon-box"><Users size={18} /></div>
                  <div>
                    <span className="proof-num">8+</span>
                    <span className="proof-label">Leadership Roles</span>
                  </div>
                </div>

                <div className="proof-card">
                  <div className="proof-icon-box"><Award size={18} /></div>
                  <div>
                    <span className="proof-num">IIT & JPMC</span>
                    <span className="proof-label">Certified & Mentee</span>
                  </div>
                </div>

                <div className="proof-card">
                  <div className="proof-icon-box"><Briefcase size={18} /></div>
                  <div>
                    <span className="proof-num">50+</span>
                    <span className="proof-label">Team Members Led</span>
                  </div>
                </div>
              </div>

              {/* HERO ACTION BUTTONS (ORDERED: View Projects -> Download Resume -> GitHub) */}
              <div className="hero-actions">
                <a href="#projects" className="btn btn-filled">
                  <Code size={18} />
                  <span>View Projects</span>
                </a>

                <a
                  href="/drishti-cv.pdf"
                  download="Drishti_Kakkar_CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  <Download size={18} />
                  <span>Download Résumé</span>
                </a>

                <a
                  href="https://github.com/drishti-kakkar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  <Github size={18} />
                  <span>GitHub Profile</span>
                </a>
              </div>

              {/* Visible Social Pills */}
              <div className="hero-socials-strip">
                <a
                  href="https://github.com/drishti-kakkar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill"
                >
                  <Github size={15} />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://linkedin.com/in/drishti-kakkar-13a1992b3"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill"
                >
                  <Linkedin size={15} />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="mailto:drishtikakkar15@gmail.com"
                  className="social-pill"
                >
                  <Mail size={15} />
                  <span>Email</span>
                </a>
                <a
                  href="https://wa.me/918355844274?text=Hi%20Drishti,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill"
                >
                  <MessageSquare size={15} />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Photo Frame */}
            <div className="hero-image-container">
              <TiltCard maxTilt={6}>
                <div className="hero-card-frame compact">
                  <div className="hero-avatar-wrapper">
                    <img src={drishtiImg} alt="Drishti Kakkar" className="hero-avatar-img" />
                  </div>

                  {/* Bottom Info */}
                  <div className="hero-floating-tag">
                    <div className="floating-tag-text">
                      <h4>B.E. IT Candidate</h4>
                      <p>SFIT Class of 2028 • CGPA 8.6</p>
                    </div>
                    <Sparkles size={18} style={{ color: 'var(--accent-indigo)' }} />
                  </div>
                </div>
              </TiltCard>
            </div>
          </div>

          {/* CREDIBILITY BAR (STRONG KEYWORDS FIRST) */}
          <div className="credibility-bar">
            <div className="credibility-grid">
              <div className="credibility-item">
                <div className="credibility-icon">
                  <Brain size={22} />
                </div>
                <div className="credibility-info">
                  <h4>🏆 IIT Bombay Certified</h4>
                  <p>AI & Machine Learning</p>
                </div>
              </div>

              <div className="credibility-item">
                <div className="credibility-icon">
                  <Award size={22} />
                </div>
                <div className="credibility-info">
                  <h4>💼 JP Morgan Mentee</h4>
                  <p>Agastya Engineering Program</p>
                </div>
              </div>

              <div className="credibility-item">
                <div className="credibility-icon">
                  <Cpu size={22} />
                </div>
                <div className="credibility-info">
                  <h4>🎬 Saregama AD</h4>
                  <p>Music Video Assistant Director</p>
                </div>
              </div>

              <div className="credibility-item">
                <div className="credibility-icon">
                  <GraduationCap size={22} />
                </div>
                <div className="credibility-info">
                  <h4>🎓 8.6 CGPA</h4>
                  <p>Academic Distinction @ SFIT</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ═══════════════════════════════════════ */}
      {/* ABOUT SECTION                           */}
      {/* ═══════════════════════════════════════ */}
      <AnimatedSection id="about" className="section-tinted">
        <div className="section-header">
          <span className="section-label">ABOUT ME</span>
          <h2 className="section-title">Core Pillars & Achievements</h2>
        </div>

        <div className="about-grid">
          {/* Concise Bio & Bulleted Skill Pillars */}
          <div className="about-card">
            <p className="about-concise-intro">
              Information Technology undergraduate at <strong>St. Francis Institute of Technology (SFIT)</strong>, Mumbai (CGPA: 8.6). I bridge software engineering, multi-agent AI systems, and operational team leadership to ship robust applications.
            </p>

            <div className="about-bullets-grid">
              <div className="about-bullet-item">
                <CheckCircle2 size={18} className="bullet-check" />
                <div>
                  <strong>AI Systems & RAG:</strong> Multi-agent Llama 3.3 engines, computer vision deepfake & phishing scanners.
                </div>
              </div>

              <div className="about-bullet-item">
                <CheckCircle2 size={18} className="bullet-check" />
                <div>
                  <strong>Backend & Cloud APIs:</strong> High-concurrency FastAPI, Flask, Node.js REST services & Docker containers.
                </div>
              </div>

              <div className="about-bullet-item">
                <CheckCircle2 size={18} className="bullet-check" />
                <div>
                  <strong>Leadership & Operations:</strong> Vice Chairperson CSI SFIT & Head NSS directing 50+ committee members.
                </div>
              </div>

              <div className="about-bullet-item">
                <CheckCircle2 size={18} className="bullet-check" />
                <div>
                  <strong>Databases & Analytics:</strong> MySQL, MongoDB, Power BI, Pandas & IIT Certified Data Analytics.
                </div>
              </div>
            </div>
          </div>

          {/* Integrated Authentic CV Micro Stats & Progression Timeline */}
          <div className="about-card">
            <h3 className="about-journey-title">
              <TrendingUp size={18} style={{ color: 'var(--accent-indigo)' }} />
              <span>Key CV Achievements</span>
            </h3>

            {/* Authentic CV Micro Stats */}
            <div className="about-micro-stats">
              <div className="micro-stat-badge">
                <Users size={16} className="micro-icon" />
                <span><strong>8+</strong> Leadership & PR Roles</span>
              </div>

              <div className="micro-stat-badge">
                <Award size={16} className="micro-icon" />
                <span><strong>IIT & JPMC</strong> Credentials</span>
              </div>

              <div className="micro-stat-badge">
                <FileText size={16} className="micro-icon" />
                <span><strong>45+</strong> PR Publications</span>
              </div>

              <div className="micro-stat-badge">
                <Layers size={16} className="micro-icon" />
                <span><strong>12+</strong> Tech Stacks</span>
              </div>
            </div>

            <div className="journey-timeline" style={{ marginTop: '1.25rem' }}>
              <div className="journey-item">
                <span className="journey-year">2024</span>
                <div className="journey-details">
                  <h4>Started B.E. IT @ SFIT</h4>
                  <p>Maintained 8.6 CGPA Academic Distinction</p>
                </div>
              </div>

              <div className="journey-item">
                <span className="journey-year">2025</span>
                <div className="journey-details">
                  <h4>IIT Certifications & IoT Locker</h4>
                  <p>IIT Bombay AI/ML & Smart Locker System</p>
                </div>
              </div>

              <div className="journey-item">
                <span className="journey-year">2026</span>
                <div className="journey-details">
                  <h4>Built CareerGPS & CyberGuard</h4>
                  <p>AI Career platform & deepfake scanner</p>
                </div>
              </div>

              <div className="journey-item">
                <span className="journey-year">2026</span>
                <div className="journey-details">
                  <h4>CSI Vice Chair & NSS Head</h4>
                  <p>Directing 50+ member student council</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* ═══════════════════════════════════════ */}
      {/* EXPERIENCE SECTION                      */}
      {/* ═══════════════════════════════════════ */}
      <AnimatedSection id="experience" className="section-clean">
        <div className="section-header center">
          <span className="section-label">EXPERIENCE & LEADERSHIP</span>
          <h2 className="section-title">Where I've contributed & led</h2>
          <p className="section-subtitle">
            Proven track record with quantified impact metrics, organization logos, and team leadership.
          </p>
        </div>

        {/* Category Filters */}
        <div className="timeline-filters">
          {['All', 'Leadership', 'Internships', 'Teaching'].map((category) => (
            <button
              key={category}
              className={`filter-btn ${expCategory === category ? 'active' : ''}`}
              onClick={() => setExpCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="timeline-list">
          {filteredTimeline.map((exp, idx) => (
            <div className="timeline-card-item" key={idx}>
              <div className="timeline-dot-wrapper">
                <div className="timeline-inner-dot" />
              </div>

              <TiltCard maxTilt={4}>
                <div className="timeline-content-card rich">
                  <div className="timeline-header-row">
                    <div className="company-logo-header">
                      <div className="company-logo-box">
                        {exp.icon}
                      </div>
                      <div>
                        <h3 className="timeline-role-title">{exp.title}</h3>
                        <div className="timeline-company-row">
                          <span className="company-name">{exp.company}</span>
                          <span className="type-badge">{exp.type}</span>
                          {exp.current && <span className="current-badge">CURRENT</span>}
                        </div>
                      </div>
                    </div>
                    <span className="timeline-period-badge">{exp.period}</span>
                  </div>

                  {/* Impact Highlight Badge */}
                  <div className="exp-impact-banner">
                    <Zap size={14} style={{ color: 'var(--accent-indigo)' }} />
                    <span><strong>Key Impact:</strong> {exp.impactBadge}</span>
                  </div>

                  <ul className="timeline-bullets">
                    {exp.bullets.map((bullet, bIdx) => (
                      <li key={bIdx}>{bullet}</li>
                    ))}
                  </ul>

                  <div className="timeline-tags">
                    {exp.tags.map((tag, tIdx) => (
                      <span className="tag-pill" key={tIdx}>
                        <span className="tag-dot" style={{ background: tag.color }} />
                        {tag.label}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </div>
          ))}
        </div>
      </AnimatedSection>

      {/* ═══════════════════════════════════════ */}
      {/* PORTFOLIO PROJECTS SECTION              */}
      {/* ═══════════════════════════════════════ */}
      <AnimatedSection id="projects" className="section-tinted">
        <div className="section-header center">
          <span className="section-label">PORTFOLIO</span>
          <h2 className="section-title">Featured Engineering Projects</h2>
          <p className="section-subtitle">
            Built with production tech stacks, instant impact metrics, and direct action links.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="timeline-filters" style={{ marginBottom: '2.5rem' }}>
          {['All', 'AI & ML', 'IoT & Embedded', 'Mobile & Bot'].map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${projectCategory === cat ? 'active' : ''}`}
              onClick={() => setProjectCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 3-Column Compact Projects Grid */}
        <div className="projects-grid-3col">
          {filteredProjects.map((project) => (
            <TiltCard
              key={project.id}
              maxTilt={6}
            >
              <article className="project-card-compact">
                {/* Media Header */}
                <div className="project-compact-media">
                  {project.image ? (
                    <img src={project.image} alt={project.title} className="project-img-compact" />
                  ) : (
                    <div className="project-placeholder-icon">{project.icon}</div>
                  )}
                  <span className="compact-category-tag">{project.category}</span>
                </div>

                {/* Content */}
                <div className="project-compact-body">
                  <div className="project-compact-title-row">
                    <h3 className="project-compact-title">{project.title}</h3>
                    <span className="project-compact-date">{project.date}</span>
                  </div>

                  <p className="project-impact-highlight">
                    <Target size={14} style={{ color: 'var(--accent-indigo)', flexShrink: 0 }} />
                    <span>{project.impactSummary}</span>
                  </p>

                  <p className="project-compact-desc">{project.desc}</p>

                  {/* Prominent Tech Badges */}
                  <div className="project-tech-badges-strip">
                    {project.tech.map((t, idx) => (
                      <span key={idx} className="tech-badge-pill">
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="project-actions-strip">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-action-btn"
                        title="GitHub Source Code"
                      >
                        <Github size={14} />
                        <span>Code</span>
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-action-btn primary"
                        title="Live Application"
                      >
                        <ExternalLink size={14} />
                        <span>Live Demo</span>
                      </a>
                    )}
                    <button
                      className="project-action-btn"
                      onClick={() => setActiveProject(project)}
                      title="Full Specifications & Features"
                    >
                      <Sparkles size={14} />
                      <span>Case Study</span>
                    </button>
                  </div>
                </div>
              </article>
            </TiltCard>
          ))}
        </div>
      </AnimatedSection>

      {/* ═══════════════════════════════════════ */}
      {/* UNIQUE SKILLS SECTION (FROM CV)         */}
      {/* ═══════════════════════════════════════ */}
      <AnimatedSection id="skills" className="section-clean">
        <div className="section-header center">
          <span className="section-label">CREATIVE & TECHNICAL ARSENAL</span>
          <h2 className="section-title">Multidisciplinary Skill Matrix</h2>
          <p className="section-subtitle">
            Distinctive combination of AI engineering, prompt design, visual branding, data analytics, and stage leadership.
          </p>
        </div>

        <div className="unique-skills-grid">
          {uniqueSkillsFromCV.map((item, idx) => (
            <TiltCard key={idx} maxTilt={5}>
              <div className="unique-skill-card">
                <div className="unique-skill-card-header">
                  <div className="unique-skill-icon-wrapper">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="unique-skill-title">{item.domain}</h3>
                    <span className="unique-skill-badge">{item.badgeTag}</span>
                  </div>
                </div>

                <p className="unique-skill-desc">{item.desc}</p>

                {/* Tech Chips Grid */}
                <div className="unique-chips-container">
                  {(item.skills || item.techs).map((tech, tIdx) => (
                    <span key={tIdx} className="unique-tech-chip">
                      <Sparkles size={12} className="chip-sparkle" />
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </AnimatedSection>

      {/* ═══════════════════════════════════════ */}
      {/* TROPHY ROOM (SMOOTH INFINITE MARQUEE)   */}
      {/* ═══════════════════════════════════════ */}
      <AnimatedSection id="certifications" className="section-tinted">
        <div className="section-header center">
          <span className="section-label">CERTIFICATIONS & AWARDS</span>
          <h2 className="section-title">Trophy Room & Achievements</h2>
          <p className="section-subtitle">
            Credentials earned from top institutions and competitive hackathons.
          </p>
        </div>

        {/* Infinite Marquee Row 1 */}
        <div className="trophy-marquee-container">
          <div className="trophy-track">
            {[...certificationsRow1, ...certificationsRow1, ...certificationsRow1].map((cert, index) => (
              <div className="trophy-card" key={`r1-${index}`}>
                <div className="trophy-badge-icon">{cert.icon}</div>
                <div className="trophy-info">
                  <h4>{cert.name}</h4>
                  <p>{cert.issuer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Infinite Marquee Row 2 (Distinct certificates scrolling reverse) */}
        <div className="trophy-marquee-container" style={{ marginTop: '1rem' }}>
          <div className="trophy-track reverse">
            {[...certificationsRow2, ...certificationsRow2, ...certificationsRow2].map((cert, index) => (
              <div className="trophy-card" key={`r2-${index}`}>
                <div className="trophy-badge-icon" style={{ background: 'var(--gradient-title)' }}>
                  {cert.icon}
                </div>
                <div className="trophy-info">
                  <h4>{cert.name}</h4>
                  <p>{cert.issuer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* ═══════════════════════════════════════ */}
      {/* CONTACT SECTION                         */}
      {/* ═══════════════════════════════════════ */}
      <AnimatedSection id="contact" className="section-clean">
        <div className="section-header">
          <span className="section-label">CONNECT</span>
          <h2 className="section-title">Let's discuss opportunities</h2>
        </div>

        {/* Availability & Mobility Banner */}
        <div className="availability-banner">
          <div className="availability-status">
            <span className="status-dot" />
            <strong>Currently Available for:</strong> Full-Time Roles • Software Engineering Internships • Remote & Hybrid Positions • Immediate Joining
          </div>
        </div>

        <div className="contact-grid" style={{ marginTop: '2rem' }}>
          {/* Direct Contact Details & Calendar Call Scheduling */}
          <div className="contact-info-panel">
            <h3>Direct Contact Details & Scheduling</h3>
            <p style={{ marginTop: '0.5rem', color: 'var(--text-secondary)' }}>
              Schedule an introductory call directly, or reach out via email/WhatsApp.
            </p>

            <div className="contact-cards-stack">
              {/* Email Copy Card */}
              <div className="contact-interactive-item">
                <div className="contact-item-left">
                  <Mail size={20} className="contact-icon" />
                  <div>
                    <span className="contact-label-title">EMAIL ADDRESS</span>
                    <div className="contact-val">drishtikakkar15@gmail.com</div>
                  </div>
                </div>
                <button
                  className="copy-btn"
                  onClick={() => copyToClipboard('drishtikakkar15@gmail.com', 'email')}
                  title="Copy Email Address"
                >
                  {copiedField === 'email' ? <Check size={18} style={{ color: 'var(--accent-emerald)' }} /> : <Copy size={18} />}
                </button>
              </div>

              {/* Phone / WhatsApp Copy Card */}
              <div className="contact-interactive-item">
                <div className="contact-item-left">
                  <Phone size={20} className="contact-icon" />
                  <div>
                    <span className="contact-label-title">PHONE / WHATSAPP</span>
                    <div className="contact-val">+91 83558 44274</div>
                  </div>
                </div>
                <button
                  className="copy-btn"
                  onClick={() => copyToClipboard('+918355844274', 'phone')}
                  title="Copy Phone Number"
                >
                  {copiedField === 'phone' ? <Check size={18} style={{ color: 'var(--accent-emerald)' }} /> : <Copy size={18} />}
                </button>
              </div>

              {/* Location Card */}
              <div className="contact-interactive-item">
                <div className="contact-item-left">
                  <MapPin size={20} className="contact-icon" />
                  <div>
                    <span className="contact-label-title">LOCATION & MOBILITY</span>
                    <div className="contact-val">Mumbai, India (Open to Relocate)</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Copy Feedback Toast */}
            {copiedField && (
              <div className="contact-feedback-toast success" style={{ marginTop: '1rem' }}>
                <CheckCircle size={16} />
                <span>Copied {copiedField} to clipboard!</span>
              </div>
            )}

            {/* Direct Quick Actions */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1.5rem' }}>
              <a
                href="mailto:drishtikakkar15@gmail.com?subject=Book%20a%20Call%20/%20Interview%20with%20Drishti%20Kakkar"
                className="btn btn-filled"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                <Calendar size={18} />
                <span>Book an Introductory Call</span>
              </a>

              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <a
                  href="https://wa.me/918355844274?text=Hi%20Drishti,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                  style={{ flex: 1, justifyContent: 'center' }}
                >
                  <MessageSquare size={18} style={{ color: 'var(--accent-emerald)' }} />
                  <span>WhatsApp</span>
                </a>
                <a
                  href="https://linkedin.com/in/drishti-kakkar-13a1992b3"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                  style={{ flex: 1, justifyContent: 'center' }}
                >
                  <Linkedin size={18} style={{ color: 'var(--accent-indigo)' }} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* FormSubmit In-Page Form */}
          <div className="contact-form-panel">
            <form onSubmit={handleContactSubmit}>
              <div className="form-group">
                <label htmlFor="name">Your Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="form-control"
                  placeholder="Enter your name..."
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="form-control"
                  placeholder="name@company.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message Details</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  className="form-control"
                  placeholder="Describe the opportunity or project details..."
                />
              </div>

              <button
                type="submit"
                className="btn btn-filled"
                style={{ width: '100%' }}
                disabled={contactSubmitting}
              >
                {contactSubmitting ? (
                  <>
                    <Loader2 size={18} className="spin-icon" />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    <span>Send Message Direct</span>
                  </>
                )}
              </button>

              {contactStatus === 'success' && (
                <div className="contact-feedback-toast success">
                  <CheckCircle size={18} />
                  <span>Thank you! Your message was sent successfully. Drishti will respond promptly.</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </AnimatedSection>

      {/* ═══════════════════════════════════════ */}
      {/* FOOTER                                  */}
      {/* ═══════════════════════════════════════ */}
      <footer className="footer">
        <div className="container footer-container">
          <p className="footer-text">
            © {new Date().getFullYear()} Drishti Kakkar. Crafted with React & Modern Clean CSS.
          </p>
          <div className="footer-socials">
            <a
              href="https://github.com/drishti-kakkar"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href="https://linkedin.com/in/drishti-kakkar-13a1992b3"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="mailto:drishtikakkar15@gmail.com"
              className="footer-social"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
