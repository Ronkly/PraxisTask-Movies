import type { Director } from '../types/dataTypes';
import { createApi } from './itemApi';

export const directorApi = createApi<Director>('Director');