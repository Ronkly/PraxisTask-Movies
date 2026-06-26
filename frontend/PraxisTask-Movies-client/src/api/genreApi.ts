import axios from 'axios';
import type { Genre } from '../types';
import type { GenreCreateUpdateDto } from '../types';

const API_URL = 'http://localhost:5000/api/Genre';

export const genreApi = {
  // GET /api/Genre
  getAll: async (): Promise<Genre[]> => {
    const response = await axios.get<Genre[]>(API_URL);
    return response.data;
  },


  // GET /api/Genre/:id
  getById: async (id: number): Promise<Genre> => {
    const response = await axios.get<Genre>(`${API_URL}/${id}`);
    return response.data;
  },

  // POST /api/Genre
  create: async (dto: GenreCreateUpdateDto): Promise<Genre> => {
    const response = await axios.post<Genre>(API_URL, dto, { withCredentials: true });
    return response.data;
  },

  // PUT /api/Genre/{id}
  update: async (id: number, dto: GenreCreateUpdateDto): Promise<void> => {
    await axios.put(`${API_URL}/${id}`, dto, { withCredentials: true });
  },

  // DELETE /api/Genre/{id}
  delete: async (id: number): Promise<void> => {
    await axios.delete(`${API_URL}/${id}`, { withCredentials: true });
  }
  }