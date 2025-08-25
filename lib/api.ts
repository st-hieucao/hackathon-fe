import axios, { AxiosInstance, AxiosResponse, AxiosError } from 'axios';

import type {
  ApiResponse,
  ApiError,
  ProductDTO,
  CreateProductDTO,
  UpdateProductDTO,
  PaginatedResponse,
  ProductFilters,
} from '@/lib/types/api';

// Create axios instance
export const api: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - Add auth token
api.interceptors.request.use(
  config => {
    // Get token from localStorage
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('auth_token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  error => {
    return Promise.reject(error);
  },
);

// Response interceptor - Standardize error handling
api.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error: AxiosError) => {
    const apiError: ApiError = {
      message: 'An error occurred',
      status: 500,
    };

    if (error.response) {
      // Server responded with error status
      apiError.status = error.response.status;
      apiError.message = (error.response.data as any)?.message || error.message;
      apiError.code = (error.response.data as any)?.code;
      apiError.details = (error.response.data as any)?.details;
    } else if (error.request) {
      // Request made but no response received
      apiError.message = 'Network error. Please check your connection.';
      apiError.status = 0;
    } else {
      // Something else happened
      apiError.message = error.message;
    }

    return Promise.reject(apiError);
  },
);

// Generic API Client class
export class ApiClient {
  static async get<T>(url: string, params?: Record<string, any>): Promise<T> {
    const response = await api.get<T>(url, { params });
    return response.data;
  }

  static async post<T, B = any>(url: string, data?: B): Promise<T> {
    const response = await api.post<T>(url, data);
    return response.data;
  }

  static async put<T, B = any>(url: string, data?: B): Promise<T> {
    const response = await api.put<T>(url, data);
    return response.data;
  }

  static async delete<T>(url: string): Promise<T> {
    const response = await api.delete<T>(url);
    return response.data;
  }
}

// Products API endpoints
export const productsApi = {
  // Get all products with filters and pagination
  getProducts: async (filters?: ProductFilters): Promise<PaginatedResponse<ProductDTO>> => {
    // TODO(api): Xác nhận path chính xác của BE
    const params = {
      page: filters?.page || 1,
      page_size: filters?.page_size || 10,
      search: filters?.search,
      category: filters?.category,
      sort: filters?.sort,
    };
    return ApiClient.get<PaginatedResponse<ProductDTO>>('/products', params);
  },

  // Get single product by ID
  getProduct: async (id: string): Promise<ApiResponse<ProductDTO>> => {
    return ApiClient.get<ApiResponse<ProductDTO>>(`/products/${id}`);
  },

  // Create new product
  createProduct: async (product: CreateProductDTO): Promise<ApiResponse<ProductDTO>> => {
    return ApiClient.post<ApiResponse<ProductDTO>, CreateProductDTO>('/products', product);
  },

  // Update existing product
  updateProduct: async (
    id: string,
    product: UpdateProductDTO,
  ): Promise<ApiResponse<ProductDTO>> => {
    return ApiClient.put<ApiResponse<ProductDTO>, UpdateProductDTO>(`/products/${id}`, product);
  },

  // Delete product
  deleteProduct: async (id: string): Promise<ApiResponse<null>> => {
    return ApiClient.delete<ApiResponse<null>>(`/products/${id}`);
  },
};
