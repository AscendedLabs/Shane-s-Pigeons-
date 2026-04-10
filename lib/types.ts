export type BirdStatus = 'available' | 'reserved' | 'sold';

export type PedigreeAncestor = {
  id: string;
  name: string;
  ringNumber?: string;
  generation: number;
  achievements?: string[];
  notes?: string;
};

export type Bird = {
  id: string;
  name: string;
  ringNumber: string;
  sex: 'cock' | 'hen' | 'unknown';
  breedType: 'racing' | 'show' | 'stock' | 'other';
  color: string;
  dateOfBirth?: string;
  price?: number;
  currency?: string;
  status: BirdStatus;
  weightGrams?: number;
  description: string;
  mainImageUrl: string;
  galleryImageUrls?: string[];
  pedigreeAncestors?: PedigreeAncestor[];
  performanceNotes?: string[];
  healthNotes?: string[];
  parents?: { sireId?: string; damId?: string };
  featured?: boolean;
  exportEligible?: boolean;
};
