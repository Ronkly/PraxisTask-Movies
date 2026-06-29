import type { Movie } from '../types/dataTypes';
import { createApi } from './itemApi';

export const movieApi = createApi<Movie>('Movie');