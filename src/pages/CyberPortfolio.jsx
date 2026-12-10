import { useState } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import CtfTerminal from '../components/cyber/CtfTerminal';
import CyberAvatar from '../components/cyber/CyberAvatar';
import {
  CONTACT_EMAIL,
  CONTACT_LOCATION,
  CONTACT_PHONE,
  LINKEDIN_URL,
  openMailDraft,
} from '../utils/contact';

const RESUME_URL =
  'https://drive.google.com/file/d/1S765RSSaK7_2yb-Zh6wC9iRGeZSL6zma/view?usp=sharing';

const CyberPortfolio = ({ onSwitchMode }) => {
  const [unlockedStages, setUnlockedStages] = useState({
    identity: false,
    arsenal: false,
    resume: false,
  });
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mailForm, setMailForm] = useState({ name: '', email: '', message: '' });
  const [mailSentNotice, setMailSentNotice] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleUnlockStage = (stage) => {
    setUnlockedStages((prev) => ({ ...prev, [stage]: true }));
  };

  const handleSkipAll = () => {
    setUnlockedStages({
      identity: true,
      arsenal: true,
      resume: true,
    });
  };

  const handleMailSubmit = (e) => {
    e.preventDefault();
    openMailDraft({ ...mailForm, source: 'Cybersecurity Portfolio' });
    setMailSentNotice(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard unsupported
    }
  };

  const capturedCount = Object.values(unlockedStages).filter(Boolean).length;
  const allUnlocked = capturedCount === 3;

  const navLinks = [
    { name: 'Approach', href: '#cyber-about' },
    { name: 'Arsenal', href: '#cyber-skills' },
    { name: 'Labs', href: '#cyber-projects' },
    { name: 'Path', href: '#cyber-experience' },
    { name: 'CTF', href: '#cyber-ctf' },
    { name: 'Contact', href: '#cyber-contact' },
  ];

  const skillsData = {
    'Recon & AppSec [Placeholder]': [
      'OWASP Top 10',
      'Burp Suite',
      'Nmap',
      'Gobuster / ffuf',
      'Web Enumeration',
    ],
    'Systems & Defense [Placeholder]': [
      'Linux CLI',
      'Wireshark',
      'TCP/IP & DNS',
      'Bash Hardening',
      'Log Analysis',
    ],
    'Code & Scripting': [
      'Python',
      'Bash',
      'JavaScript / React',
      'Git & GitHub',
      'SQL Basics',
    ],
  };

  const featuredProject = {
    title: 'CTF Portfolio Website',
    tag: 'LIVE ON THIS SITE',
    description:
      'Interactive browser-based Capture The Flag portfolio combining Base64 decoding, HTML source & HTTP header recon, ROT13 decryption, and client-side Web Crypto SHA-256 verification with an optional bypass for recruiters.',
    tech: ['React', 'Web Crypto API', 'Security Headers', 'Three.js'],
  };

  const securityMilestones = [
    {
      step: '01',
      period: '2024 – Present',
      title: 'BCA — Christ University, Bangalore',
      role: 'Computer Science & Systems Foundation',
      detail:
        'Building core CS fundamentals in operating systems, computer networks, databases, and full-stack software engineering.',
      accent: 'red',
    },
    {
      step: '02',
      period: 'Internship',
      title: 'Happiest Minds Technologies',
      role: 'Cybersecurity Intern',
      detail:
        'Gained hands-on industry exposure to cybersecurity workflows, security operations, and practical defensive/assessment concepts.',
      accent: 'emerald',
    },
    {
      step: '03',
      period: 'Ongoing [Placeholder]',
      title: 'Web Security & Recon Labs',
      role: 'TryHackMe / PortSwigger Academy',
      detail:
        'Working through foundational Linux, network enumeration, and OWASP Top 10 security labs. (Customize with badges & certs later.)',
      accent: 'red',
    },
  ];

  return (
    <div className="min-h-screen bg-[#06090C] text-slate-200 selection:bg-red-500/30 selection:text-red-200 relative overflow-x-hidden">
      {/* Subtle Dark Grid Backdrop */}
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #10b981 1px, transparent 1px), linear-gradient(to bottom, #10b981 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* CLEAN FLOATING NAVBAR (Just SK + Links) */}
      <nav className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-full max-w-fit px-4">
        <div className="bg-[#0B1014]/85 backdrop-blur-xl border border-emerald-500/20 rounded-full px-7 py-3 shadow-lg shadow-black/50 flex items-center gap-7">
          <a
            href="#cyber-hero"
            className="font-mono text-lg font-bold text-red-400 hover:text-emerald-400 transition-colors pr-5 border-r border-slate-800 whitespace-nowrap"
          >
            SK.
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs font-mono uppercase tracking-wider text-slate-400 hover:text-emerald-400 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-1 text-slate-300 hover:text-emerald-400"
            aria-label="Toggle navigation"
          >
            <span className="font-mono text-xs">{isMobileMenuOpen ? '[X]' : '[=]'}</span>
          </button>
        </div>

        {/* Mobile Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-2 rounded-2xl bg-[#0B1014]/95 border border-emerald-500/20 p-4 flex flex-col gap-3 shadow-2xl">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-mono text-xs uppercase tracking-wider text-slate-300 hover:text-emerald-400"
              >
                &gt; {link.name}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section
        id="cyber-hero"
        className="min-h-screen flex items-center justify-center pt-28 pb-16 px-6 relative"
      >
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-red-950/20 via-emerald-950/10 to-transparent -z-10" />

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center w-full">
          {/* Left Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-left space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 font-mono text-xs text-red-400">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              RED PILL // RECON MODE
            </div>

            <div>
              <span className="font-mono text-sm text-slate-400 block mb-2">
                $ whoami
              </span>
              <h1 className="font-mono text-4xl sm:text-6xl md:text-7xl font-bold text-white leading-tight">
                {unlockedStages.identity ? (
                  'S Khushal'
                ) : (
                  <span className="text-red-400">[REDACTED]</span>
                )}
              </h1>
              {!unlockedStages.identity && (
                <p className="font-mono text-xs text-amber-300/90 mt-2">
                  Name locked —{' '}
                  <a href="#cyber-ctf" className="underline hover:text-amber-200">
                    solve Flag 1 in the CTF terminal
                  </a>{' '}
                  or{' '}
                  <button
                    type="button"
                    onClick={handleSkipAll}
                    className="underline hover:text-amber-200"
                  >
                    reveal now
                  </button>
                  .
                </p>
              )}
            </div>

            <p className="font-mono text-xs sm:text-sm tracking-[0.22em] text-emerald-400 uppercase font-bold">
              Recon. Analyze. Harden.
            </p>

            <p className="text-base sm:text-lg text-slate-300 max-w-lg leading-relaxed">
              [Placeholder Bio] Transitioning from full-stack &amp; UI/UX engineering at Christ University, Bangalore into cybersecurity—exploring web app security, network recon, and hands-on CTF labs.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="#cyber-ctf"
                className="px-7 py-3 rounded-lg font-mono text-sm font-bold bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-600/25 transition-all"
              >
                Play CTF Challenge ↓
              </a>

              {unlockedStages.resume ? (
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-7 py-3 rounded-lg font-mono text-sm font-bold border border-emerald-400/50 text-emerald-300 hover:bg-emerald-500/10 transition-all"
                >
                  View Resume ↗
                </a>
              ) : (
                <a
                  href="#cyber-ctf"
                  className="px-7 py-3 rounded-lg font-mono text-sm font-bold border border-slate-700 text-slate-400 hover:border-amber-400/50 hover:text-amber-300 transition-all"
                >
                  Resume [Locked: Flag 3]
                </a>
              )}
            </div>
          </motion.div>

          {/* Right Interactive 3D Avatar Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center md:justify-end items-center"
          >
            <CyberAvatar unlocked={unlockedStages.identity} />
          </motion.div>
        </div>
      </section>

      {/* APPROACH / ABOUT SECTION */}
      <section id="cyber-about" className="max-w-7xl mx-auto px-6 py-24">
        <div className="mb-12">
          <h2 className="font-mono text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Security Approach
          </h2>
          <div className="h-1 w-24 bg-red-500" />
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div className="space-y-6 text-slate-300 text-base sm:text-lg leading-relaxed">
            <p>
              [Placeholder Narrative] Moving from software design into cybersecurity means looking at every system from{' '}
              <strong className="text-white underline decoration-red-500/60 decoration-2 underline-offset-4">
                both the builder&apos;s and attacker&apos;s perspective.
              </strong>
            </p>
            <p>
              Understanding how React frontends, APIs, and databases are built makes it far clearer where misconfigurations, broken access controls, and injection flaws happen.
            </p>
            <p>
              Right now I&apos;m building foundational reps in Linux, networking, web security labs, and defensive best practices—and documenting everything step by step.
            </p>
          </div>

          <div className="relative pl-8 border-l-2 border-slate-800 space-y-10 py-2">
            <div>
              <h3 className="font-mono font-bold text-xl text-white mb-2 flex items-center gap-3">
                <span className="text-red-400">01/</span> Break to Understand
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
                [Placeholder] Learning offensive recon in safe, authorized labs to understand real attack paths.
              </p>
            </div>
            <div>
              <h3 className="font-mono font-bold text-xl text-white mb-2 flex items-center gap-3">
                <span className="text-emerald-400">02/</span> Secure by Default
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
                [Placeholder] Applying proper headers, least privilege, and input validation to everything I ship.
              </p>
            </div>
            <div>
              <h3 className="font-mono font-bold text-xl text-white mb-2 flex items-center gap-3">
                <span className="text-red-400">03/</span> Document Everything
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
                [Placeholder] Turning lab discoveries into clear, repeatable writeups and checklists.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ARSENAL / SKILLS SECTION */}
      <section id="cyber-skills" className="max-w-7xl mx-auto px-6 py-24">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
          <div>
            <h2 className="font-mono text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
              Security Arsenal
            </h2>
            <div className="h-1 w-24 bg-emerald-400" />
          </div>
          <span
            className={`font-mono text-xs px-3 py-1 rounded-full border ${unlockedStages.arsenal
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                : 'bg-amber-500/10 text-amber-300 border-amber-500/30'
              }`}
          >
            {unlockedStages.arsenal ? 'CTF STAGE 2 CLEARED' : 'PREVIEW MODE (SOLVE FLAG 2 IN CTF)'}
          </span>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {Object.entries(skillsData).map(([category, skills]) => (
            <div
              key={category}
              className="bg-[#0B1014] p-8 rounded-xl border border-slate-800 hover:border-emerald-500/40 transition-all duration-300 hover:-translate-y-1"
            >
              <h3 className="text-lg font-mono font-bold text-white mb-6 border-b border-red-500/30 pb-2 inline-block">
                {category}
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-[#06090C] border border-slate-800 rounded text-xs font-mono text-emerald-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED SECURITY BUILD (Single CTF Portfolio Card Only) */}
      <section id="cyber-projects" className="max-w-7xl mx-auto px-6 py-24">
        <div className="mb-12">
          <h2 className="font-mono text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Labs &amp; Security Builds
          </h2>
          <div className="h-1 w-24 bg-red-500" />
        </div>

        <div className="max-w-2xl bg-[#0B1014] p-8 rounded-2xl border border-slate-800 hover:border-red-500/45 hover:-translate-y-1 transition-all duration-300 shadow-xl">
          <span className="font-mono text-[11px] tracking-widest uppercase text-red-400 block mb-3">
            {featuredProject.tag}
          </span>
          <h3 className="font-mono text-2xl font-bold text-white mb-4">
            {featuredProject.title}
          </h3>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
            {featuredProject.description}
          </p>
          <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-800/80">
            {featuredProject.tech.map((t) => (
              <span
                key={t}
                className="px-3 py-1 rounded bg-[#06090C] border border-slate-800 font-mono text-xs text-emerald-400"
              >
                #{t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* HORIZONTAL SECURITY PATH (Zero Overlap — Connector Lives Strictly Between Nodes) */}
      <section id="cyber-experience" className="max-w-7xl mx-auto px-6 py-24">
        <div className="mb-14">
          <h2 className="font-mono text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Security Path
          </h2>
          <div className="h-1 w-24 bg-emerald-400" />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {securityMilestones.map((item, idx) => (
            <div key={item.step} className="flex flex-col">
              {/* Top Node + Flex Connector (Never overlaps text or cards) */}
              <div className="flex items-center gap-3 mb-5">
                <div
                  className={`w-11 h-11 rounded-xl shrink-0 flex items-center justify-center font-mono text-sm font-bold border bg-[#06090C] ${item.accent === 'red'
                      ? 'border-red-500/60 text-red-400 shadow-[0_0_16px_rgba(239,68,68,0.18)]'
                      : 'border-emerald-400/60 text-emerald-400 shadow-[0_0_16px_rgba(16,185,129,0.18)]'
                    }`}
                >
                  {item.step}
                </div>

                {idx < securityMilestones.length - 1 && (
                  <div className="hidden md:flex items-center flex-1 gap-2">
                    <div className="h-0.5 flex-1 bg-gradient-to-r from-red-500/50 via-emerald-400/50 to-slate-700" />
                    <span className="font-mono text-xs text-emerald-400/75">→</span>
                  </div>
                )}
              </div>

              {/* Milestone Card */}
              <div className="flex-1 bg-[#0B1014] border border-slate-800 hover:border-emerald-500/40 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 flex flex-col">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span
                    className={`font-mono text-[11px] uppercase tracking-wider ${item.accent === 'red' ? 'text-red-400' : 'text-emerald-400'
                      }`}
                  >
                    {item.role}
                  </span>
                  <span className="font-mono text-[11px] text-slate-400 bg-[#06090C] px-2.5 py-0.5 rounded border border-slate-800">
                    {item.period}
                  </span>
                </div>
                <h3 className="font-mono text-lg font-bold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* INTERACTIVE CTF CHALLENGE SECTION */}
      <section id="cyber-ctf" className="max-w-6xl mx-auto px-6 py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-red-400 mb-2">
              Interactive Mini-CTF • {capturedCount}/3 Flags
            </p>
            <h2 className="font-mono text-3xl sm:text-4xl font-bold text-white">
              Find My Identity &amp; Resume
            </h2>
          </div>
          {!allUnlocked && (
            <button
              type="button"
              onClick={handleSkipAll}
              className="self-start md:self-auto px-4 py-2 rounded-lg font-mono text-xs font-bold bg-amber-500/15 text-amber-300 border border-amber-500/40 hover:bg-amber-500/25 transition-colors"
            >
              Skip CTF &amp; Reveal Name/Resume
            </button>
          )}
        </div>

        <CtfTerminal
          unlockedStages={unlockedStages}
          onUnlockStage={handleUnlockStage}
          onSkipAll={handleSkipAll}
        />
      </section>

      {/* CLASSIFIED CONTACT, MAIL FORM, LINKEDIN & RESUME SECTION */}
      <section id="cyber-contact" className="max-w-6xl mx-auto px-6 pt-12 pb-32">
        <div className="mb-12">
          <h2 className="font-mono text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Classified Comms &amp; Resume
          </h2>
          <div className="h-1 w-24 bg-red-500" />
        </div>

        {unlockedStages.resume ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid md:grid-cols-2 gap-10 rounded-2xl border border-emerald-500/30 bg-[#0B1014] p-8"
          >
            {/* Left: Working Mail Me Form */}
            <form onSubmit={handleMailSubmit} className="space-y-4">
              <span className="font-mono text-xs text-emerald-400 uppercase tracking-widest block">
                CLEARANCE GRANTED // DIRECT COMMS
              </span>
              <input
                type="text"
                placeholder="Your Name"
                value={mailForm.name}
                onChange={(e) => setMailForm((prev) => ({ ...prev, name: e.target.value }))}
                className="w-full bg-[#06090C] border border-slate-800 rounded-lg px-4 py-3 text-sm font-mono text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-emerald-400"
                required
              />
              <input
                type="email"
                placeholder="Your Email"
                value={mailForm.email}
                onChange={(e) => setMailForm((prev) => ({ ...prev, email: e.target.value }))}
                className="w-full bg-[#06090C] border border-slate-800 rounded-lg px-4 py-3 text-sm font-mono text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-emerald-400"
                required
              />
              <textarea
                rows="4"
                placeholder="Your Message"
                value={mailForm.message}
                onChange={(e) => setMailForm((prev) => ({ ...prev, message: e.target.value }))}
                className="w-full bg-[#06090C] border border-slate-800 rounded-lg px-4 py-3 text-sm font-mono text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-emerald-400 resize-none"
                required
              />
              <button
                type="submit"
                className="w-full px-6 py-3 rounded-lg font-mono text-xs font-bold bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-600/20 transition-colors"
              >
                Send Message via Mail
              </button>

              {mailSentNotice && (
                <div className="p-3 rounded-lg bg-[#06090C] border border-emerald-500/40 font-mono text-xs text-emerald-300 flex flex-wrap items-center justify-between gap-2">
                  <span>Mail draft opened for {CONTACT_EMAIL}.</span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="underline text-amber-300"
                  >
                    {copiedEmail ? 'Copied!' : 'Copy Email'}
                  </button>
                </div>
              )}
            </form>

            {/* Right: Resume, LinkedIn & Contact Details */}
            <div className="flex flex-col justify-between gap-6">
              <div className="rounded-xl bg-[#06090C] border border-slate-800 p-6 font-mono text-sm space-y-4">
                <div>
                  <span className="text-[11px] text-slate-500 block">NAME</span>
                  <span className="text-white">S Khushal</span>
                </div>
                <div>
                  <span className="text-[11px] text-slate-500 block">EMAIL</span>
                  <div className="flex items-center gap-3">
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="text-emerald-400 hover:underline"
                    >
                      {CONTACT_EMAIL}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="text-[11px] px-2 py-0.5 rounded border border-slate-700 text-slate-400 hover:text-emerald-300"
                    >
                      {copiedEmail ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>
                <div>
                  <span className="text-[11px] text-slate-500 block">LINKEDIN</span>
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sky-400 hover:underline"
                  >
                    linkedin.com/in/khushal-s-cs ↗
                  </a>
                </div>
                <div>
                  <span className="text-[11px] text-slate-500 block">PHONE</span>
                  <span className="text-slate-200">{CONTACT_PHONE}</span>
                </div>
                <div>
                  <span className="text-[11px] text-slate-500 block">LOCATION</span>
                  <span className="text-slate-200">{CONTACT_LOCATION}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-lg font-mono text-xs font-bold bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/40 transition-colors"
                >
                  Open Resume ↗
                </a>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-lg font-mono text-xs font-bold bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 border border-sky-500/40 transition-colors"
                >
                  LinkedIn Profile ↗
                </a>
              </div>
            </div>
          </motion.div>
        ) : (
          <div className="rounded-2xl border border-red-500/30 bg-[#0B1014] p-8 text-center space-y-4">
            <p className="font-mono text-sm text-slate-400">
              [LOCKED] Solve <span className="text-emerald-400">Flag 3</span> in the CTF terminal above (<code>cat resume.enc</code> → <code>rot13 xuhfuny</code>) to unlock my Resume &amp; Contact details.
            </p>
            <button
              type="button"
              onClick={handleSkipAll}
              className="px-5 py-2.5 rounded-lg font-mono text-xs font-bold bg-amber-500/15 text-amber-300 border border-amber-500/40 hover:bg-amber-500/25 transition-colors"
            >
              Recruiter Bypass — Unlock Resume &amp; Contact
            </button>
          </div>
        )}
      </section>

      {/* Floating Bottom Switcher */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2">
        <button
          type="button"
          onClick={() => onSwitchMode('gateway')}
          className="px-3.5 py-2 rounded-full text-xs font-mono bg-[#0B1014]/90 backdrop-blur-md border border-slate-700 text-slate-300 hover:text-white shadow-lg transition-all"
        >
          Pills
        </button>
        <button
          type="button"
          onClick={() => onSwitchMode('design')}
          className="group flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono font-bold bg-[#0B1014] text-sky-300 border border-sky-500/40 hover:border-sky-400 shadow-lg transition-all"
        >
          Take Blue Pill
        </button>
      </div>
    </div>
  );
};

export default CyberPortfolio;
