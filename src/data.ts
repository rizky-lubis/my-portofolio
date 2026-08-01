import { Project, Experience, Certification, SkillCategory } from './types';

export const projectsData: Project[] = [
  {
    id: 'stunting-clinic',
    title: 'Website Klinik Stunting',
    role: {
      en: 'System Analyst & Developer',
      id: 'Analis Sistem & Developer'
    },
    tech: ['Python', 'Flask', 'MySQL', 'TailwindCSS', 'JavaScript', 'Chart.js', 'HTML5'],
    problem: {
      en: 'High stunting rates require an early detection system to easily monitor child growth and assist health workers in analyzing physical data quickly.',
      id: 'Tingginya angka stunting memerlukan sistem deteksi dini untuk memantau tumbuh kembang anak dengan mudah dan membantu kader posyandu menganalisis data fisik dengan cepat.'
    },
    solution: {
      en: 'Built an interactive stunting analysis system featuring standard WHO Z-score calculations, dynamic interactive growth charts, and a patient management dashboard.',
      id: 'Membangun sistem analisis stunting interaktif dengan perhitungan standar Z-score WHO, grafik tumbuh kembang anak dinamis, dan dashboard manajemen data pasien.'
    },
    contribution: {
      en: [
        'Analyzed system requirements and designed user business flows (UML, Use Case, Activity Diagrams).',
        'Designed database schemas (ERD) with relational integrity constraints for patient history.',
        'Developed full stack modules using Flask, integrating WHO child health reference matrices.',
        'Created interactive, responsive analytics dashboards using JavaScript and visual indicators.',
        'Successfully registered the software for a formal Intellectual Property Patent (HKI).'
      ],
      id: [
        'Menganalisis kebutuhan sistem dan merancang alur bisnis pengguna (UML, Use Case, Activity Diagram).',
        'Merancang skema database (ERD) dengan batasan integritas relasional untuk riwayat pasien.',
        'Mengembangkan modul full-stack menggunakan Flask, mengintegrasikan matriks rujukan kesehatan anak WHO.',
        'Membuat dashboard analitik interaktif dan responsif menggunakan JavaScript dan indikator visual.',
        'Berhasil mendaftarkan perangkat lunak ini untuk memperoleh Hak Kekayaan Intelektual (HKI) resmi.'
      ]
    },
    outcome: {
      en: 'Successfully reduced analysis times for health coordinators, enabled quick diagnostic screening, and legally certified under Dirjen HKI.',
      id: 'Berhasil memangkas waktu analisis untuk koordinator kesehatan, memfasilitasi penapisan diagnostik cepat, dan bersertifikat hukum di bawah Dirjen HKI.'
    },
    metrics: {
      en: '100% compliant with WHO child health standards, processed hundreds of mock patient profiles, certified legally under HKI.',
      id: '100% patuh terhadap standar kesehatan anak WHO, memproses ratusan profil pasien simulasi, dan terdaftar HKI.'
    }
  },
  {
    id: 'churn-sentinel',
    title: 'Churn Sentinel AI',
    role: {
      en: 'System Analyst & AI Developer',
      id: 'Analis Sistem & AI Developer'
    },
    tech: ['Python', 'Machine Learning', 'SVM', 'Data Preprocessing', 'Pandas/NumPy', 'Scikit-Learn'],
    problem: {
      en: 'Businesses face customer retention issues, requiring early, accurate indicators of user churn based on subscription usage patterns and complaints.',
      id: 'Bisnis menghadapi tantangan retensi pelanggan, membutuhkan indikator dini yang akurat tentang risiko churn pengguna berdasarkan pola penggunaan dan keluhan.'
    },
    solution: {
      en: 'Designed and trained a Support Vector Machine (SVM) classifier to accurately predict customer churn probabilities and recommend targeted retention actions.',
      id: 'Merancang dan melatih model klasifikasi Support Vector Machine (SVM) untuk memprediksi probabilitas churn pelanggan secara akurat dan merekomendasikan aksi retensi.'
    },
    contribution: {
      en: [
        'Analyzed customer feature correlations and preprocessed messy, unbalanced datasets.',
        'Selected and tuned Support Vector Machine (SVM) kernels for high precision and recall balance.',
        'Built system requirements documentation detailing classification thresholds.',
        'Translated machine learning classification scores into dynamic automated marketing action points.'
      ],
      id: [
        'Menganalisis korelasi fitur pelanggan serta melakukan data preprocessing pada dataset yang tidak seimbang.',
        'Memilih dan menyetel kernel Support Vector Machine (SVM) untuk keseimbangan presisi dan recall yang tinggi.',
        'Menyusun dokumentasi kebutuhan sistem yang merinci ambang batas klasifikasi model.',
        'Menerjemahkan skor klasifikasi machine learning ke dalam poin rekomendasi pemasaran otomatis yang dinamis.'
      ]
    },
    outcome: {
      en: 'Delivered an analytical system showing clear feature weights and high predictive accuracy to drive executive retention decisions.',
      id: 'Menghasilkan sistem analitik dengan bobot fitur yang jelas dan akurasi prediksi tinggi untuk memandu keputusan retensi eksekutif.'
    },
    metrics: {
      en: 'Achieved high F1-Score classification balance, identifying major churn drivers like customer service interaction frequency.',
      id: 'Mencapai keseimbangan klasifikasi F1-Score yang tinggi, mengidentifikasi pemicu utama churn seperti frekuensi interaksi layanan pelanggan.'
    }
  },
  {
    id: 'volunteer-hub',
    title: 'Volunteer Hub Platform',
    role: {
      en: 'Full Stack Developer',
      id: 'Full Stack Developer'
    },
    tech: ['Laravel', 'MySQL', 'MVC Architecture', 'Bootstrap', 'JavaScript', 'Git'],
    problem: {
      en: 'Social organizations struggled with fragmented recruitment networks, making it difficult to match passionate volunteers with community events.',
      id: 'Organisasi sosial kesulitan dengan jaringan perekrutan yang terfragmentasi, menyulitkan pencocokan relawan yang berdedikasi dengan acara komunitas.'
    },
    solution: {
      en: 'Developed a robust MVC collaborative web application with real-time campaign listings, volunteer application pipelines, and administrative controls.',
      id: 'Mengembangkan aplikasi web kolaboratif MVC dengan daftar kampanye langsung, pipa pendaftaran relawan, dan kontrol administratif.'
    },
    contribution: {
      en: [
        'Co-authored both frontend views and backend Eloquent relation logic under MVC principles.',
        'Implemented database designs for campaigns, organizations, volunteers, and application status.',
        'Created system documentation and user guidelines to ease the volunteer onboarding process.',
        'Collaborated on HKI application documents, securing formal program patent registration.'
      ],
      id: [
        'Berkontribusi dalam penulisan tampilan frontend dan logika relasi backend Eloquent dalam arsitektur MVC.',
        'Mengimplementasikan desain database untuk kampanye, organisasi, relawan, dan status pendaftaran.',
        'Membuat dokumentasi sistem dan panduan pengguna untuk memudahkan proses onboarding relawan.',
        'Berkolaborasi dalam penyusunan dokumen pengajuan HKI, mengamankan sertifikat paten program resmi.'
      ]
    },
    outcome: {
      en: 'A fully functional volunteer directory, deployed successfully, and formally registered with a Computer Program HKI certification.',
      id: 'Direktori relawan yang berfungsi penuh, sukses diuji coba, dan terdaftar secara resmi dengan sertifikasi HKI Program Komputer.'
    },
    metrics: {
      en: 'Obtained official HKI certificate, successfully handled secure authentication and role-based access control.',
      id: 'Memperoleh sertifikat HKI resmi, sukses mengelola otentikasi aman dan kontrol akses berbasis peran.'
    }
  }
];

export const experiencesData: Experience[] = [
  {
    id: 'exp-volunteer',
    role: {
      en: 'Project Team Member - Volunteer Hub',
      id: 'Anggota Tim Proyek - Volunteer Hub'
    },
    company: 'Volunteer Hub Project',
    period: 'September 2025 - Januari 2026',
    contributions: {
      en: [
        'Contributed to the development of the Volunteer Hub application together with the student team.',
        'Involved in the requirement analysis process, system design, and application feature development.',
        'Collaborated with team members in preparing project documentation.',
        'The project obtained Copyright (HKI) registration from the Directorate General of Intellectual Property (DJKI).'
      ],
      id: [
        'Berkontribusi dalam pengembangan aplikasi Volunteer Hub bersama tim mahasiswa.',
        'Terlibat dalam proses analisis kebutuhan, perancangan sistem, dan pengembangan fitur aplikasi.',
        'Berkolaborasi dengan anggota tim dalam penyusunan dokumentasi proyek.',
        'Proyek memperoleh pencatatan Hak Cipta (HKI) dari Direktorat Jenderal Kekayaan Intelektual (DJKI).'
      ]
    }
  },
  {
    id: 'exp-tutor',
    role: {
      en: 'Tutor Team - Universitas Nusa Mandiri Community Service',
      id: 'Tim Tutor - Pengabdian Masyarakat Universitas Nusa Mandiri'
    },
    company: 'Universitas Nusa Mandiri',
    period: 'Oktober 2023',
    contributions: {
      en: [
        'Became a tutor in the Community Service activities of Universitas Nusa Mandiri.',
        'Provided training on utilizing Microsoft Word Mail Merge to members of HIMPAUDI Cempaka Putih.',
        'Assisted participants in understanding the use of technology to improve administrative efficiency.'
      ],
      id: [
        'Menjadi tutor dalam kegiatan Pengabdian Masyarakat Universitas Nusa Mandiri.',
        'Memberikan pelatihan pemanfaatan Mail Merge Microsoft Word kepada anggota HIMPAUDI Cempaka Putih.',
        'Membantu peserta memahami penggunaan teknologi untuk meningkatkan efisiensi administrasi.'
      ]
    }
  }
];

export const certificationsData: Certification[] = [
  {
    id: 'cert-mtcna',
    title: 'MikroTik Certified Network Associate (MTCNA)',
    issuer: 'MikroTik Latvia',
    year: '2024',
    type: 'network',
    idNumber: '2404NA4113',
    credentialUrl: 'https://mikrotik.com/training/certificates'
  },
  {
    id: 'cert-hki-stunting',
    title: 'Hak Cipta Program Komputer "Klinik Stunting"',
    issuer: 'Direktorat Jenderal Kekayaan Intelektual (DJKI)',
    year: '2025',
    type: 'hki',
    idNumber: 'EC002025112093',
  },
  {
    id: 'cert-hki-volunteer',
    title: 'Hak Cipta Program Komputer "Volunteer Hub"',
    issuer: 'Direktorat Jenderal Kekayaan Intelektual (DJKI)',
    year: '2024',
    type: 'hki',
    idNumber: 'EC002024561239',
  }
];

export const skillsData: SkillCategory[] = [
  {
    id: 'frontend',
    name: { en: 'Frontend Dev', id: 'Pengembangan Frontend' },
    skills: [
      { name: 'HTML5 / CSS3', level: 'Intermediate' },
      { name: 'JavaScript (ES6+)', level: 'Basic' },
      { name: 'TailwindCSS', level: 'Intermediate' },
      { name: 'Bootstrap', level: 'Intermediate' },
      { name: 'TypeScript', level: 'Basic' },
      { name: 'React.js', level: 'Basic' }
    ]
  },
  {
    id: 'backend',
    name: { en: 'Backend Dev & DB', id: 'Pengembangan Backend & DB' },
    skills: [
      { name: 'PHP', level: 'Intermediate' },
      { name: 'Laravel Framework', level: 'Intermediate' },
      { name: 'Python / Flask', level: 'Intermediate' },
      { name: 'MySQL', level: 'Intermediate' },
      { name: 'Object-Oriented (OOP)', level: 'Basic' },
      { name: 'MVC Architecture', level: 'Intermediate' }
    ]
  },
  {
    id: 'ai-data',
    name: { en: 'AI, ML & Data Science', id: 'AI, ML & Ilmu Data' },
    skills: [
      { name: 'Python (Pandas, NumPy)', level: 'Basic' },
      { name: 'Support Vector Machine (SVM)', level: 'Basic' },
      { name: 'Scikit-Learn', level: 'Basic' },
      { name: 'Data Preprocessing', level: 'Intermediate' },
      { name: 'AI-Assisted Development', level: 'Intermediate' },
      { name: 'Data Visualization', level: 'Basic' }
    ]
  },
  {
    id: 'analysis',
    name: { en: 'System Analysis & Docs', id: 'Analisis Sistem & Dok' },
    skills: [
      { name: 'Requirement Analysis', level: 'Intermediate' },
      { name: 'UML Modelling', level: 'Intermediate' },
      { name: 'ERD (Database Design)', level: 'Intermediate' },
      { name: 'SRS & PRD Writing', level: 'Intermediate' },
      { name: 'System Flows & SDLC', level: 'Basic' },
      { name: 'Figma Prototyping', level: 'Basic' }
    ]
  },
  {
    id: 'networking',
    name: { en: 'Computer Networking', id: 'Jaringan Komputer' },
    skills: [
      { name: 'Cisco Packet Tracer', level: 'Intermediate' },
      { name: 'Routing & Switching', level: 'Basic' },
      { name: 'VLAN & DHCP Setup', level: 'Basic' },
      { name: 'Access Control Lists (ACL)', level: 'Basic' },
      { name: 'MikroTik Configuration', level: 'Intermediate' }
    ]
  },
  {
    id: 'tools',
    name: { en: 'Tools & Workspace', id: 'Alat & Ruang Kerja' },
    skills: [
      { name: 'Git & GitHub', level: 'Intermediate' },
      { name: 'VS Code', level: 'Intermediate' },
      { name: 'Postman API Testing', level: 'Basic' },
      { name: 'Laragon / XAMPP', level: 'Intermediate' },
      { name: 'Chart.js', level: 'Basic' }
    ]
  }
];

export const translationDict = {
  en: {
    heroTagline: 'Membangun solusi web yang clean, responsif, dan berbasis kebutuhan nyata.',
    heroSub: 'Informatics student combining full-stack web development, system analysis, and basic machine learning workflows to build functional, requirement-focused applications.',
    ctaSeeProjects: 'View Projects',
    ctaContactMe: 'Contact Me',
    ctaDownloadCv: 'Get CV (Print/PDF)',
    navHome: 'Home',
    navAbout: 'About',
    navSkills: 'Skills',
    navProjects: 'Projects',
    navExperience: 'Experience',
    navCertifications: 'Credentials',
    navContact: 'Contact',
    aboutTitle: 'About Me',
    aboutParagraph1: 'I am an active student of the Informatics Study Program at Universitas Nusa Mandiri. I have experience in developing web applications, machine learning, databases, and computer networks through various academic and collaborative projects.',
    aboutParagraph2: 'I hold Computer Program Copyrights (HKI) for "Volunteer Hub" and "Klinik Stunting", and am certified as a MikroTik Certified Network Associate (MTCNA). I am also active in community service activities.',
    aboutParagraph3: 'Equipped with problem-solving skills, system analysis capability, and experience in AI-assisted development, I am enthusiastic about continuing to learn and grow through internship opportunities.',
    skillsTitle: 'Technical Capabilities',
    skillsSub: 'Structured and categorized expertise, refined through academic focus, project builds, and official certifications.',
    projectsTitle: 'Featured Project Portfolios',
    projectsSub: 'Explore real-world applications featuring detailed problem-solving workflows, architecture maps, and interactive simulation sandboxes.',
    projectProblem: 'The Problem',
    projectSolution: 'The Solution',
    projectContributions: 'Core Contributions',
    projectOutcome: 'Result & Outcome',
    projectMetrics: 'Project Highlights',
    interactiveSandbox: 'Interactive Sandbox Demo',
    sandboxStuntingDesc: 'Calculate Z-score & stunting risk based on WHO parameters.',
    sandboxChurnDesc: 'Adjust parameters to simulate SVM customer retention churn classification.',
    sandboxVolunteerDesc: 'Explore the relational database models and schema mapped in the project.',
    expTitle: 'Work & Project History',
    expSub: 'A chronological view of my academic contributions, software projects, and community instruction.',
    certTitle: 'Certifications & Intellectual Properties',
    certSub: 'Official documents, licenses, and government-registered computer program protection patents (HKI).',
    certTypeHki: 'Copyright/Intellectual Property (HKI)',
    certTypeNetwork: 'Networking License',
    certId: 'Credential ID',
    contactTitle: 'Connect With Me',
    contactSub: 'Interested in collaborating or discussing technical roles? Reach out via email, social links, or check my printable CV.',
    contactText: 'Feel free to contact me directly. I am open to freelance projects, internship opportunities, or full-stack and analysis roles.',
    contactFormName: 'Your Name',
    contactFormEmail: 'Your Email',
    contactFormMessage: 'Message',
    contactFormSubmit: 'Send Message',
    contactSuccess: 'Thank you! Your message has been simulated successfully. I will get back to you soon!',
    footerBuiltWith: 'Built with pride & passion by Mhd Rizky',
    viewDetails: 'View Case Study',
    closeDetails: 'Close Details'
  },
  id: {
    heroTagline: 'Membangun solusi web yang clean, responsif, dan berbasis kebutuhan nyata.',
    heroSub: 'Mahasiswa Informatika yang menggabungkan pengembangan web full-stack, analisis sistem, dan alur kerja machine learning dasar untuk membangun aplikasi fungsional yang sesuai kebutuhan.',
    ctaSeeProjects: 'Lihat Project',
    ctaContactMe: 'Hubungi Saya',
    ctaDownloadCv: 'Unduh CV (Print/PDF)',
    navHome: 'Beranda',
    navAbout: 'Tentang',
    navSkills: 'Skill',
    navProjects: 'Proyek',
    navExperience: 'Pengalaman',
    navCertifications: 'Sertifikasi',
    navContact: 'Kontak',
    aboutTitle: 'Tentang Saya',
    aboutParagraph1: 'Saya adalah mahasiswa aktif Program Studi Informatika Universitas Nusa Mandiri. Memiliki pengalaman dalam pengembangan aplikasi web, machine learning, database, dan jaringan komputer melalui berbagai proyek akademik dan kolaboratif.',
    aboutParagraph2: 'Saya merupakan pemegang Hak Cipta (HKI) Program Komputer "Volunteer Hub" dan Program Komputer "Klinik Stunting", serta bersertifikasi MikroTik Certified Network Associate (MTCNA). Saya juga aktif dalam kegiatan pengabdian masyarakat.',
    aboutParagraph3: 'Memiliki kemampuan problem solving, analisis sistem, dan AI-Assisted Development, serta antusias untuk terus belajar dan berkembang melalui program magang.',
    skillsTitle: 'Kemampuan Teknis',
    skillsSub: 'Keahlian yang terstruktur dan dikategorikan, diasah melalui fokus akademik, pembuatan proyek, dan sertifikasi resmi.',
    projectsTitle: 'Portofolio Proyek Unggulan',
    projectsSub: 'Jelajahi aplikasi dunia nyata yang menampilkan alur pemecahan masalah mendalam, peta arsitektur, dan demo interaktif.',
    projectProblem: 'Masalah',
    projectSolution: 'Solusi',
    projectContributions: 'Kontribusi Utama',
    projectOutcome: 'Hasil & Dampak',
    projectMetrics: 'Sorotan Proyek',
    interactiveSandbox: 'Demo Sandbox Interaktif',
    sandboxStuntingDesc: 'Hitung Z-score & risiko stunting anak berdasarkan parameter rujukan WHO.',
    sandboxChurnDesc: 'Sesuaikan parameter untuk mensimulasikan klasifikasi churn retensi pelanggan model SVM.',
    sandboxVolunteerDesc: 'Jelajahi model database relasional dan skema yang dipetakan dalam proyek.',
    expTitle: 'Riwayat Pengalaman & Proyek',
    expSub: 'Tampilan kronologis kontribusi akademik saya, proyek perangkat lunak, dan bimbingan komunitas.',
    certTitle: 'Sertifikasi & Hak Kekayaan Intelektual',
    certSub: 'Dokumen resmi, lisensi, dan sertifikat perlindungan ciptaan program komputer (HKI) yang terdaftar di pemerintah.',
    certTypeHki: 'Hak Cipta / Kekayaan Intelektual (HKI)',
    certTypeNetwork: 'Lisensi Jaringan Komputer',
    certId: 'No. Kredensial / Pencatatan',
    contactTitle: 'Hubungi Saya',
    contactSub: 'Tertarik untuk berkolaborasi atau mendiskusikan peran teknis? Hubungi saya melalui email, sosial media, atau lihat CV siap cetak.',
    contactText: 'Jangan ragu untuk menghubungi saya secara langsung. Saya terbuka untuk proyek freelance, peluang magang, atau peran full-stack dan analis sistem.',
    contactFormName: 'Nama Anda',
    contactFormEmail: 'Email Anda',
    contactFormMessage: 'Pesan',
    contactFormSubmit: 'Kirim Pesan',
    contactSuccess: 'Terima kasih! Pesan Anda telah disimulasikan berhasil. Saya akan segera menghubungi Anda!',
    footerBuiltWith: 'Dibuat dengan bangga & dedikasi oleh Mhd Rizky',
    viewDetails: 'Lihat Studi Kasus',
    closeDetails: 'Tutup Detail'
  }
};
