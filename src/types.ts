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

export type ProjectPresentation =
  | 'spotlight'
  | 'wide'
  | 'mobile'
  | 'terminal'
  | 'api'
  | 'standard';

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
  formatLabel: LocalizedText;
  summary: LocalizedText;
  context: LocalizedText;
  whatWasBuilt: LocalizedText;
  highlights: LocalizedList;
  note?: LocalizedText;
  stack: LocalizedList | string[];
  links: ProjectLinks;
  preview: PreviewVariant;
  presentation: ProjectPresentation;
  image?: string;
  imageLabel?: LocalizedText;
  secondaryImage?: string;
  secondaryImageLabel?: LocalizedText;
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
  summary: LocalizedText;
  accent: 'pink' | 'blue';
  items: LocalizedList;
}
