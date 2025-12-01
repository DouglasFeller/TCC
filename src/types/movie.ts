
export interface MovieEntry {
  id: string;
  countryId: string;
  countryName: string;
  movieTitle: string;
  rating: number;
  notes: string;
  color: string;
  dateAdded?: string;
  countryCode?: string; // Código ISO do país para exibir a bandeira
}

export interface MusicEntry {
  id: string;
  countryId: string;
  countryName: string;
  musicTitle: string;
  artist: string;
  rating: number;
  notes: string;
  color: string;
  dateAdded?: string;
  countryCode?: string;
}

export interface BookEntry {
  id: string;
  countryId: string;
  countryName: string;
  bookTitle: string;
  author: string;
  rating: number;
  notes: string;
  color: string;
  dateAdded?: string;
  countryCode?: string;
}
