import React, { useState, useEffect } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  FileText, 
  Database, 
  Brain, 
  Baby, 
  FileCheck, 
  Award, 
  Terminal, 
  ArrowRight, 
  Menu, 
  X, 
  ChevronRight, 
  Check, 
  Sparkles, 
  Code, 
  User, 
  ExternalLink, 
  Calendar, 
  Monitor,
  Phone,
  HeartHandshake,
  Layers,
  CheckCircle,
  Clock,
  Briefcase
} from 'lucide-react';
import { projectsData, experiencesData, certificationsData, skillsData, translationDict } from './data';
import { Project } from './types';
import InteractiveStuntingWidget from './components/InteractiveStuntingWidget';
import InteractiveChurnWidget from './components/InteractiveChurnWidget';
import InteractiveDatabaseWidget from './components/InteractiveDatabaseWidget';
import PrintableResume from './components/PrintableResume';
import AdminPanel from './components/AdminPanel';

export default function App() {
  const [lang, setLang] = useState<'id' | 'en'>('id');
  const [activeSection, setActiveSection] = useState<string>('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState<boolean>(false);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactSubmitted, setContactSubmitted] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<string>('');
  const [isAdmin, setIsAdmin] = useState<boolean>(() => window.location.hash === '#admin');

  useEffect(() => {
    const checkHash = () => setIsAdmin(window.location.hash === '#admin');
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, []);

  if (isAdmin) {
    return <AdminPanel onExit={() => { window.location.hash = ''; }} />;
  }

  // Auto-typing text simulation for the terminal
  const [terminalStep, setTerminalStep] = useState<number>(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTerminalStep(prev => (prev < 4 ? prev + 1 : 0));
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  // Live Clock (Local Time indicator)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString(lang === 'en' ? 'en-US' : 'id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [lang]);

  // Active section highliting on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'experience', 'certifications', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
      setIsMobileMenuOpen(false);
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactForm.name && contactForm.email && contactForm.message) {
      setContactSubmitted(true);
      setTimeout(() => {
        setContactSubmitted(false);
        setContactForm({ name: '', email: '', message: '' });
      }, 5000);
    }
  };

  const t = translationDict[lang];

  return (
    <div className="bg-[#F2F0EB] text-[#1A1A1A] min-h-screen font-sans border-[12px] border-[#1A1A1A] selection:bg-[#5A5A40]/30 selection:text-[#5A5A40] transition-colors duration-300">
      
      {/* HEADER / NAVIGATION */}
      <header className="sticky top-0 z-40 bg-[#F2F0EB]/95 backdrop-blur-md border-b-2 border-[#1A1A1A] transition-all duration-300 no-print" id="main-navigation">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            
            {/* Brand Logo */}
            <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => scrollToSection('home')}>
              <div className="w-9 h-9 bg-[#1A1A1A] text-[#F2F0EB] flex items-center justify-center font-serif font-black text-lg tracking-wider shadow-[3px_3px_0px_#5A5A40]">
                MR
              </div>
              <div className="ml-1">
                <span className="font-serif font-black text-[#1A1A1A] tracking-tight text-base block">Mhd Rizky</span>
                <span className="text-[9px] text-[#5A5A40] font-sans tracking-widest block uppercase font-extrabold">Full Stack &amp; Analyst</span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              <button 
                onClick={() => scrollToSection('home')}
                className={`text-xs uppercase tracking-widest font-sans font-bold transition-all cursor-pointer ${activeSection === 'home' ? 'underline underline-offset-4 decoration-2 text-[#1A1A1A]' : 'text-[#4A4A4A] hover:line-through hover:text-[#1A1A1A]'}`}
              >
                {t.navHome}
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className={`text-xs uppercase tracking-widest font-sans font-bold transition-all cursor-pointer ${activeSection === 'about' ? 'underline underline-offset-4 decoration-2 text-[#1A1A1A]' : 'text-[#4A4A4A] hover:line-through hover:text-[#1A1A1A]'}`}
              >
                {t.navAbout}
              </button>
              <button 
                onClick={() => scrollToSection('skills')}
                className={`text-xs uppercase tracking-widest font-sans font-bold transition-all cursor-pointer ${activeSection === 'skills' ? 'underline underline-offset-4 decoration-2 text-[#1A1A1A]' : 'text-[#4A4A4A] hover:line-through hover:text-[#1A1A1A]'}`}
              >
                {t.navSkills}
              </button>
              <button 
                onClick={() => scrollToSection('projects')}
                className={`text-xs uppercase tracking-widest font-sans font-bold transition-all cursor-pointer ${activeSection === 'projects' ? 'underline underline-offset-4 decoration-2 text-[#1A1A1A]' : 'text-[#4A4A4A] hover:line-through hover:text-[#1A1A1A]'}`}
              >
                {t.navProjects}
              </button>
              <button 
                onClick={() => scrollToSection('experience')}
                className={`text-xs uppercase tracking-widest font-sans font-bold transition-all cursor-pointer ${activeSection === 'experience' ? 'underline underline-offset-4 decoration-2 text-[#1A1A1A]' : 'text-[#4A4A4A] hover:line-through hover:text-[#1A1A1A]'}`}
              >
                {t.navExperience}
              </button>
              <button 
                onClick={() => scrollToSection('certifications')}
                className={`text-xs uppercase tracking-widest font-sans font-bold transition-all cursor-pointer ${activeSection === 'certifications' ? 'underline underline-offset-4 decoration-2 text-[#1A1A1A]' : 'text-[#4A4A4A] hover:line-through hover:text-[#1A1A1A]'}`}
              >
                {t.navCertifications}
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className={`text-xs uppercase tracking-widest font-sans font-bold transition-all cursor-pointer ${activeSection === 'contact' ? 'underline underline-offset-4 decoration-2 text-[#1A1A1A]' : 'text-[#4A4A4A] hover:line-through hover:text-[#1A1A1A]'}`}
              >
                {t.navContact}
              </button>
            </nav>

            {/* Right side controls: Lang and CV */}
            <div className="hidden md:flex items-center gap-4">
              {/* Language Switch */}
              <div className="flex items-center bg-white border-2 border-[#1A1A1A] p-0.5 shadow-[2px_2px_0px_#1A1A1A]" id="language-switcher">
                <button
                  onClick={() => setLang('id')}
                  className={`px-2.5 py-1 text-[10px] font-black tracking-wider transition-all cursor-pointer ${lang === 'id' ? 'bg-[#1A1A1A] text-white' : 'text-[#4A4A4A] hover:text-[#1A1A1A]'}`}
                >
                  ID
                </button>
                <button
                  onClick={() => setLang('en')}
                  className={`px-2.5 py-1 text-[10px] font-black tracking-wider transition-all cursor-pointer ${lang === 'en' ? 'bg-[#1A1A1A] text-white' : 'text-[#4A4A4A] hover:text-[#1A1A1A]'}`}
                >
                  EN
                </button>
              </div>

              {/* Download CV CTA */}
              <button
                onClick={() => setIsResumeOpen(true)}
                className="bg-[#5A5A40] hover:bg-[#454530] text-white border-2 border-[#1A1A1A] shadow-[3px_3px_0px_#1A1A1A] active:translate-y-[1px] active:shadow-[1px_1px_0px_#1A1A1A] font-sans font-bold text-xs uppercase tracking-wider px-4 py-2 transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                {t.ctaDownloadCv}
              </button>
            </div>

            {/* Mobile menu trigger */}
            <div className="flex items-center gap-2 md:hidden">
              {/* Simple Language toggle */}
              <button
                onClick={() => setLang(lang === 'en' ? 'id' : 'en')}
                className="bg-white border-2 border-[#1A1A1A] text-[10px] font-black text-[#1A1A1A] px-2.5 py-1.5 shadow-[2px_2px_0px_#1A1A1A]"
              >
                {lang === 'en' ? 'ID' : 'EN'}
              </button>

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-1.5 text-[#1A1A1A] hover:text-[#5A5A40] bg-white rounded-none border-2 border-[#1A1A1A] shadow-[2px_2px_0px_#1A1A1A] cursor-pointer"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile menu panel */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-[#F2F0EB] border-t-2 border-[#1A1A1A] px-4 pt-2 pb-4 space-y-1">
            <button 
              onClick={() => scrollToSection('home')}
              className="block w-full text-left px-3 py-2 text-sm font-bold uppercase tracking-wider text-[#1A1A1A] hover:bg-white/50 cursor-pointer"
            >
              {t.navHome}
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="block w-full text-left px-3 py-2 text-sm font-bold uppercase tracking-wider text-[#1A1A1A] hover:bg-white/50 cursor-pointer"
            >
              {t.navAbout}
            </button>
            <button 
              onClick={() => scrollToSection('skills')}
              className="block w-full text-left px-3 py-2 text-sm font-bold uppercase tracking-wider text-[#1A1A1A] hover:bg-white/50 cursor-pointer"
            >
              {t.navSkills}
            </button>
            <button 
              onClick={() => scrollToSection('projects')}
              className="block w-full text-left px-3 py-2 text-sm font-bold uppercase tracking-wider text-[#1A1A1A] hover:bg-white/50 cursor-pointer"
            >
              {t.navProjects}
            </button>
            <button 
              onClick={() => scrollToSection('experience')}
              className="block w-full text-left px-3 py-2 text-sm font-bold uppercase tracking-wider text-[#1A1A1A] hover:bg-white/50 cursor-pointer"
            >
              {t.navExperience}
            </button>
            <button 
              onClick={() => scrollToSection('certifications')}
              className="block w-full text-left px-3 py-2 text-sm font-bold uppercase tracking-wider text-[#1A1A1A] hover:bg-white/50 cursor-pointer"
            >
              {t.navCertifications}
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="block w-full text-left px-3 py-2 text-sm font-bold uppercase tracking-wider text-[#1A1A1A] hover:bg-white/50 cursor-pointer"
            >
              {t.navContact}
            </button>
            <div className="pt-2 border-t border-[#1A1A1A] flex flex-col gap-2">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsResumeOpen(true);
                }}
                className="w-full bg-[#5A5A40] text-white font-bold text-xs uppercase tracking-wider py-2.5 border-2 border-[#1A1A1A] shadow-[2px_2px_0px_#1A1A1A] flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                {t.ctaDownloadCv}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* 1. HERO SECTION */}
      <section id="home" className="relative pt-12 pb-24 md:py-32 overflow-hidden border-b-2 border-[#1A1A1A]">
        
        {/* Subtle, structured pattern backdrop instead of slop glow */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#1a1a1a_2px,transparent_2px)] [background-size:24px_24px]"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Text Info */}
            <div className="lg:col-span-7 space-y-8 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border-2 border-[#1A1A1A] text-[#1A1A1A] font-bold tracking-wider text-[11px] font-sans shadow-[3px_3px_0px_#5A5A40]">
                <Sparkles className="w-3.5 h-3.5 text-[#5A5A40] animate-pulse" />
                <span className="uppercase font-extrabold tracking-widest text-[10px]">Available for Internship &amp; Work</span>
              </div>

              <div className="space-y-4">
                <h2 className="text-[#5A5A40] font-sans text-xs tracking-widest uppercase font-extrabold">
                  {lang === 'en' ? "PROPORTIONAL PORTFOLIO" : "PORTOFOLIO PROFESIONAL"}
                </h2>
                <h1 className="text-5xl sm:text-6xl md:text-7xl font-serif font-black tracking-tighter text-[#1A1A1A] leading-none">
                  Mhd Rizky
                </h1>
                <p className="text-2xl sm:text-3xl font-serif italic font-light text-[#5A5A40] leading-tight">
                  Full Stack Web Developer &amp; System Analyst
                </p>
                <p className="text-xs text-[#5A5A40] uppercase tracking-widest font-sans font-extrabold">
                  &amp; AI-Assisted Developer
                </p>
              </div>

              <p className="text-base md:text-lg text-[#3A3A3A] leading-relaxed max-w-xl font-sans font-medium">
                {lang === 'en' ? t.heroSub : t.heroTagline}
              </p>

              {/* Call to Actions */}
              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  onClick={() => scrollToSection('projects')}
                  className="bg-[#1A1A1A] hover:bg-[#333333] text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 border-2 border-[#1A1A1A] shadow-[4px_4px_0px_#5A5A40] transition-all flex items-center gap-2 cursor-pointer group"
                >
                  {t.ctaSeeProjects}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="bg-white hover:bg-[#F2F0EB] border-2 border-[#1A1A1A] text-[#1A1A1A] shadow-[4px_4px_0px_#1A1A1A] font-bold text-xs uppercase tracking-wider px-6 py-3.5 transition-all cursor-pointer"
                >
                  {t.ctaContactMe}
                </button>
                <button
                  onClick={() => setIsResumeOpen(true)}
                  className="bg-[#5A5A40] hover:bg-[#454530] border-2 border-[#1A1A1A] text-white shadow-[4px_4px_0px_#1A1A1A] font-bold text-xs uppercase tracking-wider px-6 py-3.5 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-white" />
                  {lang === 'en' ? 'Preview Resume' : 'Pratinjau CV'}
                </button>
              </div>

              {/* Status Pills */}
              <div className="grid grid-cols-3 gap-4 pt-8 border-t-2 border-[#1A1A1A] max-w-md">
                <div>
                  <div className="text-3xl font-serif font-black text-[#1A1A1A]">3+</div>
                  <div className="text-[10px] text-[#5A5A40] font-sans uppercase tracking-widest font-extrabold">{lang === 'en' ? 'Core Projects' : 'Proyek Utama'}</div>
                </div>
                <div>
                  <div className="text-3xl font-serif font-black text-[#1A1A1A]">2x HKI</div>
                  <div className="text-[10px] text-[#5A5A40] font-sans uppercase tracking-widest font-extrabold">{lang === 'en' ? 'Software Patents' : 'Paten Hak Cipta'}</div>
                </div>
                <div>
                  <div className="text-3xl font-serif font-black text-[#1A1A1A] flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#5A5A40] shrink-0" />
                    <span className="text-sm font-sans font-bold text-[#1A1A1A]">{currentTime || '...'}</span>
                  </div>
                  <div className="text-[10px] text-[#5A5A40] font-sans uppercase tracking-widest font-extrabold">{lang === 'en' ? 'Local Time' : 'Waktu Lokal'}</div>
                </div>
              </div>

            </div>

            {/* Interactive Coding Sandbox Visual Frame */}
            <div className="lg:col-span-5 relative">
              <div className="absolute -inset-1.5 bg-[#1A1A1A] rounded-none pointer-events-none opacity-[0.03]"></div>
              
              <div className="relative bg-white border-2 border-[#1A1A1A] shadow-[8px_8px_0px_#1A1A1A] overflow-hidden font-mono text-left max-w-md mx-auto">
                {/* Visual Window header */}
                <div className="bg-[#1A1A1A] border-b-2 border-[#1A1A1A] px-4 py-3 flex justify-between items-center text-white">
                  <div className="flex space-x-1.5">
                    <span className="w-3 h-3 rounded-full bg-red-400 block"></span>
                    <span className="w-3 h-3 rounded-full bg-yellow-400 block"></span>
                    <span className="w-3 h-3 rounded-full bg-green-400 block"></span>
                  </div>
                  <span className="text-[10px] font-bold text-[#F2F0EB] flex items-center gap-1.5 uppercase tracking-widest">
                    <Terminal className="w-3.5 h-3.5 text-[#5A5A40]" />
                    mhdrizky.sh
                  </span>
                </div>

                {/* Console Panel code block typing animation simulation */}
                <div className="p-5 text-[11px] leading-relaxed space-y-4 min-h-[280px] bg-[#F2F0EB] text-[#1A1A1A]">
                  <div>
                    <span className="text-[#5A5A40] font-bold">guest@mhdrizky:~$&nbsp;</span>
                    <span className="text-[#1A1A1A] font-bold">whoami</span>
                    <p className="text-[#3A3A3A] mt-1 font-sans font-semibold">
                      Mhd Rizky (Informatics Student @ UNM Jakarta)
                    </p>
                  </div>

                  <div>
                    <span className="text-[#5A5A40] font-bold">guest@mhdrizky:~$&nbsp;</span>
                    <span className="text-[#1A1A1A] font-bold">cat expertise.json</span>
                    <div className="text-[#1A1A1A] bg-white p-2.5 border-2 border-[#1A1A1A] shadow-[3px_3px_0px_#1A1A1A] mt-1.5">
                      {`{
  "focus": ["Web Dev", "System Analyst"],
  "stack": ["Laravel", "Flask", "MySQL"],
  "patents": ["Klinik Stunting", "Volunteer Hub"],
  "aimodel": "SVM Classification"
}`}
                    </div>
                  </div>

                  {terminalStep === 1 && (
                    <div className="animate-pulse">
                      <span className="text-[#5A5A40] font-bold">guest@mhdrizky:~$&nbsp;</span>
                      <span className="text-[#5A5A40] font-bold">loading system analysis diagram...</span>
                      <p className="text-[#3A3A3A] text-[10px] italic">[UML Case Study Loaded Successfully]</p>
                    </div>
                  )}

                  {terminalStep === 2 && (
                    <div className="animate-pulse">
                      <span className="text-[#5A5A40] font-bold">guest@mhdrizky:~$&nbsp;</span>
                      <span className="text-[#5A5A40] font-bold">running SVM classifier diagnostic...</span>
                      <p className="text-[#5A5A40] text-[10px] font-bold">Result: Test accuracy 94.2% [Sentinel AI]</p>
                    </div>
                  )}

                  {terminalStep === 3 && (
                    <div className="animate-pulse">
                      <span className="text-[#5A5A40] font-bold">guest@mhdrizky:~$&nbsp;</span>
                      <span className="text-[#1A1A1A] font-bold">verifying HKI legal numbers...</span>
                      <p className="text-[#3A3A3A] text-[10px]">Registered with DJKI Kemenkumham RI</p>
                    </div>
                  )}

                  <div>
                    <span className="text-[#5A5A40] font-bold animate-pulse">guest@mhdrizky:~$&nbsp;</span>
                    <span className="w-2 h-3 bg-[#5A5A40] inline-block align-middle animate-ping"></span>
                  </div>
                </div>

                <div className="bg-white p-3 border-t-2 border-[#1A1A1A] text-center text-[10px] text-[#5A5A40] font-sans font-extrabold uppercase tracking-widest">
                  {lang === 'en' ? 'Click elements below to run simulations' : 'Tekan menu proyek untuk memuat visualisasi'}
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 2. ABOUT SECTION */}
      <section id="about" className="py-24 border-b-2 border-[#1A1A1A] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Visual Column (Illustration) */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="bg-white border-2 border-[#1A1A1A] p-8 relative shadow-[6px_6px_0px_#1A1A1A]">
                <div className="absolute -top-3 -right-3 w-12 h-12 bg-[#5A5A40] text-white border-2 border-[#1A1A1A] flex items-center justify-center shadow-[2px_2px_0px_#1A1A1A]">
                  <User className="w-6 h-6" />
                </div>

                <h3 className="text-xs font-extrabold text-[#1A1A1A] mb-4 uppercase tracking-widest font-sans border-b-2 border-[#1A1A1A] pb-2">
                  {lang === 'en' ? 'Identity Overview' : 'Profil Kompetensi'}
                </h3>

                <div className="space-y-4 text-xs font-mono text-[#1A1A1A]">
                  <div className="flex justify-between pb-2 border-b border-[#1A1A1A]/20">
                    <span className="text-[#5A5A40] font-bold">PROGRAM</span>
                    <span className="font-bold">Informatika (Informatics)</span>
                  </div>
                  <div className="flex justify-between pb-2 border-b border-[#1A1A1A]/20">
                    <span className="text-[#5A5A40] font-bold">CAMPUS</span>
                    <span className="font-bold">Universitas Nusa Mandiri</span>
                  </div>
                  <div className="flex justify-between pb-2 border-b border-[#1A1A1A]/20">
                    <span className="text-[#5A5A40] font-bold">CORE FOCUS</span>
                    <span className="text-[#5A5A40] font-black underline">Full Stack Dev / System Analyst</span>
                  </div>
                  <div className="flex justify-between pb-2 border-b border-[#1A1A1A]/20">
                    <span className="text-[#5A5A40] font-bold">PATENT RECORD</span>
                    <span className="text-[#5A5A40] font-black uppercase">2 Computer Program HKIs</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#5A5A40] font-bold">LOCATIONS</span>
                    <span className="font-bold">Jakarta, Indonesia</span>
                  </div>
                </div>

                <div className="mt-6 bg-[#F2F0EB] p-4 border-2 border-[#1A1A1A] text-xs leading-relaxed text-[#1A1A1A] font-serif shadow-[2px_2px_0px_#1A1A1A]">
                  <p className="italic">
                    "{lang === 'en' 
                      ? 'I approach code not just as typing, but as a structured product of rigorous analysis, modeling, and business logic mapping.' 
                      : 'Saya memandang kode bukan sekadar baris ketikan, melainkan hasil terstruktur dari analisis kebutuhan, rancangan database, dan pemetaan alur bisnis.'}"
                  </p>
                </div>
              </div>
            </div>

            {/* Texts Column */}
            <div className="lg:col-span-7 order-1 lg:order-2 space-y-6 text-left">
              <div className="space-y-2">
                <span className="text-xs font-extrabold text-[#5A5A40] uppercase tracking-widest font-sans">
                  {lang === 'en' ? 'Background & Philosophy' : 'Latar Belakang & Filosofi'}
                </span>
                <h3 className="text-4xl font-serif font-black text-[#1A1A1A] tracking-tight">
                  {t.aboutTitle}
                </h3>
              </div>

              <div className="space-y-4 text-base text-[#3A3A3A] leading-relaxed font-sans font-medium">
                <p>{t.aboutParagraph1}</p>
                <p>{t.aboutParagraph2}</p>
                <p>{t.aboutParagraph3}</p>
              </div>

              <div className="pt-4 flex flex-wrap gap-2">
                <span className="text-xs bg-white border-2 border-[#1A1A1A] text-[#1A1A1A] px-3.5 py-1.5 font-sans font-extrabold uppercase tracking-wider shadow-[2px_2px_0px_#1A1A1A]">
                  #WebDevelopment
                </span>
                <span className="text-xs bg-white border-2 border-[#1A1A1A] text-[#1A1A1A] px-3.5 py-1.5 font-sans font-extrabold uppercase tracking-wider shadow-[2px_2px_0px_#1A1A1A]">
                  #SystemAnalysis
                </span>
                <span className="text-xs bg-white border-2 border-[#1A1A1A] text-[#1A1A1A] px-3.5 py-1.5 font-sans font-extrabold uppercase tracking-wider shadow-[2px_2px_0px_#1A1A1A]">
                  #UMLModelling
                </span>
                <span className="text-xs bg-white border-2 border-[#1A1A1A] text-[#1A1A1A] px-3.5 py-1.5 font-sans font-extrabold uppercase tracking-wider shadow-[2px_2px_0px_#1A1A1A]">
                  #AIAssistedDev
                </span>
                <span className="text-xs bg-white border-2 border-[#1A1A1A] text-[#1A1A1A] px-3.5 py-1.5 font-sans font-extrabold uppercase tracking-wider shadow-[2px_2px_0px_#1A1A1A]">
                  #HKIPatents
                </span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 3. SKILLS SECTION */}
      <section id="skills" className="py-24 bg-white border-b-2 border-[#1A1A1A] relative">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#1a1a1a_2px,transparent_2px)] [background-size:24px_24px]"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
            <span className="text-xs font-extrabold text-[#5A5A40] uppercase tracking-widest font-sans">
              {lang === 'en' ? 'SKILLS INVENTORY' : 'DAFTAR KEAHLIAN'}
            </span>
            <h3 className="text-4xl font-serif font-black text-[#1A1A1A] tracking-tight">
              {t.skillsTitle}
            </h3>
            <p className="text-base text-[#3A3A3A] font-sans font-medium">
              {t.skillsSub}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillsData.map(category => (
              <div 
                key={category.id}
                className="bg-[#F2F0EB] border-2 border-[#1A1A1A] p-6 shadow-[5px_5px_0px_#1A1A1A] hover:shadow-[7px_7px_0px_#1A1A1A] transition-all duration-300 flex flex-col justify-between text-left group"
              >
                <div>
                  <div className="flex justify-between items-center mb-5 pb-3 border-b-2 border-[#1A1A1A]/40">
                    <h4 className="text-base font-serif font-black text-[#1A1A1A] tracking-wide">
                      {lang === 'en' ? category.name.en : category.name.id}
                    </h4>
                    <span className="text-[10px] text-[#5A5A40] font-sans uppercase tracking-widest font-extrabold">
                      {category.skills.length} skills
                    </span>
                  </div>

                  <div className="space-y-3.5">
                    {category.skills.map((skill, sIdx) => (
                      <div key={sIdx} className="flex justify-between items-center">
                        <span className="text-xs text-[#1A1A1A] font-sans font-semibold group-hover:text-[#5A5A40] transition-colors">{skill.name}</span>
                        <span className={`text-[9px] px-2.5 py-0.5 border-2 border-[#1A1A1A] font-bold uppercase tracking-widest font-sans ${
                          skill.level === 'Advanced' 
                            ? 'bg-[#1A1A1A] text-white' 
                            : skill.level === 'Intermediate'
                            ? 'bg-[#5A5A40] text-white'
                            : 'bg-white text-[#1A1A1A]'
                        }`}>
                          {skill.level}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#1A1A1A]/20 text-[10px] text-[#5A5A40] font-sans uppercase tracking-widest font-extrabold flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-[#5A5A40]"></span>
                  <span>Verified Competence</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. PROJECTS SECTION */}
      <section id="projects" className="py-24 bg-[#F2F0EB] border-b-2 border-[#1A1A1A] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
            <span className="text-xs font-extrabold text-[#5A5A40] uppercase tracking-widest font-sans">
              {lang === 'en' ? 'PRACTICAL CREDENTIALS' : 'BUKTI NYATA PORTFOLIO'}
            </span>
            <h3 className="text-4xl font-serif font-black text-[#1A1A1A] tracking-tight">
              {t.projectsTitle}
            </h3>
            <p className="text-base text-[#3A3A3A] font-sans font-medium">
              {t.projectsSub}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {projectsData.map(project => (
              <div 
                key={project.id}
                className="bg-white border-2 border-[#1A1A1A] overflow-hidden flex flex-col justify-between shadow-[6px_6px_0px_#1A1A1A] hover:shadow-[8px_8px_0px_#1A1A1A] hover:translate-y-[-2px] transition-all duration-300 group"
              >
                {/* Accent Banner */}
                <div className="h-3 bg-[#1A1A1A]"></div>

                <div className="p-6 text-left space-y-4">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] px-2.5 py-1.5 bg-[#F2F0EB] border-2 border-[#1A1A1A] text-[#1A1A1A] font-sans uppercase tracking-widest font-black">
                      {lang === 'en' ? project.role.en : project.role.id}
                    </span>
                    <span className="text-[10px] text-[#5A5A40] font-extrabold uppercase tracking-widest font-sans">CASE STUDY</span>
                  </div>

                  <div>
                    <h4 className="text-xl font-serif font-black text-[#1A1A1A] group-hover:text-[#5A5A40] transition-colors leading-tight">
                      {project.title}
                    </h4>
                    <p className="text-xs text-[#3A3A3A] line-clamp-3 mt-3 leading-relaxed font-sans font-medium">
                      {lang === 'en' ? project.solution.en : project.solution.id}
                    </p>
                  </div>

                  {/* Technology Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tech.slice(0, 4).map((tech, tIdx) => (
                      <span key={tIdx} className="text-[10px] bg-white text-[#1A1A1A] border-2 border-[#1A1A1A] px-2.5 py-1 font-mono font-bold shadow-[1px_1px_0px_#1A1A1A]">
                        {tech}
                      </span>
                    ))}
                    {project.tech.length > 4 && (
                      <span className="text-[9px] text-[#5A5A40] font-sans font-extrabold uppercase tracking-wider mt-1.5">+{project.tech.length - 4} more</span>
                    )}
                  </div>
                </div>

                {/* Bottom Trigger Action */}
                <div className="p-6 pt-0 text-left">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="w-full bg-[#5A5A40] hover:bg-[#454530] text-white border-2 border-[#1A1A1A] shadow-[3px_3px_0px_#1A1A1A] active:translate-y-[1px] active:shadow-[1px_1px_0px_#1A1A1A] text-xs font-sans font-extrabold uppercase tracking-widest py-3 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {lang === 'en' ? 'Open Case Study & Sandbox' : 'Buka Studi Kasus & Sandbox'}
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. EXPERIENCE SECTION */}
      <section id="experience" className="py-24 bg-white border-b-2 border-[#1A1A1A] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
            <span className="text-xs font-extrabold text-[#5A5A40] uppercase tracking-widest font-sans">
              {lang === 'en' ? 'CHRONOLOGY' : 'KRONOLOGI AKTIVITAS'}
            </span>
            <h3 className="text-4xl font-serif font-black text-[#1A1A1A] tracking-tight">
              {t.expTitle}
            </h3>
            <p className="text-base text-[#3A3A3A] font-sans font-medium">
              {t.expSub}
            </p>
          </div>

          <div className="max-w-3xl mx-auto text-left relative pl-8 border-l-2 border-[#1A1A1A] space-y-12">
            {experiencesData.map((exp, idx) => (
              <div key={exp.id} className="relative group">
                {/* Timeline node */}
                <div className="absolute -left-[39px] top-1 w-5 h-5 bg-white border-2 border-[#1A1A1A] shadow-[2px_2px_0px_#1A1A1A] flex items-center justify-center group-hover:bg-[#5A5A40] transition-colors">
                  <div className="w-1.5 h-1.5 bg-[#1A1A1A] group-hover:bg-white"></div>
                </div>

                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                    <h4 className="text-lg font-serif font-black text-[#1A1A1A] group-hover:text-[#5A5A40] transition-colors leading-tight">
                      {lang === 'en' ? exp.role.en : exp.role.id}
                    </h4>
                    <span className="text-[10px] font-bold text-white bg-[#5A5A40] border-2 border-[#1A1A1A] shadow-[2px_2px_0px_#1A1A1A] px-3 py-1 font-sans uppercase tracking-widest">
                      {exp.period}
                    </span>
                  </div>

                  <p className="text-xs font-bold text-[#1A1A1A] flex items-center gap-1.5 font-sans uppercase tracking-wider">
                    <Briefcase className="w-4 h-4 text-[#5A5A40]" />
                    {exp.company}
                  </p>

                  <ul className="list-disc pl-5 text-sm text-[#3A3A3A] space-y-1.5 mt-3 leading-relaxed font-medium">
                    {(lang === 'en' ? exp.contributions.en : exp.contributions.id).map((point, pIdx) => (
                      <li key={pIdx}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. CERTIFICATIONS SECTION */}
      <section id="certifications" className="py-24 bg-[#F2F0EB] border-b-2 border-[#1A1A1A] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
            <span className="text-xs font-extrabold text-[#5A5A40] uppercase tracking-widest font-sans">
              {lang === 'en' ? 'CREDENTIALS' : 'RECOGNISI & LEGALITAS'}
            </span>
            <h3 className="text-4xl font-serif font-black text-[#1A1A1A] tracking-tight">
              {t.certTitle}
            </h3>
            <p className="text-base text-[#3A3A3A] font-sans font-medium">
              {t.certSub}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {certificationsData.map(cert => (
              <div 
                key={cert.id}
                className="bg-white border-2 border-[#1A1A1A] p-6 shadow-[5px_5px_0px_#1A1A1A] hover:shadow-[7px_7px_0px_#1A1A1A] transition-all text-left flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="p-2.5 bg-[#5A5A40] text-[#F2F0EB] border-2 border-[#1A1A1A] shadow-[2px_2px_0px_#1A1A1A]">
                      <Award className="w-5 h-5" />
                    </div>
                    <span className={`text-[9px] px-2.5 py-1.5 border-2 border-[#1A1A1A] font-bold uppercase tracking-widest font-sans ${
                      cert.type === 'hki' 
                        ? 'bg-[#1A1A1A] text-white' 
                        : 'bg-white text-[#1A1A1A]'
                    }`}>
                      {cert.type === 'hki' ? t.certTypeHki : t.certTypeNetwork}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-base font-serif font-black text-[#1A1A1A] leading-snug">
                      {cert.title}
                    </h4>
                    <p className="text-xs text-[#5A5A40] mt-1 font-sans font-extrabold uppercase tracking-widest">
                      {cert.issuer}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t-2 border-[#1A1A1A]/20 space-y-2 text-[11px] font-sans font-bold">
                  {cert.idNumber && (
                    <div className="flex justify-between text-[#5A5A40]">
                      <span className="uppercase tracking-wider">{t.certId}:</span>
                      <span className="text-[#1A1A1A] font-black">{cert.idNumber}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#5A5A40]">
                    <span className="uppercase tracking-wider">{lang === 'en' ? 'Year Issued' : 'Tahun Terbit'}:</span>
                    <span className="text-[#1A1A1A] font-black">{cert.year}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. CONTACT SECTION */}
      <section id="contact" className="py-24 bg-white border-b-2 border-[#1A1A1A] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
            <span className="text-xs font-extrabold text-[#5A5A40] uppercase tracking-widest font-sans">
              {lang === 'en' ? 'CONNECT' : 'HUBUNGKAn KOMUNIKASI'}
            </span>
            <h3 className="text-4xl font-serif font-black text-[#1A1A1A] tracking-tight">
              {t.contactTitle}
            </h3>
            <p className="text-base text-[#3A3A3A] font-sans font-medium">
              {t.contactSub}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto">
            
            {/* Direct Information */}
            <div className="lg:col-span-5 text-left space-y-6">
              <h4 className="text-2xl font-serif font-black text-[#1A1A1A] tracking-tight">
                {lang === 'en' ? 'Ready to collaborate?' : 'Mari berdiskusi!'}
              </h4>
              <p className="text-base text-[#3A3A3A] font-medium leading-relaxed">
                {t.contactText}
              </p>

              <div className="space-y-4 text-xs font-sans">
                <a 
                  href="mailto:mhdrizky0904@gmail.com" 
                  className="flex items-center gap-3 p-4 bg-white border-2 border-[#1A1A1A] hover:bg-[#F2F0EB] shadow-[3px_3px_0px_#1A1A1A] hover:shadow-[4px_4px_0px_#1A1A1A] transition-all text-[#1A1A1A] group"
                >
                  <div className="p-2 bg-[#5A5A40] border-2 border-[#1A1A1A] text-white transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[9px] text-[#5A5A40] uppercase tracking-widest font-black">EMAIL ADDRESS</div>
                    <div className="text-xs font-black mt-0.5">mhdrizky0904@gmail.com</div>
                  </div>
                </a>

                <a 
                  href="https://github.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-3 p-4 bg-white border-2 border-[#1A1A1A] hover:bg-[#F2F0EB] shadow-[3px_3px_0px_#1A1A1A] hover:shadow-[4px_4px_0px_#1A1A1A] transition-all text-[#1A1A1A] group"
                >
                  <div className="p-2 bg-[#5A5A40] border-2 border-[#1A1A1A] text-white transition-colors">
                    <Github className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[9px] text-[#5A5A40] uppercase tracking-widest font-black">GITHUB ACCOUNT</div>
                    <div className="text-xs font-black mt-0.5">github.com/mhdrizky</div>
                  </div>
                </a>

                <a 
                  href="https://linkedin.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-3 p-4 bg-white border-2 border-[#1A1A1A] hover:bg-[#F2F0EB] shadow-[3px_3px_0px_#1A1A1A] hover:shadow-[4px_4px_0px_#1A1A1A] transition-all text-[#1A1A1A] group"
                >
                  <div className="p-2 bg-[#5A5A40] border-2 border-[#1A1A1A] text-white transition-colors">
                    <Linkedin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[9px] text-[#5A5A40] uppercase tracking-widest font-black">LINKEDIN PROFILE</div>
                    <div className="text-xs font-black mt-0.5">linkedin.com/in/mhdrizky</div>
                  </div>
                </a>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => setIsResumeOpen(true)}
                  className="w-full bg-[#5A5A40] hover:bg-[#454530] text-white font-sans font-extrabold text-xs uppercase tracking-wider py-4 border-2 border-[#1A1A1A] shadow-[4px_4px_0px_#1A1A1A] active:translate-y-[1px] active:shadow-[1px_1px_0px_#1A1A1A] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  {lang === 'en' ? 'Open & Print Resume (PDF)' : 'Buka & Cetak Resume CV (PDF)'}
                </button>
              </div>
            </div>

            {/* Simulated Form submission panel */}
            <div className="lg:col-span-7">
              <form onSubmit={handleContactSubmit} className="bg-white border-2 border-[#1A1A1A] shadow-[6px_6px_0px_#1A1A1A] p-8 text-left space-y-5">
                {contactSubmitted ? (
                  <div className="py-10 text-center space-y-4 animate-in fade-in zoom-in duration-300">
                    <div className="w-14 h-14 bg-[#F2F0EB] text-[#5A5A40] border-2 border-[#1A1A1A] flex items-center justify-center mx-auto shadow-[3px_3px_0px_#1A1A1A]">
                      <CheckCircle className="w-7 h-7" />
                    </div>
                    <div className="space-y-1">
                      <h5 className="font-serif font-black text-[#1A1A1A] text-lg">
                        {lang === 'en' ? 'Form Simulated Successfully' : 'Formulir Berhasil Disimulasikan'}
                      </h5>
                      <p className="text-xs text-[#5A5A40] font-sans font-extrabold uppercase tracking-wider max-w-sm mx-auto leading-relaxed mt-2">
                        {t.contactSuccess}
                      </p>
                    </div>
                  </div>
                ) : (
                  <>
                    <h4 className="text-xs font-black text-[#1A1A1A] uppercase tracking-widest font-sans border-b-2 border-[#1A1A1A] pb-3">
                      {lang === 'en' ? 'Leave a Message' : 'Kirim Pesan Langsung'}
                    </h4>

                    <div>
                      <label className="block text-xs text-[#1A1A1A] uppercase font-sans font-extrabold tracking-widest mb-1.5">
                        {t.contactFormName}
                      </label>
                      <input
                        type="text"
                        required
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full bg-white border-2 border-[#1A1A1A] text-[#1A1A1A] text-xs p-3.5 focus:outline-none focus:border-[#5A5A40] font-sans font-semibold shadow-[2px_2px_0px_#1A1A1A]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-[#1A1A1A] uppercase font-sans font-extrabold tracking-widest mb-1.5">
                        {t.contactFormEmail}
                      </label>
                      <input
                        type="email"
                        required
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        placeholder="johndoe@example.com"
                        className="w-full bg-white border-2 border-[#1A1A1A] text-[#1A1A1A] text-xs p-3.5 focus:outline-none focus:border-[#5A5A40] font-sans font-semibold shadow-[2px_2px_0px_#1A1A1A]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-[#1A1A1A] uppercase font-sans font-extrabold tracking-widest mb-1.5">
                        {t.contactFormMessage}
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={contactForm.message}
                        onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                        placeholder="Type your project overview here..."
                        className="w-full bg-white border-2 border-[#1A1A1A] text-[#1A1A1A] text-xs p-3.5 focus:outline-none focus:border-[#5A5A40] font-sans font-semibold resize-none shadow-[2px_2px_0px_#1A1A1A]"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full bg-[#1A1A1A] hover:bg-[#333333] text-white border-2 border-[#1A1A1A] shadow-[4px_4px_0px_#5A5A40] active:translate-y-[1px] active:shadow-[1px_1px_0px_#1A1A1A] font-sans font-extrabold text-xs uppercase tracking-widest py-3.5 transition-all cursor-pointer"
                      >
                        {t.contactFormSubmit}
                      </button>
                    </div>
                  </>
                )}
              </form>
            </div>

          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-16 border-t-2 border-[#1A1A1A] bg-[#F2F0EB] text-center text-xs text-[#5A5A40] no-print" id="footer-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex justify-center space-x-6 text-xs font-sans font-extrabold uppercase tracking-widest">
            <a href="mailto:mhdrizky0904@gmail.com" className="text-[#1A1A1A] hover:line-through transition-colors">Email</a>
            <span>•</span>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-[#1A1A1A] hover:line-through transition-colors">GitHub</a>
            <span>•</span>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-[#1A1A1A] hover:line-through transition-colors">LinkedIn</a>
          </div>
          <p className="font-sans font-bold text-xs uppercase tracking-wider text-[#1A1A1A]">
            {t.footerBuiltWith}
          </p>
          <p className="text-[10px] text-[#5A5A40] font-sans font-extrabold uppercase tracking-widest">
            © 2026 Mhd Rizky. {lang === 'en' ? 'All rights reserved.' : 'Hak cipta dilindungi undang-undang.'}
          </p>
        </div>
      </footer>


      {/* PROJECT CASE STUDY MODAL & SANDBOX DOCK */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-[#F2F0EB]/85 backdrop-blur-sm flex justify-center items-start p-4 md:p-10" id="case-study-modal">
          <div className="bg-white border-3 border-[#1A1A1A] rounded-none w-full max-w-4xl shadow-[8px_8px_0px_#1A1A1A] overflow-hidden animate-in fade-in zoom-in duration-200">
            
            {/* Header */}
            <div className="p-5 bg-[#1A1A1A] text-white border-b-2 border-[#1A1A1A] flex justify-between items-center">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#F2F0EB] font-sans block font-extrabold">
                  {lang === 'en' ? selectedProject.role.en : selectedProject.role.id}
                </span>
                <h4 className="text-xl font-serif font-black text-white mt-0.5">
                  {selectedProject.title}
                </h4>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-2 text-[#F2F0EB] hover:text-white hover:bg-white/10 rounded-none border-2 border-transparent hover:border-white transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body Info */}
            <div className="p-6 md:p-8 overflow-y-auto max-h-[75vh] space-y-8 text-[#1A1A1A]">
              
              {/* Context Columns */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                {/* Left Side Problem & Solution */}
                <div className="space-y-6">
                  <div>
                    <h5 className="text-xs font-extrabold uppercase tracking-widest text-[#5A5A40] flex items-center gap-1.5 font-sans">
                      <span className="w-2 h-2 bg-red-500"></span>
                      {t.projectProblem}
                    </h5>
                    <p className="text-sm text-[#3A3A3A] font-medium mt-2 leading-relaxed font-sans">
                      {lang === 'en' ? selectedProject.problem.en : selectedProject.problem.id}
                    </p>
                  </div>

                  <div>
                    <h5 className="text-xs font-extrabold uppercase tracking-widest text-[#5A5A40] flex items-center gap-1.5 font-sans">
                      <span className="w-2 h-2 bg-emerald-500"></span>
                      {t.projectSolution}
                    </h5>
                    <p className="text-sm text-[#3A3A3A] font-medium mt-2 leading-relaxed font-sans">
                      {lang === 'en' ? selectedProject.solution.en : selectedProject.solution.id}
                    </p>
                  </div>
                </div>

                {/* Right Side Tech & Highlights */}
                <div className="space-y-4 bg-[#F2F0EB] p-5 rounded-none border-2 border-[#1A1A1A] shadow-[4px_4px_0px_#1A1A1A]">
                  <div>
                    <h5 className="text-xs font-extrabold uppercase tracking-widest text-[#5A5A40] font-sans">
                      {lang === 'en' ? 'System Tech Stack' : 'Teknologi Sistem'}
                    </h5>
                    <div className="flex flex-wrap gap-1.5 mt-2.5">
                      {selectedProject.tech.map((tech, idx) => (
                        <span key={idx} className="text-[10px] bg-white border-2 border-[#1A1A1A] px-2.5 py-1 text-[#1A1A1A] font-mono font-bold shadow-[1px_1px_0px_#1A1A1A]">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {selectedProject.metrics && (
                    <div className="pt-2">
                      <h5 className="text-xs font-extrabold uppercase tracking-widest text-[#5A5A40] font-sans">
                        {t.projectMetrics}
                      </h5>
                      <p className="text-sm font-serif font-black text-[#5A5A40] mt-1 italic">
                        {lang === 'en' ? selectedProject.metrics.en : selectedProject.metrics.id}
                      </p>
                    </div>
                  )}

                  <div>
                    <h5 className="text-xs font-extrabold uppercase tracking-widest text-[#5A5A40] font-sans">
                      {t.projectOutcome}
                    </h5>
                    <p className="text-xs text-[#3A3A3A] font-sans font-medium mt-1 leading-relaxed">
                      {lang === 'en' ? selectedProject.outcome.en : selectedProject.outcome.id}
                    </p>
                  </div>
                </div>
              </div>

              {/* Contributions */}
              <div className="text-left border-t-2 border-[#1A1A1A]/20 pt-6">
                <h5 className="text-xs font-extrabold uppercase tracking-widest text-[#5A5A40] mb-4 font-sans flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#5A5A40]" />
                  {t.projectContributions}
                </h5>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {(lang === 'en' ? selectedProject.contribution.en : selectedProject.contribution.id).map((ct, idx) => (
                    <li key={idx} className="bg-[#F2F0EB] border-2 border-[#1A1A1A] p-4 rounded-none shadow-[3px_3px_0px_#1A1A1A] text-xs text-[#1A1A1A] font-sans font-medium flex gap-2">
                      <CheckCircle className="w-4 h-4 text-[#5A5A40] shrink-0 mt-0.5" />
                      <span>{ct}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* EMBEDDED INTERACTIVE SANDBOX DEMO */}
              <div className="border-t-2 border-[#1A1A1A]/20 pt-6 text-left space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h5 className="text-xs font-extrabold uppercase tracking-widest text-[#5A5A40] font-sans flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#5A5A40]" />
                    {t.interactiveSandbox}
                  </h5>
                  <span className="text-[10px] text-[#1A1A1A] font-sans font-extrabold uppercase tracking-wider bg-[#F2F0EB] px-3 py-1 border-2 border-[#1A1A1A] shadow-[2px_2px_0px_#1A1A1A]">
                    {selectedProject.id === 'stunting-clinic' && (lang === 'en' ? 'Stunting WHO Assessment Simulation' : 'Simulasi Perhitungan WHO')}
                    {selectedProject.id === 'churn-sentinel' && (lang === 'en' ? 'Live SVM decision boundary model' : 'Pola Keputusan Hyperplane SVM')}
                    {selectedProject.id === 'volunteer-hub' && (lang === 'en' ? 'Relational ERD Integrity diagram' : 'Relasi Database MySQL')}
                  </span>
                </div>

                <p className="text-xs text-[#3A3A3A] font-sans font-medium">
                  {selectedProject.id === 'stunting-clinic' && t.sandboxStuntingDesc}
                  {selectedProject.id === 'churn-sentinel' && t.sandboxChurnDesc}
                  {selectedProject.id === 'volunteer-hub' && t.sandboxVolunteerDesc}
                </p>

                {/* Load the actual interactive component */}
                {selectedProject.id === 'stunting-clinic' && (
                  <InteractiveStuntingWidget lang={lang} />
                )}
                {selectedProject.id === 'churn-sentinel' && (
                  <InteractiveChurnWidget lang={lang} />
                )}
                {selectedProject.id === 'volunteer-hub' && (
                  <InteractiveDatabaseWidget lang={lang} />
                )}
              </div>

            </div>

            {/* Modal Actions */}
            <div className="p-5 bg-[#F2F0EB] border-t-2 border-[#1A1A1A] text-right no-print">
              <button
                onClick={() => setSelectedProject(null)}
                className="bg-[#1A1A1A] hover:bg-[#333333] text-white font-sans font-extrabold text-xs uppercase tracking-widest px-6 py-3 border-2 border-[#1A1A1A] shadow-[3px_3px_0px_#5A5A40] active:translate-y-[1px] active:shadow-[1px_1px_0px_#1A1A1A] transition-all cursor-pointer"
              >
                {t.closeDetails}
              </button>
            </div>

          </div>
        </div>
      )}

      {/* PRINTABLE RESUME SYSTEM DIALOG MODAL */}
      <PrintableResume 
        lang={lang} 
        isOpen={isResumeOpen} 
        onClose={() => setIsResumeOpen(false)} 
      />

    </div>
  );
}
