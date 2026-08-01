export interface Project {
  id: string;
  title: string;
  role: {
    en: string;
    id: string;
  };
  tech: string[];
  problem: {
    en: string;
    id: string;
  };
  solution: {
    en: string;
    id: string;
  };
  contribution: {
    en: string[];
    id: string[];
  };
  outcome: {
    en: string;
    id: string;
  };
  metrics?: {
    en: string;
    id: string;
  };
}

export interface Experience {
  id: string;
  role: {
    en: string;
    id: string;
  };
  company: string;
  period: string;
  contributions: {
    en: string[];
    id: string[];
  };
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  year: string;
  type: 'hki' | 'network' | 'course';
  idNumber?: string;
  credentialUrl?: string;
}

export interface SkillCategory {
  id: string;
  name: {
    en: string;
    id: string;
  };
  skills: {
    name: string;
    level: 'Advanced' | 'Intermediate' | 'Basic';
    iconName?: string;
  }[];
}
