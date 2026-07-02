import axios from 'axios';

const API_URL = 'http://localhost:5000/api/Admin';

export interface AdminUser {
  userId: string;
  email: string | null;
  roles: string[];
}

export const adminApi = {
  getAllUsers: async (): Promise<AdminUser[]> => {
    const response = await axios.get<AdminUser[]>(API_URL, { withCredentials: true });
    return response.data;
  },
  makeAdmin: async (userId: string): Promise<AdminUser> => {
    const response = await axios.post<AdminUser>(`${API_URL}/make-admin`, { userId }, { withCredentials: true });
    return response.data;
  },
  removeAdmin: async (userId: string): Promise<AdminUser> => {
    const response = await axios.post<AdminUser>(`${API_URL}/remove-admin`, { userId }, { withCredentials: true });
    return response.data;
  },
  makeEmployee: async (userId: string): Promise<AdminUser> => {
    const response = await axios.post<AdminUser>(`${API_URL}/make-employee`, { userId }, { withCredentials: true });
    return response.data;
  },
  removeEmployee: async (userId: string): Promise<AdminUser> => {
    const response = await axios.post<AdminUser>(`${API_URL}/remove-employee`, { userId }, { withCredentials: true });
    return response.data;
  },
  deleteUser: async (userId: string): Promise<void> => {
    await axios.post(`${API_URL}/delete-user`, { userId }, { withCredentials: true });
  },
};