import { useState, useCallback } from 'react';
import { getFavorites, toggleFavorite as toggleFav } from '../utils/storage';

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>(getFavorites);

  const toggleFavorite = useCallback((nameId: string) => {
    const updated = toggleFav(nameId);
    setFavorites(updated);
  }, []);

  const isFavorite = useCallback((nameId: string) => {
    return favorites.includes(nameId);
  }, [favorites]);

  return { favorites, toggleFavorite, isFavorite };
}
