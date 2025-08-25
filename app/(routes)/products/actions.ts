'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';

import { productsApi } from '@/lib/api';
import { mapCreateProductToDTO, mapUpdateProductToDTO } from '@/lib/mapper';
import type { ApiError, CreateProduct, UpdateProduct } from '@/lib/types/api';

// TODO(validation): Hoàn chỉnh schema theo rule BE
const createProductSchema = z.object({
  productName: z.string().min(1, 'Product name is required').max(255),
  unitPrice: z.number().min(0, 'Unit price must be positive'),
  description: z.string().optional(),
  category: z.string().optional(),
  stockQuantity: z.number().min(0, 'Stock quantity must be positive').optional(),
});

const updateProductSchema = z.object({
  productName: z.string().min(1, 'Product name is required').max(255).optional(),
  unitPrice: z.number().min(0, 'Unit price must be positive').optional(),
  description: z.string().optional(),
  category: z.string().optional(),
  stockQuantity: z.number().min(0, 'Stock quantity must be positive').optional(),
});

export interface ActionResult {
  ok: boolean;
  error?: string;
  data?: any;
}

export async function createProductAction(productData: CreateProduct): Promise<ActionResult> {
  try {
    // Validate input
    const validatedData = createProductSchema.parse(productData);

    // Map to DTO for API call
    const productDTO = mapCreateProductToDTO(validatedData);

    // Call API
    const response = await productsApi.createProduct(productDTO);

    // Revalidate products list
    revalidatePath('/products');

    return {
      ok: true,
      data: response.data,
    };
  } catch (error) {
    console.error('Create product error:', error);

    if (error instanceof z.ZodError) {
      return {
        ok: false,
        error: error.issues.map((issue: any) => issue.message).join(', '),
      };
    }

    const apiError = error as ApiError;
    return {
      ok: false,
      error: apiError.message || 'Failed to create product',
    };
  }
}

export async function updateProductAction(
  id: string,
  productData: UpdateProduct,
): Promise<ActionResult> {
  try {
    // Validate input
    const validatedData = updateProductSchema.parse(productData);

    // Map to DTO for API call
    const productDTO = mapUpdateProductToDTO(validatedData);

    // Call API
    const response = await productsApi.updateProduct(id, productDTO);

    // Revalidate products list and detail page
    revalidatePath('/products');
    revalidatePath(`/products/${id}`);

    return {
      ok: true,
      data: response.data,
    };
  } catch (error) {
    console.error('Update product error:', error);

    if (error instanceof z.ZodError) {
      return {
        ok: false,
        error: error.issues.map((issue: any) => issue.message).join(', '),
      };
    }

    const apiError = error as ApiError;
    return {
      ok: false,
      error: apiError.message || 'Failed to update product',
    };
  }
}

export async function deleteProductAction(id: string): Promise<ActionResult> {
  try {
    // Call API
    await productsApi.deleteProduct(id);

    // Revalidate products list
    revalidatePath('/products');

    return {
      ok: true,
    };
  } catch (error) {
    console.error('Delete product error:', error);

    const apiError = error as ApiError;
    return {
      ok: false,
      error: apiError.message || 'Failed to delete product',
    };
  }
}
