# COPILOT INSTRUCTIONS - Products Management System

Đây là hướng dẫn để Copilot hiểu và làm việc hiệu quả với codebase **Next.js 14 Products Management System**.

---

## 🏗️ ARCHITECTURE OVERVIEW

### Tech Stack
- **Next.js 14** với App Router (`app/` directory)
- **TypeScript** strict mode, không dùng `any`
- **TailwindCSS** + **shadcn/ui** components
- **axios** cho HTTP requests với interceptors
- **React Hook Form** + **Zod** validation
- **Server Actions** cho data mutations
- **Sonner** cho toast notifications

### Core Principles
1. **Server-first**: Ưu tiên Server Components, chỉ dùng Client Components khi cần interactivity
2. **Type-safe**: Mọi API call đều có types rõ ràng
3. **Data transformation**: BE (snake_case) ↔ FE (camelCase) qua mappers
4. **Error handling**: Standardized error responses với toast notifications
5. **Accessibility**: Semantic HTML, ARIA labels, keyboard navigation

---

## 📁 CODEBASE STRUCTURE

```
app/
  layout.tsx                    # Root layout + Toaster provider
  page.tsx                      # Redirect to /products
  (routes)/products/
    page.tsx                    # Products list (Client Component)
    new/page.tsx                # Create form (Client Component)  
    [id]/page.tsx               # Edit form (Client Component)
    actions.ts                  # Server Actions cho CRUD
components/
  ui/                           # shadcn/ui base components
  forms/ProductForm.tsx         # Reusable product form
  tables/DataTable.tsx          # Generic table với loading/empty states
  common/
    ConfirmDialog.tsx           # Confirmation dialog
    EmptyState.tsx              # Empty state component
    ErrorState.tsx              # Error state component
lib/
  api.ts                        # Axios client + API endpoints
  mapper/index.ts               # Data transformers
  types/api.ts                  # TypeScript interfaces
  utils.ts                      # Utility functions (shadcn/ui)
```

---

## 🎯 CODING STANDARDS

### 1. Import Organization
Luôn sắp xếp imports theo thứ tự:
```typescript
// 1. React imports
import { useState, useEffect } from 'react';

// 2. Next.js imports  
import { useRouter } from 'next/navigation';

// 3. Third-party libraries
import { toast } from 'sonner';

// 4. UI components
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

// 5. Internal components
import { ProductForm } from '@/components/forms/ProductForm';
import { DataTable } from '@/components/tables/DataTable';

// 6. Utils & types
import { productsApi } from '@/lib/api';
import { mapProducts } from '@/lib/mapper';
import type { Product, ApiError } from '@/lib/types/api';
```

### 2. Component Structure
```typescript
'use client'; // Chỉ khi cần Client Component

interface ComponentProps {
  // Props với TypeScript
}

export function ComponentName({ prop1, prop2 }: ComponentProps) {
  // 1. Hooks
  const [state, setState] = useState();
  const router = useRouter();
  
  // 2. useEffect & useCallback
  useEffect(() => {}, []);
  
  // 3. Event handlers
  const handleClick = () => {};
  
  // 4. Early returns (loading, error)
  if (loading) return <LoadingSkeleton />;
  if (error) return <ErrorState />;
  
  // 5. Main render
  return <div></div>;
}
```

### 3. Server Actions Pattern
```typescript
'use server';

export async function actionName(data: InputType): Promise<ActionResult> {
  try {
    // 1. Validate với Zod
    const validatedData = schema.parse(data);
    
    // 2. Map data nếu cần
    const dto = mapToDTO(validatedData);
    
    // 3. API call
    const response = await api.call(dto);
    
    // 4. Revalidate cache
    revalidatePath('/path');
    
    return { ok: true, data: response.data };
  } catch (error) {
    // 5. Error handling
    return { ok: false, error: 'Error message' };
  }
}
```

---

## 🔌 API LAYER CONVENTIONS

### 1. Types Definition
```typescript
// DTO từ Backend (snake_case)
interface EntityDTO {
  id: string;
  field_name: string;
  created_at: string;
}

// Model cho Frontend (camelCase)  
interface Entity {
  id: string;
  fieldName: string;
  createdAt: Date;
}
```

### 2. Mappers
```typescript
// Luôn có mapper cho mọi entity
export const mapEntity = (dto: EntityDTO): Entity => ({
  id: dto.id,
  fieldName: dto.field_name,
  createdAt: new Date(dto.created_at),
});

export const mapEntities = (dtos: EntityDTO[]) => dtos.map(mapEntity);
```

### 3. API Endpoints
```typescript
export const entityApi = {
  getAll: (filters?: Filters) => ApiClient.get<Response<EntityDTO[]>>('/entities', filters),
  getById: (id: string) => ApiClient.get<Response<EntityDTO>>(`/entities/${id}`),
  create: (data: CreateEntityDTO) => ApiClient.post<Response<EntityDTO>>('/entities', data),
  update: (id: string, data: UpdateEntityDTO) => ApiClient.put<Response<EntityDTO>>(`/entities/${id}`, data),
  delete: (id: string) => ApiClient.delete<Response<null>>(`/entities/${id}`),
};
```

---

## 🎨 UI COMPONENT PATTERNS

### 1. Data Tables
```typescript
const columns: Column<Entity>[] = [
  {
    key: 'name',
    title: 'Name',
    render: (value, record) => (
      <Link href={`/entities/${record.id}`} className="font-medium text-primary hover:underline">
        {value}
      </Link>
    ),
  },
  {
    key: 'actions',
    title: 'Actions',
    align: 'center',
    render: (_, record) => (
      <div className="flex gap-2">
        <Button variant="outline" size="sm" onClick={() => handleEdit(record)}>
          <Edit className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="sm" onClick={() => handleDelete(record)}>
          <Trash2 className="h-4 w-4 text-destructive" />
        </Button>
      </div>
    ),
  },
];
```

### 2. Forms
```typescript
// Luôn dùng React Hook Form + Zod
const schema = z.object({
  fieldName: z.string().min(1, 'Required'),
});

const form = useForm<FormData>({
  resolver: zodResolver(schema),
  defaultValues: initialData || {},
});

const handleSubmit = async (data: FormData) => {
  const result = await serverAction(data);
  if (result.ok) {
    toast.success('Success message');
    router.push('/redirect-path');
  } else {
    toast.error(result.error);
  }
};
```

### 3. Loading & Error States
```typescript
// Loading với Skeleton
if (loading) {
  return (
    <Card>
      <CardContent>
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
      </CardContent>
    </Card>
  );
}

// Error với retry
if (error) {
  return <ErrorState message={error} onRetry={fetchData} />;
}

// Empty state  
if (data.length === 0) {
  return (
    <EmptyState
      title="No items found"
      description="Get started by creating your first item."
      actionLabel="Create Item"
      onAction={() => router.push('/create')}
    />
  );
}
```

---

## 🚨 ERROR HANDLING PATTERNS

### 1. Server Actions
```typescript
try {
  const result = await serverAction(data);
  if (result.ok) {
    toast.success('Operation successful');
  } else {
    toast.error(result.error || 'Operation failed');
  }
} catch (error) {
  console.error('Action error:', error);
  toast.error('An unexpected error occurred');
}
```

### 2. API Calls
```typescript
try {
  const response = await api.getData();
  const mappedData = mapData(response.data);
  setData(mappedData);
} catch (error) {
  const apiError = error as ApiError;
  setError(apiError.message);
  toast.error('Failed to fetch data');
}
```

---

## 📝 NAMING CONVENTIONS

### 1. Files & Folders
- **kebab-case**: `product-form.tsx`, `data-table.tsx`
- **PascalCase**: Components `ProductForm.tsx`, `DataTable.tsx`
- **camelCase**: Utils `formatDate.ts`, `validateInput.ts`

### 2. Variables & Functions
- **camelCase**: `productData`, `handleSubmit`, `fetchProducts`
- **PascalCase**: Components, Types `ProductForm`, `ApiResponse`
- **UPPER_CASE**: Constants `API_BASE_URL`, `DEFAULT_PAGE_SIZE`

### 3. API & Database
- **Backend DTO**: `snake_case` (product_name, created_at)
- **Frontend Model**: `camelCase` (productName, createdAt)
- **API endpoints**: `/api/products`, `/api/products/{id}`

---

## 🔧 DEVELOPMENT WORKFLOW

### 1. Khi thêm feature mới:
1. Định nghĩa types trong `lib/types/api.ts`
2. Tạo mapper trong `lib/mapper/`
3. Thêm API endpoints trong `lib/api.ts`
4. Tạo server actions trong `app/(routes)/*/actions.ts`
5. Tạo UI components
6. Tạo pages sử dụng components

### 2. Khi sửa bug:
1. Kiểm tra console errors
2. Kiểm tra network requests
3. Verify data mapping
4. Test error states
5. Ensure accessibility

### 3. Code Review Checklist:
- [ ] TypeScript errors = 0
- [ ] ESLint warnings minimized  
- [ ] Proper error handling
- [ ] Loading states implemented
- [ ] Responsive design
- [ ] Accessibility tested
- [ ] Toast notifications added

---

## 🎛️ ENVIRONMENT & CONFIGURATION

### Required Environment Variables
```bash
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/api
NODE_ENV=development
```

### Build Commands
```bash
npm run dev          # Development server
npm run build        # Production build
npm run lint         # ESLint check
npm run format       # Prettier format
```

---

## 📚 COMMON PATTERNS & HELPERS

### 1. Conditional Rendering
```typescript
{loading && <Skeleton />}
{error && <ErrorState />}
{!loading && !error && data.length === 0 && <EmptyState />}
{!loading && !error && data.length > 0 && <DataTable />}
```

### 2. Router Navigation
```typescript
import { useRouter } from 'next/navigation';

const router = useRouter();
router.push('/products');
router.back();
```

### 3. Toast Notifications
```typescript
import { toast } from 'sonner';

toast.success('Operation successful');
toast.error('Operation failed');  
toast.loading('Processing...');
```

---

## ⚠️ IMPORTANT REMINDERS

1. **NEVER use `any` type** - Always define proper TypeScript interfaces
2. **ALWAYS handle loading and error states** - No silent failures
3. **ALWAYS validate form inputs** - Both client and server side
4. **ALWAYS use mappers** - Never pass raw API data to UI
5. **ALWAYS add toast notifications** - Users need feedback
6. **ALWAYS test responsive design** - Mobile-first approach
7. **ALWAYS follow accessibility guidelines** - Screen readers, keyboard nav
8. **ALWAYS use Server Actions** - For data mutations
9. **ALWAYS revalidate cache** - After mutations
10. **ALWAYS format code** - Run `npm run format` before commit

---

## 🚀 EXTENSIONS & CUSTOMIZATION

Khi mở rộng codebase:

1. **New Entity**: Copy pattern từ Products (types → mapper → api → actions → components → pages)
2. **New API**: Thêm vào `lib/api.ts` và tạo types tương ứng  
3. **New Component**: Follow shadcn/ui patterns, add to appropriate folder
4. **New Validation**: Use Zod schemas, keep consistent with backend
5. **New Feature**: Start with types, work your way up to UI

Luôn maintain consistency với existing patterns và conventions!

---

*Codebase này được thiết kế để scalable, maintainable, và developer-friendly. Follow these instructions để đảm bảo code quality và consistency.*
