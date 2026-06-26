import axios from 'axios';

const API_URL = 'http://localhost:5000/api/Account';

export const authApi = {
  login: async (loginData: { email: string; password: string; rememberMe?: boolean }): Promise<{ email: string; role: string }> => {
    const res = await axios.post(`${API_URL}/login`, loginData, { withCredentials: true });
    return res.data;
  },
  register: async (registerData: { email: string; password: string; confirmPassword: string }): Promise<{ email: string; role: string }> => {
    const res = await axios.post(`${API_URL}/register`, registerData, { withCredentials: true });
    return res.data;
  },
  profile: async (): Promise<{ email: string; role: string }> => {
    const res = await axios.get(`${API_URL}/profile`, { withCredentials: true });
    return res.data;
  },
  logout: async (): Promise<void> => {
    await axios.post(`${API_URL}/logout`, {}, { withCredentials: true });
  },
  changePassword: async (passwordData: { oldPassword: string; newPassword: string; confirmNewPassword: string }): Promise<void> => {
    await axios.post(`${API_URL}/change-password`, passwordData, { withCredentials: true });
  }
}
