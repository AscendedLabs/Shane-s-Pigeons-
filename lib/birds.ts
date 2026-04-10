import { birds } from './data/birds';
import { Bird } from './types';

export function getAllBirds(): Bird[] {
  return birds;
}

export function getBirdById(id: string): Bird | undefined {
  return birds.find((b) => b.id === id);
}

export function getFeaturedBirds(): Bird[] {
  return birds.filter((b) => b.featured);
}

export function getAvailableBirds(): Bird[] {
  return birds.filter((b) => b.status === 'available');
}
