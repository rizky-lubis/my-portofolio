import React, { useRef } from 'react';
import { Download, X, Mail, Phone, MapPin, Globe, Linkedin, Github } from 'lucide-react';

interface PrintableResumeProps {
  lang: 'en' | 'id';
  isOpen: boolean;
  onClose: () => void;
}

export default function PrintableResume({ lang, isOpen, onClose }: PrintableResumeProps) {
  const resumeRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#F2F0EB]/85 backdrop-blur-sm flex justify-center items-start p-4 md:p-10" id="resume-preview-modal">
      {/* CSS overrides specifically for printing */}
      <style>{`
        @media print {
          /* Hide everything in the document */
          body * {
            visibility: hidden;
            background: white !important;
            color: black !important;
          }
          /* Show only the printable resume container */
          #print-resume-target, #print-resume-target * {
            visibility: visible;
          }
          #print-resume-target {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            margin: 0;
            padding: 0;
            box-shadow: none !important;
            border: none !important;
          }
          /* Hide close & print buttons during printing */
          .no-print {
            display: none !important;
          }
        }
      `}</style>

      <div className="bg-white border-3 border-[#1A1A1A] rounded-none w-full max-w-4xl shadow-[8px_8px_0px_#1A1A1A] flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200 text-[#1A1A1A]">
        {/* Modal Controls */}
        <div className="p-5 bg-[#1A1A1A] text-white border-b-2 border-[#1A1A1A] flex justify-between items-center no-print">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-emerald-400"></span>
            <span className="text-xs font-sans font-extrabold uppercase tracking-widest text-[#F2F0EB]">
              {lang === 'en' ? 'Professional CV Generator' : 'Generator CV Profesional'}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 bg-[#5A5A40] hover:bg-[#454530] text-white font-sans font-extrabold text-xs uppercase tracking-widest px-5 py-2.5 border-2 border-white shadow-[2px_2px_0px_white] active:translate-y-[1px] active:shadow-[0px_0px_0px] transition-all cursor-pointer"
            >
              <Download className="w-4 h-4" />
              {lang === 'en' ? 'Print / Export to PDF' : 'Cetak / Simpan ke PDF'}
            </button>
            <button
              onClick={onClose}
              className="p-2 text-[#F2F0EB] hover:text-white hover:bg-white/10 rounded-none border-2 border-transparent hover:border-white transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Paper Area */}
        <div className="overflow-y-auto max-h-[80vh] p-6 bg-[#F2F0EB] border-b-2 border-[#1A1A1A]/20 flex justify-center no-print">
          <div 
            id="print-resume-target"
            ref={resumeRef}
            className="bg-white text-[#1A1A1A] p-8 md:p-12 w-[210mm] min-h-[297mm] shadow-[4px_4px_0px_#1A1A1A] border-3 border-[#1A1A1A] rounded-none text-left"
          >
            {/* Header / Name */}
            <div className="border-b-3 border-[#1A1A1A] pb-5">
              <h1 className="text-3xl md:text-4xl font-serif font-black text-[#1A1A1A] tracking-tight">
                MHD RIZKY
              </h1>
              <p className="text-xs font-sans font-extrabold text-[#5A5A40] uppercase tracking-widest mt-1.5">
                {lang === 'en' ? 'Full Stack Developer & System Analyst' : 'Full Stack Developer & Analis Sistem'}
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-4 text-[10px] text-[#3A3A3A] font-sans font-bold">
                <div className="flex items-center gap-1.5">
                  <Mail className="w-4 h-4 text-[#5A5A40] shrink-0" />
                  <span>mhdrizky0904@gmail.com</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Phone className="w-4 h-4 text-[#5A5A40] shrink-0" />
                  <span>+62 822-xxxx-xxxx</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#5A5A40] shrink-0" />
                  <span>Jakarta, Indonesia</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Globe className="w-4 h-4 text-[#5A5A40] shrink-0" />
                  <span>mhd-rizky.vercel.app</span>
                </div>
              </div>
            </div>

            {/* Two Column Layout for Resume */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-6">
              {/* Left Column (Core Details) */}
              <div className="md:col-span-8 space-y-5">
                {/* Executive Summary */}
                <div>
                  <h3 className="text-xs font-sans font-extrabold uppercase tracking-widest text-[#1A1A1A] border-b-2 border-[#1A1A1A] pb-1 mb-2">
                    {lang === 'en' ? 'Professional Summary' : 'Ringkasan Profesional'}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#3A3A3A] font-sans font-medium">
                    {lang === 'en' 
                      ? 'Active student of the Informatics Study Program at Universitas Nusa Mandiri. Experienced in web application development, machine learning, databases, and computer networks through various academic and collaborative projects. Holder of Computer Program Copyrights (HKI) for "Volunteer Hub" and "Klinik Stunting", certified as a MikroTik Certified Network Associate (MTCNA), and active in community service activities. Equipped with problem-solving skills, system analysis capability, and experience in AI-assisted development, enthusiastic to continue learning and growing through internship programs.'
                      : 'Mahasiswa aktif Program Studi Informatika Universitas Nusa Mandiri. Memiliki pengalaman dalam pengembangan aplikasi web, machine learning, database, dan jaringan komputer melalui berbagai proyek akademik dan kolaboratif. Pemegang Hak Cipta (HKI) Program Komputer "Volunteer Hub" dan Program Komputer "Klinik Stunting", bersertifikasi MikroTik Certified Network Associate (MTCNA), serta aktif dalam kegiatan pengabdian masyarakat. Memiliki kemampuan problem solving, analisis sistem, dan AI-Assisted Development, serta antusias untuk terus belajar dan berkembang melalui program magang.'
                    }
                  </p>
                </div>

                {/* Core Project Experiences */}
                <div>
                  <h3 className="text-xs font-sans font-extrabold uppercase tracking-widest text-[#1A1A1A] border-b-2 border-[#1A1A1A] pb-1 mb-2.5">
                    {lang === 'en' ? 'Academic Projects' : 'Proyek Akademik'}
                  </h3>
                  
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="text-xs font-serif font-black text-[#1A1A1A]">
                          {lang === 'en' ? 'Website Klinik Stunting' : 'Website Klinik Stunting'}
                        </h4>
                        <span className="text-[9px] font-bold text-[#5A5A40] font-mono">{lang === 'en' ? 'Mar 2026 - Present' : 'Maret 2026 - Sekarang'}</span>
                      </div>
                      <p className="text-[9px] text-[#5A5A40] font-sans font-extrabold uppercase tracking-widest mt-0.5">
                        Role: System Analyst & Developer | Python Flask, MySQL, HTML5, TailwindCSS (CDN), JavaScript (Vanilla), Chart.js (CDN)
                      </p>
                      <ul className="list-disc pl-4 text-[10px] text-[#3A3A3A] font-sans font-medium space-y-0.5 leading-relaxed mt-1">
                        {lang === 'en' ? (
                          <>
                            <li>Developed web application to help early detection process of stunting risk in children.</li>
                            <li>Designed system requirements, business process flows, and database structures for patient data management.</li>
                            <li>Implemented expert system concepts to support decision making based on child growth data.</li>
                            <li>Participated in developing features for patient data management, examination, and analysis results.</li>
                            <li>Prepared system documentation to support the application development process.</li>
                            <li>Project obtained Copyright (HKI) registration from the Directorate General of Intellectual Property (DJKI).</li>
                          </>
                        ) : (
                          <>
                            <li>Mengembangkan aplikasi web untuk membantu proses deteksi dini risiko stunting pada anak.</li>
                            <li>Merancang kebutuhan sistem, alur proses bisnis, serta struktur basis data untuk pengelolaan data pasien.</li>
                            <li>Mengimplementasikan konsep sistem pakar sebagai pendukung pengambilan keputusan berdasarkan data tumbuh kembang anak.</li>
                            <li>Berpartisipasi dalam pengembangan fitur pengelolaan data pasien, pemeriksaan, dan hasil analisis.</li>
                            <li>Menyusun dokumentasi sistem untuk mendukung proses pengembangan aplikasi.</li>
                            <li>Proyek memperoleh pencatatan Hak Cipta (HKI) dari Direktorat Jenderal Kekayaan Intelektual (DJKI).</li>
                          </>
                        )}
                      </ul>
                    </div>

                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="text-xs font-serif font-black text-[#1A1A1A]">
                          Churn Sentinel AI
                        </h4>
                        <span className="text-[9px] font-bold text-[#5A5A40] font-mono">{lang === 'en' ? 'Mar 2026 - Present' : 'Maret 2026 - Sekarang'}</span>
                      </div>
                      <p className="text-[9px] text-[#5A5A40] font-sans font-extrabold uppercase tracking-widest mt-0.5">
                        Role: System Analyst & AI Developer | Python, Machine Learning, SVM, Data Analysis
                      </p>
                      <ul className="list-disc pl-4 text-[10px] text-[#3A3A3A] font-sans font-medium space-y-0.5 leading-relaxed mt-1">
                        {lang === 'en' ? (
                          <>
                            <li>Developed customer retention analysis system using Support Vector Machine (SVM) algorithm.</li>
                            <li>Performed data preprocessing, dataset analysis, model training, and evaluation of classification results.</li>
                            <li>Designed machine learning workflows to help identify customers potentially stopping services.</li>
                            <li>Generated data-driven insights to serve as the basis for customer retention strategies.</li>
                            <li>Prepared system requirements documentation and design for AI-based solution implementation.</li>
                          </>
                        ) : (
                          <>
                            <li>Mengembangkan sistem analisis retensi pelanggan menggunakan algoritma Support Vector Machine (SVM).</li>
                            <li>Melakukan data preprocessing, analisis dataset, pelatihan model, dan evaluasi hasil klasifikasi.</li>
                            <li>Merancang alur machine learning untuk membantu mengidentifikasi pelanggan yang berpotensi berhenti menggunakan layanan.</li>
                            <li>Menghasilkan insight berbasis data yang dapat digunakan sebagai dasar strategi retensi pelanggan.</li>
                            <li>Menyusun dokumentasi kebutuhan sistem dan rancangan implementasi solusi berbasis AI.</li>
                          </>
                        )}
                      </ul>
                    </div>

                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="text-xs font-serif font-black text-[#1A1A1A]">
                          {lang === 'en' ? 'Volunteer Hub (HKI Registered Software)' : 'Volunteer Hub (HKI Registered Software)'}
                        </h4>
                        <span className="text-[9px] font-bold text-[#5A5A40] font-mono">{lang === 'en' ? 'Sep 2025 - Jan 2026' : 'September 2025 - Januari 2026'}</span>
                      </div>
                      <p className="text-[9px] text-[#5A5A40] font-sans font-extrabold uppercase tracking-widest mt-0.5">
                        Role: Full Stack Developer (Frontend & Backend) | Laravel, MySQL, MVC, Bootstrap, JavaScript, Git
                      </p>
                      <ul className="list-disc pl-4 text-[10px] text-[#3A3A3A] font-sans font-medium space-y-0.5 leading-relaxed mt-1">
                        {lang === 'en' ? (
                          <>
                            <li>Contributed to the development of the Volunteer Hub application as part of the developer team.</li>
                            <li>Developed user interface (Frontend) to support responsive and easy-to-use user experience.</li>
                            <li>Implemented Backend features, data management, and application logic using Laravel and MySQL with MVC pattern.</li>
                            <li>Participated in database structure design and integration between frontend and backend.</li>
                            <li>Collaborated with team members in feature development, system testing, and project documentation.</li>
                            <li>Project obtained Copyright (HKI) registration from the Directorate General of Intellectual Property (DJKI).</li>
                          </>
                        ) : (
                          <>
                            <li>Berkontribusi dalam pengembangan aplikasi Volunteer Hub sebagai bagian dari tim pengembang.</li>
                            <li>Mengembangkan antarmuka pengguna (Frontend) untuk mendukung pengalaman pengguna yang responsif dan mudah digunakan.</li>
                            <li>Mengimplementasikan fitur Backend, pengelolaan data, serta logika aplikasi menggunakan Laravel dan MySQL dengan pola arsitektur MVC (Model-View-Controller).</li>
                            <li>Berpartisipasi dalam perancangan struktur database dan integrasi antara frontend dan backend.</li>
                            <li>Berkolaborasi dengan anggota tim dalam pengembangan fitur, pengujian sistem, dan dokumentasi proyek.</li>
                            <li>Proyek memperoleh pencatatan Hak Cipta (HKI) dari Direktorat Jenderal Kekayaan Intelektual (DJKI).</li>
                          </>
                        )}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Other Professional Experiences */}
                <div>
                  <h3 className="text-xs font-sans font-extrabold uppercase tracking-widest text-[#1A1A1A] border-b-2 border-[#1A1A1A] pb-1 mb-2.5">
                    {lang === 'en' ? 'Experience' : 'Pengalaman'}
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="text-xs font-serif font-black text-[#1A1A1A]">
                          {lang === 'en' ? 'Project Team Member - Volunteer Hub' : 'Anggota Tim Proyek - Volunteer Hub'}
                        </h4>
                        <span className="text-[9px] font-bold text-[#5A5A40] font-mono">{lang === 'en' ? 'Sep 2025 - Jan 2026' : 'September 2025 - Januari 2026'}</span>
                      </div>
                      <p className="text-[10px] text-[#3A3A3A] font-sans font-medium mt-1">
                        {lang === 'en' ? (
                          <ul className="list-disc pl-4 space-y-0.5 text-[10px]">
                            <li>Contributed to the development of the Volunteer Hub application together with the student team.</li>
                            <li>Involved in the requirement analysis process, system design, and application feature development.</li>
                            <li>Collaborated with team members in preparing project documentation.</li>
                            <li>Project obtained Copyright (HKI) registration from the Directorate General of Intellectual Property (DJKI).</li>
                          </ul>
                        ) : (
                          <ul className="list-disc pl-4 space-y-0.5 text-[10px]">
                            <li>Berkontribusi dalam pengembangan aplikasi Volunteer Hub bersama tim mahasiswa.</li>
                            <li>Terlibat dalam proses analisis kebutuhan, perancangan sistem, dan pengembangan fitur aplikasi.</li>
                            <li>Berkolaborasi dengan anggota tim dalam penyusunan dokumentasi proyek.</li>
                            <li>Proyek memperoleh pencatatan Hak Cipta (HKI) dari Direktorat Jenderal Kekayaan Intelektual (DJKI).</li>
                          </ul>
                        )}
                      </p>
                    </div>

                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="text-xs font-serif font-black text-[#1A1A1A]">
                          {lang === 'en' ? 'Tutor Team - Community Service' : 'Tim Tutor - Pengabdian Masyarakat'}
                        </h4>
                        <span className="text-[9px] font-bold text-[#5A5A40] font-mono">{lang === 'en' ? 'Oct 2023' : 'Oktober 2023'}</span>
                      </div>
                      <p className="text-[10px] text-[#5A5A40] font-sans font-bold mt-0.5">
                        Universitas Nusa Mandiri
                      </p>
                      <p className="text-[10px] text-[#3A3A3A] font-sans font-medium mt-1">
                        {lang === 'en' ? (
                          <ul className="list-disc pl-4 space-y-0.5 text-[10px]">
                            <li>Became a tutor in the Community Service activities of Universitas Nusa Mandiri.</li>
                            <li>Provided training on utilizing Microsoft Word Mail Merge to members of HIMPAUDI Cempaka Putih.</li>
                            <li>Assisted participants in understanding the use of technology to improve administrative efficiency.</li>
                          </ul>
                        ) : (
                          <ul className="list-disc pl-4 space-y-0.5 text-[10px]">
                            <li>Menjadi tutor dalam kegiatan Pengabdian Masyarakat Universitas Nusa Mandiri.</li>
                            <li>Memberikan pelatihan pemanfaatan Mail Merge Microsoft Word kepada anggota HIMPAUDI Cempaka Putih.</li>
                            <li>Membantu peserta memahami penggunaan teknologi untuk meningkatkan efisiensi administrasi.</li>
                          </ul>
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column (Sidebar details) */}
              <div className="md:col-span-4 space-y-5 border-l-2 border-[#1A1A1A]/20 pl-0 md:pl-5">
                {/* Education */}
                <div>
                  <h3 className="text-xs font-sans font-extrabold uppercase tracking-widest text-[#1A1A1A] border-b-2 border-[#1A1A1A] pb-1 mb-2">
                    {lang === 'en' ? 'Education' : 'Pendidikan'}
                  </h3>
                  <p className="text-xs font-serif font-black text-[#1A1A1A]">
                    Universitas Nusa Mandiri
                  </p>
                  <p className="text-[10px] text-[#3A3A3A] font-sans font-bold">
                    {lang === 'en' ? 'Bachelor of Informatics (S.Kom)' : 'S1 Informatika'}
                  </p>
                  <p className="text-[9px] text-[#5A5A40] font-sans font-extrabold uppercase tracking-widest mt-0.5">{lang === 'en' ? '2023 - Present' : '2023 - Sekarang'}</p>
                </div>

                {/* Core Credentials & Patents */}
                <div>
                  <h3 className="text-xs font-sans font-extrabold uppercase tracking-widest text-[#1A1A1A] border-b-2 border-[#1A1A1A] pb-1 mb-2">
                    {lang === 'en' ? 'Patents & Credentials' : 'Paten & Sertifikasi'}
                  </h3>
                  <ul className="space-y-2 text-[10px] text-[#3A3A3A] font-sans font-semibold leading-tight">
                    <li>
                      <p className="font-bold text-[#1A1A1A]">HKI "Klinik Stunting"</p>
                      <p className="text-[9px] text-[#5A5A40]">No: EC002025112093 (DJKI)</p>
                    </li>
                    <li>
                      <p className="font-bold text-[#1A1A1A]">HKI "Volunteer Hub"</p>
                      <p className="text-[9px] text-[#5A5A40]">No: EC002024561239 (DJKI)</p>
                    </li>
                    <li>
                      <p className="font-bold text-[#1A1A1A]">MikroTik Certified Network Associate</p>
                      <p className="text-[9px] text-[#5A5A40]">MTCNA ID: 2404NA4113</p>
                    </li>
                  </ul>
                </div>

                {/* Categorized Skills */}
                <div>
                  <h3 className="text-xs font-sans font-extrabold uppercase tracking-widest text-[#1A1A1A] border-b-2 border-[#1A1A1A] pb-1 mb-2">
                    {lang === 'en' ? 'Skills Inventory' : 'Kategori Keahlian'}
                  </h3>
                  
                  <div className="space-y-2 text-[10px]">
                    <div>
                      <p className="font-bold text-[#5A5A40] uppercase tracking-widest text-[9px]">{lang === 'en' ? 'Web Development' : 'Pengembangan Web'}</p>
                      <p className="text-[#1A1A1A] font-semibold">Laravel, Flask, HTML, CSS, MVC, OOP</p>
                    </div>
                    <div>
                      <p className="font-bold text-[#5A5A40] uppercase tracking-widest text-[9px]">{lang === 'en' ? 'Languages' : 'Bahasa Pemrograman'}</p>
                      <p className="text-[#1A1A1A] font-semibold">PHP, Python, Java, JavaScript (Dasar)</p>
                    </div>
                    <div>
                      <p className="font-bold text-[#5A5A40] uppercase tracking-widest text-[9px]">{lang === 'en' ? 'Database & Analysis' : 'Database & Analisis'}</p>
                      <p className="text-[#1A1A1A] font-semibold">MySQL, ERD, UML, SRS, PRD, System Analysis</p>
                    </div>
                    <div>
                      <p className="font-bold text-[#5A5A40] uppercase tracking-widest text-[9px]">{lang === 'en' ? 'Networking & Tools' : 'Jaringan & Tools'}</p>
                      <p className="text-[#1A1A1A] font-semibold">MikroTik (MTCNA), Cisco Packet Tracer, Git, VS Code, Postman</p>
                    </div>
                    <div>
                      <p className="font-bold text-[#5A5A40] uppercase tracking-widest text-[9px]">AI & Machine Learning</p>
                      <p className="text-[#1A1A1A] font-semibold">AI-Assisted Dev, Machine Learning (SVM), Data Preprocessing & Evaluation</p>
                    </div>
                  </div>
                </div>

                {/* CV Disclaimer / Verification */}
                <div className="bg-[#F2F0EB] p-3 rounded-none border-2 border-[#1A1A1A] text-[8px] text-[#3A3A3A] leading-normal">
                  <p className="font-sans font-extrabold uppercase text-[#1A1A1A] mb-0.5">
                    {lang === 'en' ? 'Information Authenticity' : 'Keaslian Informasi'}
                  </p>
                  <p className="font-medium">
                    {lang === 'en'
                      ? 'I hereby certify that all educational, project protection HKI, and networking licensing scores listed in this resume are valid.'
                      : 'Saya menyatakan bahwa seluruh riwayat proyek, lisensi, dan paten program HKI dalam resume ini adalah sah.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer (Screen-only indicator) */}
        <div className="p-5 bg-[#1A1A1A] text-white border-t-2 border-[#1A1A1A] text-center text-xs font-sans font-extrabold uppercase tracking-widest no-print">
          {lang === 'en' 
            ? 'Adjust printer settings to save as a vertical PDF layout (A4 format).' 
            : 'Sesuaikan setelan pencetak (print) untuk menyimpan sebagai format PDF vertikal (A4).'}
        </div>
      </div>
    </div>
  );
}
