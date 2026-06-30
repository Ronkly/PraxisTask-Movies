import axios from 'axios';

const BASE_URL = 'http://localhost:5000/api';

export interface SearchParams {
  search?: string;
  genreId?: number;
  year?: number;
  page?: number;
  pageSize?: number;
}

export interface SearchResult<T> {
  items: T[];
  totalCount: number;
  page: number;
  pageSize: number;
}

export function createApi<T>(resource: string) {
  const API_URL = `${BASE_URL}/${resource}`;

  return {
    // GET /api/{resource}
    getAll: async (): Promise<T[]> => {
      const response = await axios.get<T[]>(API_URL);
      return response.data;
    },

    // GET /api/{resource}/search?search=&genreId=&year=&page=&pageSize=
    search: async (params: SearchParams): Promise<SearchResult<T>> => {
      const response = await axios.get<SearchResult<T>>(`${API_URL}/search`, { params });
      return response.data;
    },

    // GET /api/{resource}/{id}
    getById: async (id: number): Promise<T> => {
      const response = await axios.get<T>(`${API_URL}/${id}`);
      return response.data;
    },

    // POST /api/{resource}
    create: async (dto: T): Promise<T> => {
      const response = await axios.post<T>(API_URL, dto, { withCredentials: true });
      return response.data;
    },

    // PUT /api/{resource}/{id}
    update: async (id: number, dto: T): Promise<void> => {
      await axios.put(`${API_URL}/${id}`, dto, { withCredentials: true });
    },

    // DELETE /api/{resource}/{id}
    delete: async (id: number): Promise<void> => {
      await axios.delete(`${API_URL}/${id}`, { withCredentials: true });
    },
  };
}