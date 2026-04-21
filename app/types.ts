export interface Client_IGDBGame {
  id: number;
  name: string;
  cover?: {
    id: number;
    url: string;
  };
}

export interface Raw_IGDBGameDetails extends Client_IGDBGame {
  genres?: { id: number; name: string }[];
  platforms?: { id: number; name: string }[];
  franchises?: { id: number; name: string }[];
  involved_companies: {
    id: number;
    company: { id: number; name: string };
    developer: boolean;
    publisher: boolean;
  }[];
  first_release_date?: number;
  summary?: string;
}

export interface Client_IGDBGameDetails {
  id: number;
  name: string;
  summary?: string;
  coverUrl?: string;
  first_release_date?: string;
  franchises?: string[];
  genres?: string[];
  platforms?: string[];
  developers?: string[];
  publishers?: string[];
}
