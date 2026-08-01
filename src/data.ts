import content from './content.json';
import { Project, Experience, Certification, SkillCategory } from './types';

export const projectsData: Project[] = content.projects as Project[];
export const experiencesData: Experience[] = content.experiences as Experience[];
export const certificationsData: Certification[] = content.certifications as Certification[];
export const skillsData: SkillCategory[] = content.skills as SkillCategory[];
export const translationDict = content.translations as Record<'en' | 'id', Record<string, string>>;
