import Fuse from 'fuse.js';
import type { BabyName, NameFilters } from '../types';

let fuseInstance: Fuse<BabyName> | null = null;
let allNames: BabyName[] = [];

export async function loadNames(): Promise<BabyName[]> {
  if (allNames.length > 0) return allNames;
  const [indian, global] = await Promise.all([
    import('../data/names/indian.json').then(m => m.default),
    import('../data/names/global.json').then(m => m.default),
  ]);
  allNames = [...indian, ...global] as BabyName[];
  fuseInstance = new Fuse(allNames, {
    keys: [
      { name: 'name', weight: 0.3 },
      { name: 'meaning', weight: 0.25 },
      { name: 'origin', weight: 0.15 },
      { name: 'tags', weight: 0.1 },
      { name: 'languages', weight: 0.1 },
      { name: 'deityAssociations', weight: 0.1 },
    ],
    threshold: 0.35,
    includeScore: true,
    ignoreLocation: true,
    minMatchCharLength: 2,
  });
  return allNames;
}

export function searchNames(query: string): BabyName[] {
  if (!fuseInstance || !query.trim()) return allNames;
  return fuseInstance.search(query).map(r => r.item);
}

export function filterNames(names: BabyName[], filters: NameFilters): BabyName[] {
  return names.filter(n => {
    if (filters.gender && filters.gender !== 'all' && !n.gender.includes(filters.gender)) return false;
    if (filters.origins && filters.origins.length > 0 && !n.origin.some(o => filters.origins!.some(fo => o.toLowerCase().includes(fo.toLowerCase())))) return false;
    if (filters.origin && !filters.origins && !n.origin.some(o => o.toLowerCase().includes(filters.origin!.toLowerCase()))) return false;
    if (filters.startsWith && !n.name.toLowerCase().startsWith(filters.startsWith.toLowerCase())) return false;
    if (filters.endsWith && !n.name.toLowerCase().endsWith(filters.endsWith.toLowerCase())) return false;
    if (filters.minLength && n.name.length < filters.minLength) return false;
    if (filters.maxLength && n.name.length > filters.maxLength) return false;
    if (filters.tags && filters.tags.length > 0 && !filters.tags.some(t => n.tags.includes(t))) return false;
    if (filters.religion && !n.religions.includes(filters.religion)) return false;
    if (filters.language && !n.languages.some(l => l.toLowerCase().includes(filters.language!.toLowerCase()))) return false;
    return true;
  });
}

export function getNameById(id: string): BabyName | undefined {
  return allNames.find(n => n.id === id);
}

export function getRelatedNames(name: BabyName, limit = 8): BabyName[] {
  const related = allNames.filter(n =>
    n.id !== name.id && (
      n.meaning.some(m => name.meaning.includes(m)) ||
      n.origin.some(o => name.origin.includes(o)) ||
      name.similarNames.includes(n.name)
    )
  );
  return related.slice(0, limit);
}

export function getRandomNames(count: number, filters?: NameFilters): BabyName[] {
  let pool = filters ? filterNames(allNames, filters) : allNames;
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

export function getAllNames(): BabyName[] {
  return allNames;
}
