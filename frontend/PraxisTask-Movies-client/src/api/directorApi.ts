import axios from 'axios';
import type { Director } from '../types/dataTypes';

const API_URL = 'http://localhost:5000/api/Director';

export const directorApi = {
  // GET /api/Director
  getAll: async (): Promise<Director[]> => {
    const response = await axios.get<Director[]>(API_URL);
    return response.data;
  },

  // GET /api/Director/{id}
  getById: async (id: number): Promise<Director> => {
    const response = await axios.get<Director>(`${API_URL}/${id}`);
    return response.data;
  },

  // POST /api/Director
  create: async (dto: Director): Promise<Director> => {
    const response = await axios.post<Director>(API_URL, dto, { withCredentials: true });
    return response.data;
  },

  // PUT /api/Director/{id}
  update: async (id: number, dto: Director): Promise<void> => {
    await axios.put(`${API_URL}/${id}`, dto, { withCredentials: true });
  },

  // DELETE /api/Director/{id}
  delete: async (id: number): Promise<void> => {
    await axios.delete(`${API_URL}/${id}`, { withCredentials: true });
  }
};