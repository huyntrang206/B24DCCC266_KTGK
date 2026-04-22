import { request } from 'umi';

const BASE_URL = 'don-hang';

export default {
  getAll: (params?: any) => request<any>(`/${BASE_URL}`, { params }),
  get: (params?: any) => request<any>(`/${BASE_URL}/page`, { params }),
  getById: (id: string) => request<any>(`/${BASE_URL}/${id}`),
  post: (data: any) => request<any>(`/${BASE_URL}`, { method: 'POST', data }),
  put: (id: string, data: any) => request<any>(`/${BASE_URL}/${id}`, { method: 'PUT', data }),
  delete: (id: string) => request<any>(`/${BASE_URL}/${id}`, { method: 'DELETE' }),
};
