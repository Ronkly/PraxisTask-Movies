import { ItemDetails } from '../components/ItemDetails';
import { genreConfig } from '../types/config';
import type { Genre } from '../types/dataTypes';

export function GenreDetails() {
  return <ItemDetails<Genre> config={genreConfig} />;
}