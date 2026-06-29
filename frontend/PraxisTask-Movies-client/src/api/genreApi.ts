import type { Genre } from '../types/dataTypes';
import { createApi } from './itemApi';

export const genreApi = createApi<Genre>('Genre');