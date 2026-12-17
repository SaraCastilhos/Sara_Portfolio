export type Language = 'pt' | 'en';

export type ProjectCategory = 'web' | 'backend' | 'design';

export type CategoryRoute = 'all' | ProjectCategory | 'exercises';

export type PreviewVariant =
  | 'inova'
  | 'fhdod'
  | 'movies'
  | 'mvc'
  | 'eventhub'
  | 'rpg'
  | 'api-social'
  | 'api-store'
  | 'morary'
  | 'roammates'
  | 'infocast'
  | 'vidracaria';

export interface LocalizedText {
  pt: string;
  en: string;
}

export interface LocalizedList {
  pt: string[];
  en: string[];
}

export interface ProjectLinks {
  live?: string;
  github?: string;
  figma?: string;
}

export interface Project {
  id: string;
  title: LocalizedText;
  category: ProjectCategory;
  featured?: boolean;
  badge?: LocalizedText;
  summary: LocalizedText;
  context: LocalizedText;
  whatWasBuilt: LocalizedText;
  highlights: LocalizedList;
  note?: LocalizedText;
  stack: string[];
  links: ProjectLinks;
  preview: PreviewVariant;
  image?: string;
  imageFit?: 'cover' | 'contain';
}

export interface StudyExercise {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  tags: string[];
  github: string;
  live?: string;
  image?: string;
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  accent: 'pink' | 'blue';
  items: string[];
}
