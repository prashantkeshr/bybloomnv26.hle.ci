export interface BabyName {
  id: string;
  name: string;
  gender: string[];
  origin: string[];
  languages: string[];
  region: string[];
  meaning: string[];
  tags: string[];
  religions: string[];
  deityAssociations: string[];
  pronunciation: string;
  transliterations: Record<string, string>;
  variants: string[];
  similarNames: string[];
  verified: boolean;
}

export interface NameFilters {
  gender?: string;
  origin?: string;
  origins?: string[];
  startsWith?: string;
  endsWith?: string;
  minLength?: number;
  maxLength?: number;
  tags?: string[];
  religion?: string;
  language?: string;
  meaning?: string;
}

export interface Nakshatra {
  id: number;
  name: string;
  deity: string;
  symbol: string;
  rashi: string;
  syllables: string[];
  padas: { pada: number; syllable: string }[];
}

export interface DeityCollection {
  name: string;
  description: string;
  tradition: string;
  associatedNames: string[];
}
