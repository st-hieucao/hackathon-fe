// DTO từ BE (snake_case)
export interface ProductDTO {
  id: string;
  product_name: string;
  unit_price: number;
  description?: string;
  category?: string;
  stock_quantity?: number;
  created_at: string;
  updated_at: string;
}

export interface CreateProductDTO {
  product_name: string;
  unit_price: number;
  description?: string;
  category?: string;
  stock_quantity?: number;
}

export interface UpdateProductDTO {
  product_name?: string;
  unit_price?: number;
  description?: string;
  category?: string;
  stock_quantity?: number;
}

// Model FE (camelCase)
export interface Product {
  id: string;
  productName: string;
  unitPrice: number;
  description?: string;
  category?: string;
  stockQuantity?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateProduct {
  productName: string;
  unitPrice: number;
  description?: string;
  category?: string;
  stockQuantity?: number;
}

export interface UpdateProduct {
  productName?: string;
  unitPrice?: number;
  description?: string;
  category?: string;
  stockQuantity?: number;
}

// API Response types
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface ApiError {
  message: string;
  status: number;
  code?: string;
  details?: Record<string, string[]>;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    page_size: number;
    total: number;
    total_pages: number;
  };
}

export interface ProductFilters {
  search?: string;
  category?: string;
  page?: number;
  page_size?: number;
  sort?: string;
}
