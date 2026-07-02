import type { Hall } from '../types/dataTypes';
import { createApi } from './itemApi';

export const hallApi = createApi<Hall>('Hall');