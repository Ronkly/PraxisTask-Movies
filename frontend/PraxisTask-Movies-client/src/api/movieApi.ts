import axios from 'axios';
import type { Movie } from '../types/dataTypes';
import type { MovieCreateUpdateDto } from '../types/dataTypes';

const API_URL = 'http://localhost:5000/api/Movie';

export const movieApi = {
  // GET /api/Movie
  getAll: async (): Promise<Movie[]> => {
    const response = await axios.get<Movie[]>(API_URL);
    return response.data;
  },

  // GET /api/Movie/{id}
  getById: async (id: number): Promise<Movie> => {
    const response = await axios.get<Movie>(`${API_URL}/${id}`);
    return response.data;
  },

  // POST /api/Movie
  create: async (dto: MovieCreateUpdateDto): Promise<Movie> => {
    const response = await axios.post<Movie>(API_URL, dto, { withCredentials: true });
    return response.data;
  },

  // PUT /api/Movie/{id}
  update: async (id: number, dto: MovieCreateUpdateDto): Promise<void> => {
    await axios.put(`${API_URL}/${id}`, dto, { withCredentials: true });
  },

  // DELETE /api/Movie/{id}
  delete: async (id: number): Promise<void> => {
    await axios.delete(`${API_URL}/${id}`, { withCredentials: true });
  }
};