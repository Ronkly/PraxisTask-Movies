import type { Screening } from '../types/dataTypes';
import { createApi } from './itemApi';

export const screeningApi = createApi<Screening>('Screening');