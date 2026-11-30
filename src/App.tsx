import { useState, useEffect, useRef } from 'react';
import {
  Github,
  Mail,
  FileText,
  Database,
  Brain,
  Baby,
  FileCheck,
  Award,
  Menu,
  X,
  Check,
  Sparkles,
  Code,
  User,
  ExternalLink,
  Calendar,
  Monitor,
  HeartHandshake,
  Layers,
  CheckCircle,
  Briefcase,
  MapPin
} from 'lucide-react';
import { projectsData, experiencesData, certificationsData, skillsData, translationDict } from './data';
import { Project } from './types';
import InteractiveStuntingWidget from './components/InteractiveStuntingWidget';
import InteractiveChurnWidget from './components/InteractiveChurnWidget';
import InteractiveDatabaseWidget from './components/InteractiveDatabaseWidget';
import PrintableResume from './components/PrintableResume';
import AdminPanel from './components/AdminPanel';

const contactEmail = 'mhdrizky0904@gmail.com';
const githubProfile = 'https://github.com/rizky-lubis';

const navigation = [
  ['home', 'navHome'],
  ['projects', 'navProjects'],
  ['about', 'navAbout'],
  ['skills', 'navSkills'],
  ['experience', 'navExperience'],
  ['certifications', 'navCertifications'],
  ['contact', 'navContact'],
] as const;
const sectionsFromBottom = [...navigation].reverse();

const projectIcons = new Map<string, typeof Code>([
  ['stunting-clinic', Baby],
  ['churn-sentinel', Brain],
  ['volunteer-hub', Database],
]);

export default function App() {
  const [isAdmin, setIsAdmin] = useState(() => window.location.hash === '#admin');

  useEffect(() => {
    const checkHash = () => setIsAdmin(window.location.hash === '#admin');
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, []);

  return isAdmin
    ? <AdminPanel onExit={() => { window.location.hash = ''; }} />
    : <Portfolio />;
}

function Portfolio() {
  const [lang, setLang] = useState<'id' | 'en'>('id');
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const projectDialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    return () => { document.documentElement.lang = 'id'; };
  }, [lang]);

  useEffect(() => {
    const handleScroll = () => {
      const headerHeight = document.getElementById('main-navigation')?.offsetHeight ?? 0;
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const visible = sectionsFromBottom.find(([id]) =>
        (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= headerHeight + 32
      );
      setActiveSection(atBottom ? 'contact' : visible?.[0] ?? 'home');
    };

    const sections = navigation.map(([id]) => document.getElementById(id));
    const observer = new ResizeObserver(handleScroll);
    sections.forEach(section => { if (section) observer.observe(section); });
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (selectedProject && projectDialog.current && !projectDialog.current.open) {
      projectDialog.current.showModal();
    }
  }, [selectedProject]);

  const t = translationDict[lang];
  const menuLabel = lang === 'en' ? 'Main navigation' : 'Navigasi utama';
  const links = navigation.map(([id, label]) => (
    <a
      key={id}
      href={`#${id}`}
      onClick={() => setIsMobileMenuOpen(false)}
      aria-current={activeSection === id ? 'location' : undefined}
    >
      {t[label]}
    </a>
  ));
  const resumeButton = (
    <button
      type="button"
      className="portfolio-button portfolio-button-secondary"
      onClick={() => {
        setIsMobileMenuOpen(false);
        setIsResumeOpen(true);
      }}
    >
      <FileText size={17} aria-hidden="true" />
      {lang === 'en' ? 'View CV' : 'Lihat CV'}
    </button>
  );

  return (
    <div className="portfolio">
      <a className="portfolio-skip" href="#main-content">
        {lang === 'en' ? 'Skip to content' : 'Lewati ke konten'}
      </a>
      <header className="portfolio-header no-print" id="main-navigation">
        <div className="portfolio-shell portfolio-header-row">
          <a className="portfolio-brand" href="#home" onClick={() => setIsMobileMenuOpen(false)}>
            <span aria-hidden="true">MR</span>
            Mhd Rizky
          </a>
          <nav className="portfolio-nav portfolio-nav-desktop" aria-label={menuLabel}>{links}</nav>
          <div className="portfolio-header-actions">
            <div className="portfolio-language" role="group" aria-label={lang === 'en' ? 'Language' : 'Bahasa'}>
              <button type="button" lang="id" aria-label="Bahasa Indonesia" aria-pressed={lang === 'id'} onClick={() => setLang('id')}>ID</button>
              <button type="button" lang="en" aria-label="English" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
            </div>
            <div className="portfolio-cv-desktop">{resumeButton}</div>
            <button
              type="button"
              className="portfolio-menu-toggle"
              aria-label={menuLabel}
              aria-expanded={isMobileMenuOpen}
              aria-controls={isMobileMenuOpen ? 'mobile-navigation' : undefined}
              onClick={() => setIsMobileMenuOpen(open => !open)}
            >
              {isMobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
        {isMobileMenuOpen && (
          <nav className="portfolio-shell portfolio-nav portfolio-nav-mobile" id="mobile-navigation" aria-label={menuLabel}>
            {links}
            {resumeButton}
          </nav>
        )}
      </header>

      <main id="main-content">
        <section id="home" className="portfolio-hero">
          <div className="portfolio-shell portfolio-hero-grid">
            <div>
              <p className="portfolio-eyebrow">
                <MapPin size={16} aria-hidden="true" /> Jakarta, Indonesia
              </p>
              <h1>Mhd Rizky<span>.</span></h1>
              <p className="portfolio-role">
                {lang === 'en' ? 'Full Stack Web Developer & System Analyst' : 'Full Stack Web Developer & Analis Sistem'}
              </p>
              <p className="portfolio-intro">{t.heroSub}</p>
              <div className="portfolio-hero-actions">
                <a className="portfolio-button portfolio-button-primary" href="#projects">{t.ctaSeeProjects}</a>
                <a className="portfolio-button portfolio-button-secondary" href="#contact">{t.ctaContactMe}</a>
              </div>
            </div>
            {projectsData.length > 0 && (
              <aside className="portfolio-spotlight" aria-labelledby="spotlight-title">
                <h2 id="spotlight-title">{lang === 'en' ? 'Project index' : 'Jelajahi proyek'}</h2>
                <ul>
                  {projectsData.slice(0, 3).map(project => {
                    const Icon = projectIcons.get(project.id) ?? Code;
                    return (
                      <li key={project.id}>
                        <button type="button" onClick={() => setSelectedProject(project)}>
                          <span className="portfolio-project-icon" data-project={project.id}><Icon size={21} aria-hidden="true" /></span>
                          <span>
                            <strong>{project.title}</strong>
                            <small>{project.tech.slice(0, 3).join(' · ')}</small>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </aside>
            )}
          </div>
        </section>

        <section id="projects" className="portfolio-projects">
          <div className="portfolio-shell">
            <div className="portfolio-section-heading">
              <h2>{t.projectsTitle}</h2>
              <p>{t.projectsSub}</p>
            </div>
            <div className="portfolio-project-grid">
              {projectsData.map(project => {
                const Icon = projectIcons.get(project.id) ?? Code;
                return (
                  <article className="portfolio-project-card" key={project.id}>
                    <div className="portfolio-project-art" data-project={project.id}>
                      <Icon size={40} strokeWidth={1.5} aria-hidden="true" />
                    </div>
                    <div className="portfolio-project-body">
                      <p className="portfolio-project-role">{project.role[lang]}</p>
                      <h3>{project.title}</h3>
                      <p>{project.solution[lang]}</p>
                      <ul className="portfolio-tech">
                        {project.tech.slice(0, 4).map(tech => <li key={tech}>{tech}</li>)}
                      </ul>
                      <button
                        type="button"
                        className="portfolio-button portfolio-button-secondary"
                        aria-label={`${t.viewDetails}: ${project.title}`}
                        onClick={() => setSelectedProject(project)}
                      >
                        {t.viewDetails}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="py-14 sm:py-20 border-b-2 border-[#1B241E] relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

              {/* Visual Column (Illustration) */}
              <div className="lg:col-span-5 order-2 lg:order-1">
                <div className="bg-white border border-[#CDD6CC] rounded-2xl p-5 sm:p-8 relative shadow-sm">
                  <div className="absolute -top-3 -right-3 w-12 h-12 bg-[#385743] text-white border-2 border-[#1B241E] flex items-center justify-center shadow-[2px_2px_0px_#1B241E]">
                    <User className="w-6 h-6" />
                  </div>

                  <h3 className="text-xs font-extrabold text-[#1B241E] mb-4 uppercase tracking-widest font-sans border-b-2 border-[#1B241E] pb-2">
                    {lang === 'en' ? 'Identity Overview' : 'Profil Kompetensi'}
                  </h3>

                  <div className="space-y-4 text-xs font-mono text-[#1B241E]">
                    <div className="flex flex-wrap justify-between gap-x-3 gap-y-1 pb-2 border-b border-[#1B241E]/20">
                      <span className="text-[#385743] font-bold">PROGRAM</span>
                      <span className="font-bold">Informatika (Informatics)</span>
                    </div>
                    <div className="flex flex-wrap justify-between gap-x-3 gap-y-1 pb-2 border-b border-[#1B241E]/20">
                      <span className="text-[#385743] font-bold">CAMPUS</span>
                      <span className="font-bold">Universitas Nusa Mandiri</span>
                    </div>
                    <div className="flex flex-wrap justify-between gap-x-3 gap-y-1 pb-2 border-b border-[#1B241E]/20">
                      <span className="text-[#385743] font-bold">CORE FOCUS</span>
                      <span className="text-[#385743] font-black underline">Full Stack Dev / System Analyst</span>
                    </div>
                    <div className="flex flex-wrap justify-between gap-x-3 gap-y-1 pb-2 border-b border-[#1B241E]/20">
                      <span className="text-[#385743] font-bold">HAK CIPTA / COPYRIGHT</span>
                      <span className="text-[#385743] font-black uppercase">2 Computer Program HKIs</span>
                    </div>
                    <div className="flex flex-wrap justify-between gap-3">
                      <span className="text-[#385743] font-bold">LOCATIONS</span>
                      <span className="font-bold">Jakarta, Indonesia</span>
                    </div>
                  </div>

                  <div className="mt-6 bg-[#F5F6F0] p-4 border-2 border-[#1B241E] text-xs leading-relaxed text-[#1B241E] font-serif shadow-[2px_2px_0px_#1B241E]">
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
                  <span className="text-xs font-extrabold text-[#385743] uppercase tracking-widest font-sans">
                    {lang === 'en' ? 'Background & Philosophy' : 'Latar Belakang & Filosofi'}
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1B241E] tracking-tight">
                    {t.aboutTitle}
                  </h2>
                </div>

                <div className="space-y-4 text-base text-[#3A3A3A] leading-relaxed font-sans font-medium">
                  <p>{t.aboutParagraph1}</p>
                  <p>{t.aboutParagraph2}</p>
                  <p>{t.aboutParagraph3}</p>
                </div>

                <div className="pt-4 flex flex-wrap gap-2">
                  <span className="text-xs bg-white border-2 border-[#1B241E] text-[#1B241E] px-3.5 py-1.5 font-sans font-extrabold uppercase tracking-wider shadow-[2px_2px_0px_#1B241E]">
                    #WebDevelopment
                  </span>
                  <span className="text-xs bg-white border-2 border-[#1B241E] text-[#1B241E] px-3.5 py-1.5 font-sans font-extrabold uppercase tracking-wider shadow-[2px_2px_0px_#1B241E]">
                    #SystemAnalysis
                  </span>
                  <span className="text-xs bg-white border-2 border-[#1B241E] text-[#1B241E] px-3.5 py-1.5 font-sans font-extrabold uppercase tracking-wider shadow-[2px_2px_0px_#1B241E]">
                    #UMLModelling
                  </span>
                  <span className="text-xs bg-white border-2 border-[#1B241E] text-[#1B241E] px-3.5 py-1.5 font-sans font-extrabold uppercase tracking-wider shadow-[2px_2px_0px_#1B241E]">
                    #AIAssistedDev
                  </span>
                  <span className="text-xs bg-white border-2 border-[#1B241E] text-[#1B241E] px-3.5 py-1.5 font-sans font-extrabold uppercase tracking-wider shadow-[2px_2px_0px_#1B241E]">
                    #HakCipta
                  </span>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="py-14 sm:py-20 bg-white border-b-2 border-[#1B241E] relative">
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#1a1a1a_2px,transparent_2px)] [background-size:24px_24px]"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

            <div className="space-y-3 mb-8 sm:mb-12">
              <span className="text-xs font-extrabold text-[#385743] uppercase tracking-widest font-sans">
                {lang === 'en' ? 'SKILLS INVENTORY' : 'DAFTAR KEAHLIAN'}
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1B241E] tracking-tight">
                {t.skillsTitle}
              </h2>
              <p className="max-w-3xl text-base text-[#3A3A3A] font-sans font-medium">
                {t.skillsSub}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {skillsData.map(category => (
                <div
                  key={category.id}
                  className="bg-[#F5F6F0] border-2 border-[#1B241E] p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between text-left group"
                >
                  <div>
                    <div className="flex justify-between items-center mb-5 pb-3 border-b-2 border-[#1B241E]/40">
                      <h4 className="text-base font-serif font-black text-[#1B241E] tracking-wide">
                        {lang === 'en' ? category.name.en : category.name.id}
                      </h4>
                      <span className="text-[10px] text-[#385743] font-sans uppercase tracking-widest font-extrabold">
                        {category.skills.length} skills
                      </span>
                    </div>

                    <div className="space-y-3.5">
                      {category.skills.map((skill, sIdx) => (
                        <div key={sIdx} className="flex justify-between items-center">
                          <span className="text-xs text-[#1B241E] font-sans font-semibold group-hover:text-[#385743] transition-colors">{skill.name}</span>
                          <span className={`text-[9px] px-2.5 py-0.5 border-2 border-[#1B241E] font-bold uppercase tracking-widest font-sans ${
                            skill.level === 'Advanced'
                              ? 'bg-[#1B241E] text-white'
                              : skill.level === 'Intermediate'
                              ? 'bg-[#385743] text-white'
                              : 'bg-white text-[#1B241E]'
                          }`}>
                            {skill.level}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#1B241E]/20 text-[10px] text-[#385743] font-sans uppercase tracking-widest font-extrabold flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-[#385743]"></span>
                    <span>Verified Competence</span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section id="experience" className="py-14 sm:py-20 bg-white border-b-2 border-[#1B241E] relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className="space-y-3 mb-8 sm:mb-12">
              <span className="text-xs font-extrabold text-[#385743] uppercase tracking-widest font-sans">
                {lang === 'en' ? 'CHRONOLOGY' : 'KRONOLOGI AKTIVITAS'}
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1B241E] tracking-tight">
                {t.expTitle}
              </h2>
              <p className="max-w-3xl text-base text-[#3A3A3A] font-sans font-medium">
                {t.expSub}
              </p>
            </div>

            <div className="max-w-3xl mx-auto text-left relative pl-8 border-l-2 border-[#1B241E] space-y-12">
              {experiencesData.map((exp, idx) => (
                <div key={exp.id} className="relative group">
                  {/* Timeline node */}
                  <div className="absolute -left-[39px] top-1 w-5 h-5 bg-white border-2 border-[#1B241E] shadow-[2px_2px_0px_#1B241E] flex items-center justify-center group-hover:bg-[#385743] transition-colors">
                    <div className="w-1.5 h-1.5 bg-[#1B241E] group-hover:bg-white"></div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                      <h4 className="text-lg font-serif font-black text-[#1B241E] group-hover:text-[#385743] transition-colors leading-tight">
                        {lang === 'en' ? exp.role.en : exp.role.id}
                      </h4>
                      <span className="text-[10px] font-bold text-white bg-[#385743] border-2 border-[#1B241E] shadow-[2px_2px_0px_#1B241E] px-3 py-1 font-sans uppercase tracking-widest">
                        {exp.period}
                      </span>
                    </div>

                    <p className="text-xs font-bold text-[#1B241E] flex items-center gap-1.5 font-sans uppercase tracking-wider">
                      <Briefcase className="w-4 h-4 text-[#385743]" />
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

        {/* CERTIFICATIONS SECTION */}
        <section id="certifications" className="py-14 sm:py-20 bg-[#F5F6F0] border-b-2 border-[#1B241E] relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className="space-y-3 mb-8 sm:mb-12">
              <span className="text-xs font-extrabold text-[#385743] uppercase tracking-widest font-sans">
                {lang === 'en' ? 'CREDENTIALS' : 'RECOGNISI & LEGALITAS'}
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1B241E] tracking-tight">
                {t.certTitle}
              </h2>
              <p className="max-w-3xl text-base text-[#3A3A3A] font-sans font-medium">
                {t.certSub}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {certificationsData.map(cert => (
                <div
                  key={cert.id}
                  className="bg-white border-2 border-[#1B241E] p-6 rounded-2xl shadow-sm hover:shadow-md transition-all text-left flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <div className="p-2.5 bg-[#385743] text-[#F5F6F0] border-2 border-[#1B241E] shadow-[2px_2px_0px_#1B241E]">
                        <Award className="w-5 h-5" />
                      </div>
                      <span className={`text-[9px] px-2.5 py-1.5 border-2 border-[#1B241E] font-bold uppercase tracking-widest font-sans ${
                        cert.type === 'hki'
                          ? 'bg-[#1B241E] text-white'
                          : 'bg-white text-[#1B241E]'
                      }`}>
                        {cert.type === 'hki' ? t.certTypeHki : t.certTypeNetwork}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-base font-serif font-black text-[#1B241E] leading-snug">
                        {cert.title}
                      </h4>
                      <p className="text-xs text-[#385743] mt-1 font-sans font-extrabold uppercase tracking-widest">
                        {cert.issuer}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t-2 border-[#1B241E]/20 space-y-2 text-[11px] font-sans font-bold">
                    {cert.idNumber && (
                      <div className="flex justify-between text-[#385743]">
                        <span className="uppercase tracking-wider">{t.certId}:</span>
                        <span className="text-[#1B241E] font-black">{cert.idNumber}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-[#385743]">
                      <span className="uppercase tracking-wider">{lang === 'en' ? 'Year Issued' : 'Tahun Terbit'}:</span>
                      <span className="text-[#1B241E] font-black">{cert.year}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        <section id="contact" className="portfolio-contact">
          <div className="portfolio-shell">
            <h2>{t.contactTitle}</h2>
            <p>{t.contactText}</p>
            <div className="portfolio-hero-actions">
              <a className="portfolio-button portfolio-button-primary" href={`mailto:${contactEmail}`}>
                <Mail size={18} aria-hidden="true" /> {contactEmail}
              </a>
              <a className="portfolio-button portfolio-button-secondary" href={githubProfile} target="_blank" rel="noopener noreferrer">
                <Github size={18} aria-hidden="true" /> GitHub
              </a>
              {resumeButton}
            </div>
          </div>
        </section>
      </main>
      <footer className="portfolio-footer no-print">
        <div className="portfolio-shell">
          <p>© {new Date().getFullYear()} Mhd Rizky</p>
          <a href="#home">{lang === 'en' ? 'Back to top' : 'Kembali ke atas'}</a>
        </div>
      </footer>

      {/* PROJECT CASE STUDY MODAL & SANDBOX DOCK */}
      {selectedProject && (
        <dialog
          ref={projectDialog}
          className="portfolio-dialog"
          aria-labelledby="case-study-title"
          onClose={() => setSelectedProject(null)}
        >

          {/* Header */}
          <div className="p-5 bg-[#1B241E] text-white border-b-2 border-[#1B241E] flex justify-between items-center">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#F5F6F0] font-sans block font-extrabold">
                {lang === 'en' ? selectedProject.role.en : selectedProject.role.id}
              </span>
              <h2 id="case-study-title" className="text-xl font-serif font-bold text-white mt-0.5">
                {selectedProject.title}
              </h2>
            </div>
            <button
              onClick={() => projectDialog.current?.close()}
              aria-label={t.closeDetails}
              className="p-2 text-[#F5F6F0] hover:text-white hover:bg-white/10 rounded-none border-2 border-transparent hover:border-white transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Info */}
          <div className="p-4 sm:p-6 md:p-8 space-y-8 text-[#1B241E]">

            {/* Context Columns */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              {/* Left Side Problem & Solution */}
              <div className="space-y-6">
                <div>
                  <h5 className="text-xs font-extrabold uppercase tracking-widest text-[#385743] flex items-center gap-1.5 font-sans">
                    <span className="w-2 h-2 bg-red-500"></span>
                    {t.projectProblem}
                  </h5>
                  <p className="text-sm text-[#3A3A3A] font-medium mt-2 leading-relaxed font-sans">
                    {lang === 'en' ? selectedProject.problem.en : selectedProject.problem.id}
                  </p>
                </div>

                <div>
                  <h5 className="text-xs font-extrabold uppercase tracking-widest text-[#385743] flex items-center gap-1.5 font-sans">
                    <span className="w-2 h-2 bg-emerald-500"></span>
                    {t.projectSolution}
                  </h5>
                  <p className="text-sm text-[#3A3A3A] font-medium mt-2 leading-relaxed font-sans">
                    {lang === 'en' ? selectedProject.solution.en : selectedProject.solution.id}
                  </p>
                </div>
              </div>

              {/* Right Side Tech & Highlights */}
              <div className="space-y-4 bg-[#F5F6F0] p-5 rounded-none border-2 border-[#1B241E] shadow-[4px_4px_0px_#1B241E]">
                <div>
                  <h5 className="text-xs font-extrabold uppercase tracking-widest text-[#385743] font-sans">
                    {lang === 'en' ? 'System Tech Stack' : 'Teknologi Sistem'}
                  </h5>
                  <div className="flex flex-wrap gap-1.5 mt-2.5">
                    {selectedProject.tech.map((tech, idx) => (
                      <span key={idx} className="text-[10px] bg-white border-2 border-[#1B241E] px-2.5 py-1 text-[#1B241E] font-mono font-bold shadow-[1px_1px_0px_#1B241E]">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {selectedProject.metrics && (
                  <div className="pt-2">
                    <h5 className="text-xs font-extrabold uppercase tracking-widest text-[#385743] font-sans">
                      {t.projectMetrics}
                    </h5>
                    <p className="text-sm font-serif font-black text-[#385743] mt-1 italic">
                      {lang === 'en' ? selectedProject.metrics.en : selectedProject.metrics.id}
                    </p>
                  </div>
                )}

                <div>
                  <h5 className="text-xs font-extrabold uppercase tracking-widest text-[#385743] font-sans">
                    {t.projectOutcome}
                  </h5>
                  <p className="text-xs text-[#3A3A3A] font-sans font-medium mt-1 leading-relaxed">
                    {lang === 'en' ? selectedProject.outcome.en : selectedProject.outcome.id}
                  </p>
                </div>
              </div>
            </div>

            {/* Contributions */}
            <div className="text-left border-t-2 border-[#1B241E]/20 pt-6">
              <h5 className="text-xs font-extrabold uppercase tracking-widest text-[#385743] mb-4 font-sans flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#385743]" />
                {t.projectContributions}
              </h5>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(lang === 'en' ? selectedProject.contribution.en : selectedProject.contribution.id).map((ct, idx) => (
                  <li key={idx} className="bg-[#F5F6F0] border-2 border-[#1B241E] p-4 rounded-none shadow-[3px_3px_0px_#1B241E] text-xs text-[#1B241E] font-sans font-medium flex gap-2">
                    <CheckCircle className="w-4 h-4 text-[#385743] shrink-0 mt-0.5" />
                    <span>{ct}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* EMBEDDED INTERACTIVE SANDBOX DEMO */}
            {projectIcons.has(selectedProject.id) && (
              <div className="border-t-2 border-[#1B241E]/20 pt-6 text-left space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h5 className="text-xs font-extrabold uppercase tracking-widest text-[#385743] font-sans flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#385743]" />
                    {t.interactiveSandbox}
                  </h5>
                  <span className="text-[10px] text-[#1B241E] font-sans font-extrabold uppercase tracking-wider bg-[#F5F6F0] px-3 py-1 border-2 border-[#1B241E] shadow-[2px_2px_0px_#1B241E]">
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
            )}

          </div>

          {/* Modal Actions */}
          <div className="p-5 bg-[#F5F6F0] border-t-2 border-[#1B241E] text-right no-print">
            <button
              onClick={() => projectDialog.current?.close()}
              className="bg-[#1B241E] hover:bg-[#333333] text-white font-sans font-extrabold text-xs uppercase tracking-widest px-6 py-3 border-2 border-[#1B241E] shadow-[3px_3px_0px_#385743] active:translate-y-[1px] active:shadow-[1px_1px_0px_#1B241E] transition-all cursor-pointer"
            >
              {t.closeDetails}
            </button>
          </div>

        </dialog>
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
