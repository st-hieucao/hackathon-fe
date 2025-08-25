'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Edit, Trash2, Plus, Search } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { DataTable, Column } from '@/components/tables/DataTable';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { AuthButton } from '@/components/auth/AuthButton';
import { productsApi } from '@/lib/api';
import { mapProducts } from '@/lib/mapper';
import type { Product, ProductFilters, ApiError } from '@/lib/types/api';

import { deleteProductAction } from './actions';

const categories = [
  'All',
  'Electronics',
  'Clothing',
  'Food & Beverages',
  'Home & Garden',
  'Sports & Outdoors',
  'Books',
  'Other',
];

export default function ProductsPage() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState<{
    isOpen: boolean;
    productId: string;
    productName: string;
  }>({
    isOpen: false,
    productId: '',
    productName: '',
  });

  // Filters
  const [filters, setFilters] = useState<ProductFilters>({
    search: '',
    category: '',
    page: 1,
    page_size: 10,
  });

  // Fetch products
  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await productsApi.getProducts(filters);
      const mappedProducts = mapProducts(response.data);
      setProducts(mappedProducts);
    } catch (error) {
      const apiError = error as ApiError;
      setError(apiError.message || 'Failed to fetch products');
      toast.error('Failed to fetch products');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchProducts();
  }, [filters, fetchProducts]);

  // Handle search
  const handleSearch = (value: string) => {
    setFilters(prev => ({ ...prev, search: value, page: 1 }));
  };

  // Handle category filter
  const handleCategoryFilter = (value: string) => {
    setFilters(prev => ({
      ...prev,
      category: value === 'All' ? '' : value,
      page: 1,
    }));
  };

  // Handle delete
  const handleDeleteClick = (product: Product) => {
    setDeleteDialog({
      isOpen: true,
      productId: product.id,
      productName: product.productName,
    });
  };

  const handleDeleteConfirm = async () => {
    try {
      setDeleteLoading(true);
      const result = await deleteProductAction(deleteDialog.productId);

      if (result.ok) {
        toast.success('Product deleted successfully');
        await fetchProducts(); // Refresh the list
        setDeleteDialog({ isOpen: false, productId: '', productName: '' });
      } else {
        toast.error(result.error || 'Failed to delete product');
      }
    } catch {
      toast.error('Failed to delete product');
    } finally {
      setDeleteLoading(false);
    }
  };

  // Table columns
  const columns: Column<Product>[] = [
    {
      key: 'productName',
      title: 'Product Name',
      render: (value, record) => (
        <Link href={`/products/${record.id}`} className="font-medium text-primary hover:underline">
          {value}
        </Link>
      ),
    },
    {
      key: 'category',
      title: 'Category',
      render: value => value || 'N/A',
    },
    {
      key: 'unitPrice',
      title: 'Unit Price',
      align: 'right',
      render: value => `$${value.toFixed(2)}`,
    },
    {
      key: 'stockQuantity',
      title: 'Stock',
      align: 'right',
      render: value => value || 0,
    },
    {
      key: 'createdAt',
      title: 'Created',
      render: value => value.toLocaleDateString(),
    },
    {
      key: 'actions',
      title: 'Actions',
      align: 'center',
      width: '120px',
      render: (_, record) => (
        <div className="flex gap-2 justify-center">
          <Button variant="outline" size="sm" onClick={() => router.push(`/products/${record.id}`)}>
            <Edit className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={() => handleDeleteClick(record)}>
            <Trash2 className="h-4 w-4 text-destructive" />
          </Button>
        </div>
      ),
    },
  ];

  if (error) {
    return (
      <ProtectedRoute>
        <div className="container mx-auto py-8">
          <ErrorState message={error} onRetry={fetchProducts} />
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="container mx-auto py-8 space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Products</h1>
            <p className="text-muted-foreground">Manage your product inventory</p>
          </div>
          <div className="flex items-center gap-4">
            <AuthButton />
            <Button asChild>
              <Link href="/products/new">
                <Plus className="h-4 w-4 mr-2" />
                Create Product
              </Link>
            </Button>
          </div>
        </div>

        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle>Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4 flex-wrap">
              <div className="flex-1 min-w-[200px]">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search products..."
                    value={filters.search || ''}
                    onChange={e => handleSearch(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={filters.category || 'All'} onValueChange={handleCategoryFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Products Table */}
        <Card>
          <CardContent className="p-0">
            <DataTable
              columns={columns}
              data={products}
              loading={loading}
              emptyState={
                <EmptyState
                  title="No products found"
                  description="Get started by creating your first product."
                  actionLabel="Create Product"
                  onAction={() => router.push('/products/new')}
                />
              }
            />
          </CardContent>
        </Card>

        {/* Delete Confirmation Dialog */}
        <ConfirmDialog
          isOpen={deleteDialog.isOpen}
          onClose={() => setDeleteDialog({ isOpen: false, productId: '', productName: '' })}
          onConfirm={handleDeleteConfirm}
          title="Delete Product"
          description={`Are you sure you want to delete "${deleteDialog.productName}"? This action cannot be undone.`}
          confirmText="Delete"
          cancelText="Cancel"
          variant="destructive"
          loading={deleteLoading}
        />
      </div>
    </ProtectedRoute>
  );
}
