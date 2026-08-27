'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Code2, Server, Cpu, Layers, Terminal, 
  Mail, Zap, ShieldCheck, ArrowRight, GraduationCap, 
  ExternalLink, Layout, Database, Wrench
} from 'lucide-react';

// Custom SVG component
function GithubIcon({ size = 20 }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState('all');

  // Animation Variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  // Projects List with updated descriptions and titles
  const projects = [
    {
      id: 1,
      title: "Nation Scope News",
      category: "fullstack",
      description: "Full-stack digital news platform featuring dynamic article indexing, media content management, relational database handling, and secure web services. This is the most recent in a series of journalism websites created while working at the Media Hub Eldoret office as an IT professional creating and updating journalism web platforms.",
      tags: ["React / Next.js", "Python / Flask", "PostgreSQL", "Database Design", "JWT"],
      demoUrl: "https://nationscopenews.africa/",
      githubUrl: "#"
    },
    {
      id: 2,
      title: "Hubz News",
      category: "fullstack",
      description: "Full-stack digital news platform featuring dynamic article indexing, media content management, relational database handling, and secure web services. This is the most recent in a series of journalism websites created while working at the Media Hub Eldoret office as an IT professional creating and updating journalism web platforms.",
      tags: ["React / Next.js", "Python / Flask", "PostgreSQL", "Database Design", "JWT"],
      demoUrl: "https://hubz-8kor.onrender.com/",
      githubUrl: "#"
    },
    {
      id: 3,
      title: "Patomax Portal",
      category: "fullstack",
      description: "Full-stack web application showcasing custom database architecture, secure payment request flows, role-based auth, and API integrations. It is also recent in a series of websites used to resell airtime and data bundles from Safaricom to any network.",
      tags: ["Full Stack", "PostgreSQL", "MPESA Integration", "RESTful API"],
      demoUrl: "https://patomax.onrender.com/",
      githubUrl: "#"
    },
    {
      id: 4,
      title: "Note App",
      category: "static",
      description: "Personalized application from FAB Software allowing users to save a daily to-do list, receive daily quotes, and sync events to the calendar.",
      tags: ["React / Next.js", "Tailwind CSS", "Personalized Apps", "Static Web"],
      demoUrl: "https://note-app-du30.onrender.com/",
      githubUrl: "#"
    },
    {
      id: 5,
      title: "Portfolio Website",
      category: "static",
      description: "This portfolio website showcasing my full-stack expertise, engineering projects, and IT support capabilities.",
      tags: ["Vite / React", "Tailwind CSS", "Framer Motion", "Client Interface"],
      demoUrl: "https://cv-hp9a.onrender.com",
      githubUrl: "#"
    }
  ];

  const filteredProjects = activeTab === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeTab);

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen font-sans selection:bg-cyan-500 selection:text-slate-950 antialiased overflow-x-hidden">
      
      {/* Dynamic Vibrant Background Glows */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[900px] h-[350px] sm:h-[500px] bg-gradient-to-tr from-emerald-500/20 via-teal-500/15 to-cyan-500/20 blur-[80px] sm:blur-[140px] rounded-full"></div>
        <div className="absolute top-1/3 -left-20 w-[250px] sm:w-[400px] h-[250px] sm:h-[400px] bg-emerald-600/15 blur-[70px] sm:blur-[120px] rounded-full"></div>
        <div className="absolute top-2/3 -right-20 w-[250px] sm:w-[450px] h-[250px] sm:h-[450px] bg-cyan-600/15 blur-[70px] sm:blur-[130px] rounded-full"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-6 md:py-12">
        
        {/* Header Navigation */}
        <header className="flex flex-col sm:flex-row justify-between items-center gap-4 py-4 mb-10 sm:mb-16 border-b border-slate-800/80 backdrop-blur-xl sticky top-0 bg-slate-950/85 z-50 rounded-b-xl px-4">
          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start">
            <div className="flex items-center gap-3">
              <img 
                src="/logo.png" 
                alt="FAB Software Solutions Logo" 
                width={40} 
                height={40} 
                className="rounded-xl border border-emerald-500/30 object-contain shadow-md shadow-emerald-500/10 sm:w-12 sm:h-12"
              />
              <span className="font-bold tracking-wide text-base sm:text-lg bg-gradient-to-r from-slate-100 via-emerald-200 to-cyan-300 bg-clip-text text-transparent">
                FAB Software Solutions
              </span>
            </div>
            <a href="#contact" className="sm:hidden min-h-[38px] inline-flex items-center justify-center px-3 py-1.5 bg-gradient-to-r from-emerald-500 to-cyan-400 text-slate-950 font-bold rounded-lg text-xs">
              Let's Talk
            </a>
          </div>

          <nav className="hidden md:flex gap-8 text-sm text-slate-200 font-medium">
            <a href="#about" className="hover:text-emerald-400 transition-colors">About</a>
            <a href="#expertise" className="hover:text-emerald-400 transition-colors">Core Expertise</a>
            <a href="#projects" className="hover:text-emerald-400 transition-colors">Projects</a>
            <a href="#education" className="hover:text-emerald-400 transition-colors">Education</a>
            <a href="#stack" className="hover:text-emerald-400 transition-colors">Tech Stack</a>
          </nav>

          <a href="#contact" className="hidden sm:inline-flex min-h-[44px] items-center justify-center px-5 py-2.5 bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400 hover:from-emerald-400 hover:to-cyan-300 text-slate-950 font-bold rounded-xl text-sm transition-all duration-300 shadow-lg shadow-emerald-500/25 hover:shadow-cyan-500/30">
            Let's Talk
          </a>
        </header>

        {/* Hero Section */}
        <motion.section 
          id="about"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="mb-16 md:mb-24 pt-2 sm:pt-8"
        >
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-emerald-500/30 text-xs font-mono text-emerald-300 mb-6 shadow-sm shadow-emerald-500/10">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            Available for High-Impact Projects
          </div>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight mb-6 leading-snug sm:leading-tight text-slate-100">
            Building robust, scalable backends <br className="hidden md:block"/>
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
              & fluid frontend experiences.
            </span>
          </h1>
          <p className="text-slate-200 text-base sm:text-lg md:text-xl max-w-3xl mb-8 leading-relaxed">
            I'm a full-stack engineer leading engineering at <strong className="text-emerald-300 font-semibold">FAB Software Solutions</strong>. 
            I specialize in PostgreSQL database design, secure JWT authentication, MPESA payment webhooks, 
            and full enterprise IT systems maintenance.
          </p>
          <div className="flex flex-col sm:flex-row gap-3.5 sm:gap-4 w-full sm:w-auto">
            <a href="#contact" className="min-h-[48px] px-6 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-bold rounded-xl flex items-center justify-center gap-2 hover:from-emerald-400 hover:to-teal-300 transition shadow-lg shadow-emerald-500/20 text-sm sm:text-base">
              Get in Touch <ArrowRight size={18} />
            </a>
            <a href="#projects" className="min-h-[48px] px-6 py-3.5 bg-slate-900 border border-slate-700/80 text-slate-200 rounded-xl flex items-center justify-center text-center font-semibold text-sm sm:text-base hover:bg-slate-800 hover:border-emerald-500/40 transition">
              View Live Work
            </a>
          </div>
        </motion.section>

        {/* Core Expertise Section */}
        <motion.section 
          id="expertise"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="mb-16 md:mb-24"
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-6 sm:mb-8 flex items-center gap-3 text-slate-100">
            <Terminal className="text-emerald-400 shrink-0" size={26} /> Core Specializations
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-b from-slate-900/90 to-slate-900/40 border border-slate-800 hover:border-emerald-500/40 transition duration-300 relative overflow-hidden group shadow-xl">
              <div className="absolute top-0 right-0 p-6 text-slate-800/60 group-hover:text-emerald-400/10 transition hidden sm:block">
                <Database size={90} />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-emerald-400 mb-3 flex items-center gap-2">
                Full-Stack Systems & Integration
              </h3>
              <p className="text-slate-300 text-sm mb-6 leading-relaxed">
                Architecting end-to-end full-stack applications with bulletproof database modeling, automated payment processing, and role-based client auth.
              </p>
              <div className="space-y-3 text-sm text-slate-200">
                <div className="flex items-center gap-2.5 font-medium">
                  <span className="text-emerald-400 text-base">►</span> PostgreSQL & Database Design
                </div>
                <div className="flex items-center gap-2.5 font-medium">
                  <span className="text-teal-400 text-base">►</span> JWT Authentication & Security
                </div>
                <div className="flex items-center gap-2.5 font-medium">
                  <span className="text-cyan-400 text-base">►</span> MPESA Daraja API Integration
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-b from-slate-900/90 to-slate-900/40 border border-slate-800 hover:border-cyan-500/40 transition duration-300 relative overflow-hidden group shadow-xl">
              <div className="absolute top-0 right-0 p-6 text-slate-800/60 group-hover:text-cyan-400/10 transition hidden sm:block">
                <Wrench size={90} />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-cyan-400 mb-3 flex items-center gap-2">
                IT Support & Maintenance
              </h3>
              <p className="text-slate-300 text-sm mb-6 leading-relaxed">
                Comprehensive hardware diagnostics, workstation maintenance, network administration, and IT operational training for teams and offices.
              </p>
              <div className="space-y-3 text-sm text-slate-200">
                <div className="flex items-center gap-2.5 font-medium">
                  <span className="text-cyan-400 text-base">►</span> IT Support & Systems Maintenance
                </div>
                <div className="flex items-center gap-2.5 font-medium">
                  <span className="text-teal-400 text-base">►</span> Workstation Provisioning & System Audits
                </div>
                <div className="flex items-center gap-2.5 font-medium">
                  <span className="text-emerald-400 text-base">►</span> Network Configuration & Software Training
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Projects Section */}
        <motion.section 
          id="projects"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="mb-16 md:mb-24"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 sm:mb-8 gap-4">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-2 flex items-center gap-3 text-slate-100">
                Featured Applications & Sites
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">Explore full-stack platforms with MPESA & database integrations, alongside static web builds.</p>
            </div>

            <div className="flex overflow-x-auto pb-2 sm:pb-0 gap-1.5 p-1.5 bg-slate-900/90 border border-slate-800 rounded-xl self-start md:self-auto shadow-inner max-w-full">
              <button 
                onClick={() => setActiveTab('all')}
                className={`min-h-[38px] px-3.5 sm:px-4 py-2 rounded-lg text-xs font-bold shrink-0 transition ${activeTab === 'all' ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 shadow-md' : 'text-slate-300 hover:text-slate-100'}`}
              >
                All Applications
              </button>
              <button 
                onClick={() => setActiveTab('fullstack')}
                className={`min-h-[38px] px-3.5 sm:px-4 py-2 rounded-lg text-xs font-bold shrink-0 flex items-center gap-1.5 transition ${activeTab === 'fullstack' ? 'bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 shadow-md' : 'text-slate-300 hover:text-slate-100'}`}
              >
                <Database size={14} /> Full Stack Apps
              </button>
              <button 
                onClick={() => setActiveTab('static')}
                className={`min-h-[38px] px-3.5 sm:px-4 py-2 rounded-lg text-xs font-bold shrink-0 flex items-center gap-1.5 transition ${activeTab === 'static' ? 'bg-gradient-to-r from-teal-400 to-cyan-400 text-slate-950 shadow-md' : 'text-slate-300 hover:text-slate-100'}`}
              >
                <Layout size={14} /> Static Web
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {filteredProjects.map((project) => (
              <div key={project.id} className="p-5 sm:p-6 rounded-2xl bg-gradient-to-b from-slate-900/80 to-slate-900/40 border border-slate-800/90 hover:border-slate-700 transition flex flex-col justify-between group shadow-lg">
                <div>
                  <div className="flex justify-between items-start mb-4 gap-2">
                    <span className={`text-[10px] uppercase font-mono px-2.5 py-1 rounded-md border font-bold ${
                      project.category === 'fullstack' 
                        ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300' 
                        : 'bg-cyan-500/10 border-cyan-500/40 text-cyan-300'
                    }`}>
                      {project.category === 'fullstack' ? 'Full Stack & DB' : 'Static Website'}
                    </span>
                    <a 
                      href={project.demoUrl} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="inline-flex items-center gap-1 text-xs text-emerald-400 hover:text-cyan-300 font-mono transition font-medium min-h-[32px]"
                    >
                      Visit Site <ExternalLink size={14} />
                    </a>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-100 mb-2 group-hover:text-emerald-300 transition">
                    {project.title}
                  </h3>
                  <p className="text-slate-300 text-sm mb-6 leading-relaxed">
                    {project.description}
                  </p>
                </div>
                <div>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-4 border-t border-slate-800/80 mb-4">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-xs px-2.5 py-1 bg-slate-800/90 text-slate-200 rounded-md font-mono border border-slate-700/60">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a 
                    href={project.demoUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-xs text-slate-400 hover:text-cyan-400 break-all font-mono transition inline-block"
                  >
                    {project.demoUrl}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Education Section */}
        <motion.section 
          id="education"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="mb-16 md:mb-24"
        >
          <div className="mb-6 sm:mb-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-2 flex items-center gap-3 text-slate-100">
              <GraduationCap className="text-emerald-400 shrink-0" size={26} /> Education & Certifications
            </h2>
            <p className="text-slate-300 text-sm">Formal software engineering bootcamps and tech academies.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-b from-slate-900/80 to-slate-900/40 border border-slate-800 hover:border-emerald-500/30 transition flex flex-col justify-between shadow-xl">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-100 mb-1">Moringa School</h3>
                <p className="text-sm text-emerald-400 font-bold mb-3">Software Engineering Program</p>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                  Focused engineering coursework covering cross-platform client development, mobile application execution, and modern software development practices. Partnered directly with Safaricom (via Safaricom Hook) to bridge the continent's digital skills gap, providing fully funded immersive training, mentorship, and career pathways designed to cultivate elite software engineering talent across Africa.
                </p>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  <span className="text-[11px] px-2.5 py-1 bg-slate-800 text-slate-200 rounded font-mono border border-slate-700/60">Python</span>
                  <span className="text-[11px] px-2.5 py-1 bg-slate-800 text-slate-200 rounded font-mono border border-slate-700/60">JavaScript</span>
                  <span className="text-[11px] px-2.5 py-1 bg-slate-800 text-slate-200 rounded font-mono border border-slate-700/60">Flask</span>
                  <span className="text-[11px] px-2.5 py-1 bg-slate-800 text-slate-200 rounded font-mono border border-slate-700/60">React</span>
                </div>
              </div>
              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider font-semibold">Institution Logo</span>
                <img 
                  src="/logo.png" 
                  alt="Moringa School Logo" 
                  width={44} 
                  height={44} 
                  className="rounded-xl border border-emerald-500/30 object-contain bg-slate-950 p-1 shadow-md shadow-emerald-500/10"
                />
              </div>
            </div>

            <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-b from-slate-900/80 to-slate-900/40 border border-slate-800 hover:border-cyan-500/30 transition flex flex-col justify-between shadow-xl">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-100 mb-1">PLP Academy</h3>
                <p className="text-sm text-cyan-400 font-bold mb-3">Software Engineering & Mobile Development</p>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                  Focused engineering coursework covering cross-platform client development, mobile application execution, and modern software development practices. Partnered directly with Safaricom (via Safaricom Hook) to bridge the continent's digital skills gap, providing fully funded immersive training, mentorship, and career pathways designed to cultivate elite software engineering talent across Africa.
                </p>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  <span className="text-[11px] px-2.5 py-1 bg-slate-800 text-slate-200 rounded font-mono border border-slate-700/60">Dart</span>
                  <span className="text-[11px] px-2.5 py-1 bg-slate-800 text-slate-200 rounded font-mono border border-slate-700/60">Flutter</span>
                  <span className="text-[11px] px-2.5 py-1 bg-slate-800 text-slate-200 rounded font-mono border border-slate-700/60">Mobile UX</span>
                </div>
              </div>
              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider font-semibold">Institution Logo</span>
                <img 
                  src="/logo.png" 
                  alt="PLP Academy Logo" 
                  width={44} 
                  height={44} 
                  className="rounded-xl border border-cyan-500/30 object-contain bg-slate-950 p-1 shadow-md shadow-cyan-500/10"
                />
              </div>
            </div>
          </div>
        </motion.section>

        {/* Technology Stack Grid */}
        <motion.section 
          id="stack"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="mb-16 md:mb-24"
        >
          <div className="mb-6 sm:mb-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-2 text-slate-100">Technology Stack</h2>
            <p className="text-slate-300 text-sm">Tools, databases, and frameworks used in production builds.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            <div className="p-5 sm:p-6 rounded-2xl bg-slate-900/60 border border-slate-800 shadow-xl">
              <h3 className="text-xs font-mono text-emerald-400 mb-4 tracking-wider uppercase font-bold">Frontend Stack</h3>
              <div className="space-y-4">
                <div>
                  <span className="text-xs text-slate-400 block mb-2 font-mono">LANGUAGES & CORE</span>
                  <div className="flex flex-wrap gap-2">
                    {["JavaScript (ES6+)", "TypeScript"].map((tech) => (
                      <span key={tech} className="px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700/60 text-sm font-medium text-slate-200">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="text-xs text-slate-400 block mb-2 font-mono">FRAMEWORKS & UI</span>
                  <div className="flex flex-wrap gap-2">
                    {["React", "Next.js", "Flutter"].map((tech) => (
                      <span key={tech} className="px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-sm font-medium text-emerald-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="text-xs text-slate-400 block mb-2 font-mono">STYLING & INTERACTION</span>
                  <div className="flex flex-wrap gap-2">
                    {["Tailwind CSS", "CSS Modules", "Styled Components", "Shadcn UI", "Framer Motion"].map((tech) => (
                      <span key={tech} className="px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700/60 text-sm font-medium text-slate-200">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-6 rounded-2xl bg-slate-900/60 border border-slate-800 shadow-xl">
              <h3 className="text-xs font-mono text-cyan-400 mb-4 tracking-wider uppercase font-bold">Backend & Infrastructure</h3>
              <div className="space-y-4">
                <div>
                  <span className="text-xs text-slate-400 block mb-2 font-mono">RUNTIME & LANGUAGES</span>
                  <div className="flex flex-wrap gap-2">
                    {["Node.js", "Python (Flask, FastAPI)", "Dart"].map((tech) => (
                      <span key={tech} className="px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-sm font-medium text-cyan-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="text-xs text-slate-400 block mb-2 font-mono">DATABASES & INTEGRATIONS</span>
                  <div className="flex flex-wrap gap-2">
                    {["PostgreSQL & DB Design", "MPESA Daraja API", "RESTful APIs", "GraphQL"].map((tech) => (
                      <span key={tech} className="px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-sm font-medium text-emerald-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="text-xs text-slate-400 block mb-2 font-mono">SECURITY & MAINTENANCE</span>
                  <div className="flex flex-wrap gap-2">
                    {["JWT Auth & Security", "OAuth 2.0", "IT Support & Maintenance", "RBAC Control"].map((tech) => (
                      <span key={tech} className="px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700/60 text-sm font-medium text-slate-200">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Specialized Capabilities Section */}
        <motion.section 
          id="specialized"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="mb-16 md:mb-24"
        >
          <div className="mb-6 sm:mb-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-2 text-slate-100">Specialized Capabilities</h2>
            <p className="text-slate-300 text-sm">Advanced domains across engineering and IT administration.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-emerald-500/40 transition shadow-md">
              <Zap className="text-emerald-400 mb-3" size={24} />
              <h4 className="font-bold text-sm mb-2 text-slate-100">Payment Integration</h4>
              <p className="text-xs text-slate-300 mb-3 leading-relaxed">Live MPESA STK Push & Daraja webhooks.</p>
              <div className="flex flex-wrap gap-1">
                {["MPESA API", "Daraja", "Webhooks", "Callbacks"].map((s) => (
                  <span key={s} className="text-[11px] px-2 py-0.5 bg-slate-800/90 text-slate-200 rounded font-mono border border-slate-700/50">{s}</span>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-cyan-500/40 transition shadow-md">
              <Cpu className="text-cyan-400 mb-3" size={24} />
              <h4 className="font-bold text-sm mb-2 text-slate-100">Database Systems</h4>
              <p className="text-xs text-slate-300 mb-3 leading-relaxed">Relational database design & optimization.</p>
              <div className="flex flex-wrap gap-1">
                {["PostgreSQL", "ORM", "SQL Schema", "Indexing"].map((s) => (
                  <span key={s} className="text-[11px] px-2 py-0.5 bg-slate-800/90 text-slate-200 rounded font-mono border border-slate-700/50">{s}</span>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-emerald-500/40 transition shadow-md">
              <ShieldCheck className="text-emerald-400 mb-3" size={24} />
              <h4 className="font-bold text-sm mb-2 text-slate-100">Auth & Security</h4>
              <p className="text-xs text-slate-300 mb-3 leading-relaxed">Token auth & protected route handlers.</p>
              <div className="flex flex-wrap gap-1">
                {["JWT Tokens", "Bcrypt", "RBAC", "Middleware"].map((s) => (
                  <span key={s} className="text-[11px] px-2 py-0.5 bg-slate-800/90 text-slate-200 rounded font-mono border border-slate-700/50">{s}</span>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-teal-500/40 transition shadow-md">
              <Wrench className="text-teal-400 mb-3" size={24} />
              <h4 className="font-bold text-sm mb-2 text-slate-100">Systems Maintenance</h4>
              <p className="text-xs text-slate-300 mb-3 leading-relaxed">IT infrastructure & hardware support.</p>
              <div className="flex flex-wrap gap-1">
                {["IT Support", "Hardware", "OS Setup", "Networking"].map((s) => (
                  <span key={s} className="text-[11px] px-2 py-0.5 bg-slate-800/90 text-slate-200 rounded font-mono border border-slate-700/50">{s}</span>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        {/* Footer */}
        <footer id="contact" className="border-t border-slate-800/80 pt-10 sm:pt-12 pb-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-6 text-center sm:text-left">
            <div>
              <h3 className="text-lg font-bold mb-1 bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                FAB Software Solutions
              </h3>
              <p className="text-slate-300 text-sm">Engineering modern web systems & digital products.</p>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
              {/* Action Buttons */}
              <div className="flex items-center gap-3">
                <a 
                  href="https://github.com/MakiniFab" 
                  target="_blank" 
                  rel="noreferrer" 
                  aria-label="GitHub Profile"
                  className="p-3 bg-slate-900 border border-slate-800 hover:bg-slate-800 hover:border-emerald-500/40 rounded-xl text-slate-200 transition shadow-md min-h-[44px] min-w-[44px] flex items-center justify-center shrink-0"
                >
                  <GithubIcon size={20} />
                </a>
                <a 
                  href="mailto:makinifarbean@gmail.com" 
                  aria-label="Send Email"
                  className="p-3 bg-slate-900 border border-slate-800 hover:bg-slate-800 hover:border-emerald-500/40 rounded-xl text-slate-200 transition shadow-md min-h-[44px] min-w-[44px] flex items-center justify-center shrink-0"
                >
                  <Mail size={20} />
                </a>
              </div>

              {/* Contact Information Details */}
              <div className="flex flex-col gap-1 text-xs sm:text-sm font-mono text-slate-300">
                <a 
                  href="mailto:makinifarbean@gmail.com" 
                  className="hover:text-emerald-400 transition-colors break-all"
                >
                  <span className="text-slate-400 font-semibold">Email:</span> makinifarbean@gmail.com
                </a>
                <a 
                  href="https://wa.me/254704579252" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="hover:text-emerald-400 transition-colors"
                >
                  <span className="text-slate-400 font-semibold">Call/WhatsApp:</span> +254704579252
                </a>
              </div>
            </div>
          </div>
          <div className="text-center text-xs text-slate-400 mt-10 sm:mt-12">
            © {new Date().getFullYear()} FAB Software Solutions. All rights reserved.
          </div>
        </footer>

      </div>
    </div>
  );
}