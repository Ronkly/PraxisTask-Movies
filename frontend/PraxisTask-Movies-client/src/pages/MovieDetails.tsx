import { ItemDetails } from '../components/ItemDetails';
import { movieConfig } from '../types/config';
import type { Movie } from '../types/dataTypes';

export function MovieDetails() {
  return <ItemDetails<Movie> config={movieConfig} />;
}