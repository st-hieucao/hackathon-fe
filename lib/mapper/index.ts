import type {
  ProductDTO,
  Product,
  CreateProduct,
  CreateProductDTO,
  UpdateProduct,
  UpdateProductDTO,
} from '@/lib/types/api';

// Map ProductDTO từ BE (snake_case) sang Product FE (camelCase)
export const mapProduct = (dto: ProductDTO): Product => ({
  id: dto.id,
  productName: dto.product_name,
  unitPrice: dto.unit_price,
  description: dto.description,
  category: dto.category,
  stockQuantity: dto.stock_quantity,
  createdAt: new Date(dto.created_at),
  updatedAt: new Date(dto.updated_at),
});

// Map array ProductDTO sang array Product
export const mapProducts = (dtos: ProductDTO[]): Product[] => dtos.map(mapProduct);

// Map CreateProduct FE (camelCase) sang CreateProductDTO BE (snake_case)
export const mapCreateProductToDTO = (product: CreateProduct): CreateProductDTO => ({
  product_name: product.productName,
  unit_price: product.unitPrice,
  description: product.description,
  category: product.category,
  stock_quantity: product.stockQuantity,
});

// Map UpdateProduct FE (camelCase) sang UpdateProductDTO BE (snake_case)
export const mapUpdateProductToDTO = (product: UpdateProduct): UpdateProductDTO => ({
  product_name: product.productName,
  unit_price: product.unitPrice,
  description: product.description,
  category: product.category,
  stock_quantity: product.stockQuantity,
});
