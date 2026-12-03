import { PROFILE_DATA, SKILL_CATEGORIES, EXPERIENCE_LIST, PROJECTS_LIST, EDUCATION_LIST } from './cv_data_en';
import { PROFILE_DATA_IT, SKILL_CATEGORIES_IT, EXPERIENCE_LIST_IT, PROJECTS_LIST_IT, EDUCATION_LIST_IT } from './cv_data_it';

export const CV_DATA = {
  en: {
    profile: PROFILE_DATA,
    skills: SKILL_CATEGORIES,
    experiences: EXPERIENCE_LIST,
    projects: PROJECTS_LIST,
    education: EDUCATION_LIST,
  },
  it: {
    profile: PROFILE_DATA_IT,
    skills: SKILL_CATEGORIES_IT,
    experiences: EXPERIENCE_LIST_IT,
    projects: PROJECTS_LIST_IT,
    education: EDUCATION_LIST_IT,
  },
} as const;

export type AppLang = keyof typeof CV_DATA;
export const SUPPORTED_LANGS = Object.keys(CV_DATA) as AppLang[];
export const DEFAULT_LANG: AppLang = 'it';