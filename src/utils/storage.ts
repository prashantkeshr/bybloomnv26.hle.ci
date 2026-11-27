const PREFIX = 'namebloom_';

function safeGet<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function safeSet(key: string, value: unknown): void {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch { /* storage full or blocked */ }
}

function safeRemove(key: string): void {
  try {
    localStorage.removeItem(PREFIX + key);
  } catch { /* blocked */ }
}

export function getFavorites(): string[] {
  return safeGet<string[]>('favorites', []);
}

export function toggleFavorite(nameId: string): string[] {
  const favs = getFavorites();
  const idx = favs.indexOf(nameId);
  if (idx >= 0) favs.splice(idx, 1);
  else favs.push(nameId);
  safeSet('favorites', favs);
  return [...favs];
}

export function isFavorite(nameId: string): boolean {
  return getFavorites().includes(nameId);
}

export function getCompareList(): string[] {
  return safeGet<string[]>('compare', []);
}

export function toggleCompare(nameId: string): string[] {
  const list = getCompareList();
  const idx = list.indexOf(nameId);
  if (idx >= 0) list.splice(idx, 1);
  else if (list.length < 5) list.push(nameId);
  safeSet('compare', list);
  return [...list];
}

export function getTheme(): 'light' | 'dark' | 'system' {
  return safeGet<'light' | 'dark' | 'system'>('theme', 'system');
}

export function setTheme(theme: 'light' | 'dark' | 'system'): void {
  safeSet('theme', theme);
  applyTheme(theme);
}

export function applyTheme(theme: 'light' | 'dark' | 'system'): void {
  const root = document.documentElement;
  if (theme === 'system') {
    root.removeAttribute('data-theme');
  } else {
    root.setAttribute('data-theme', theme);
  }
}

export function getRecentSearches(): string[] {
  return safeGet<string[]>('recent_searches', []);
}

export function addRecentSearch(query: string): void {
  const recent = getRecentSearches().filter(s => s !== query);
  recent.unshift(query);
  safeSet('recent_searches', recent.slice(0, 10));
}

export function clearAllData(): void {
  const keys = Object.keys(localStorage).filter(k => k.startsWith(PREFIX));
  keys.forEach(k => safeRemove(k.slice(PREFIX.length)));
}
