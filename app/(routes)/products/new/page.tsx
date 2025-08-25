'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

import { ProductForm } from '@/components/forms/ProductForm';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import type { CreateProduct } from '@/lib/types/api';

import { createProductAction } from '../actions';

export default function CreateProductPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (data: CreateProduct) => {
    try {
      setLoading(true);
      const result = await createProductAction(data);

      if (result.ok) {
        toast.success('Product created successfully');
        router.push('/products');
      } else {
        toast.error(result.error || 'Failed to create product');
      }
    } catch (error) {
      console.error('Create product error:', error);
      toast.error('Failed to create product');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    router.push('/products');
  };

  return (
    <ProtectedRoute>
      <div className="container mx-auto py-8">
        <ProductForm
          mode="create"
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          loading={loading}
        />
      </div>
    </ProtectedRoute>
  );
}
