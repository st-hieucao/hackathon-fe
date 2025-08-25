# Products Management System

A modern Next.js 14 application for managing product inventory with full CRUD functionality.

## 🚀 Tech Stack

- **Next.js 14** with App Router
- **TypeScript** for type safety  
- **TailwindCSS** for styling
- **shadcn/ui** for UI components
- **axios** for HTTP requests
- **React Hook Form** with **Zod** validation
- **Sonner** for toast notifications

## 📁 Project Structure

```
app/
  layout.tsx                    # Root layout with toast provider
  page.tsx                      # Redirects to /products
  (routes)/
    products/
      page.tsx                  # Products list with search & filters  
      new/page.tsx              # Create product form
      [id]/page.tsx             # Edit product form
      actions.ts                # Server actions for CRUD operations
components/
  ui/                           # shadcn/ui components
  forms/
    ProductForm.tsx             # Reusable product form
  tables/
    DataTable.tsx               # Generic table component
  common/
    ConfirmDialog.tsx           # Confirmation dialog
    EmptyState.tsx              # Empty state component
    ErrorState.tsx              # Error state component
lib/
  api.ts                        # Axios client & API endpoints
  mapper/
    index.ts                    # Data transformers (snake_case ↔ camelCase)
  types/
    api.ts                      # TypeScript interfaces
  utils.ts                      # Utility functions
```

## 🏗️ Architecture Features

### ✅ Type-Safe API Layer
- **DTO Types**: Backend data (snake_case) 
- **Model Types**: Frontend data (camelCase)
- **Mappers**: Transform between DTO ↔ Model
- **Axios Interceptors**: Handle auth & error responses

### ✅ Server-First Approach  
- **Server Actions** for data mutations
- **revalidatePath** for cache invalidation
- Client components only for interactivity

### ✅ Robust Error Handling
- API error standardization
- Field-level form validation
- Toast notifications
- Loading & error states

### ✅ Accessibility & UX
- Semantic HTML structure
- Keyboard navigation support
- Loading skeletons
- Empty states
- Confirmation dialogs

## 🛠️ Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment:**
   ```bash
   cp .env.example .env.local
   ```
   
   Update `.env.local`:
   ```
   NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/api
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   ```
   http://localhost:3000
   ```

## 📝 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint with auto-fix |
| `npm run format` | Format code with Prettier |

## 🎯 Features

### Products Management
- **📋 List View**: Table with search, filters & pagination
- **➕ Create**: Form with validation
- **✏️ Edit**: Update existing products  
- **🗑️ Delete**: Confirmation dialog
- **🔍 Search**: Real-time product search
- **🏷️ Filter**: By category

### Data Validation
- **Client-side**: Zod schemas with React Hook Form
- **Server-side**: Validation in server actions
- **Error Display**: Field-level and form-level errors

### UI/UX
- **🎨 Modern Design**: shadcn/ui components
- **📱 Responsive**: Mobile-first approach
- **♿ Accessible**: ARIA labels, focus management
- **🔄 Loading States**: Skeletons and spinners
- **📢 Notifications**: Success/error toasts

## 🔌 API Integration

### Expected Backend Endpoints

```typescript
GET    /api/products           # List with filters
POST   /api/products           # Create new product
GET    /api/products/:id       # Get single product  
PUT    /api/products/:id       # Update product
DELETE /api/products/:id       # Delete product
```

### Request/Response Format

**Product DTO (Backend - snake_case):**
```typescript
{
  id: string;
  product_name: string;
  unit_price: number;
  description?: string;
  category?: string;
  stock_quantity?: number;
  created_at: string;
  updated_at: string;
}
```

**Product Model (Frontend - camelCase):**
```typescript
{
  id: string;
  productName: string;
  unitPrice: number;
  description?: string;
  category?: string;
  stockQuantity?: number;
  createdAt: Date;
  updatedAt: Date;
}
```

## 🚧 TODO Markers

The codebase includes TODO comments for customization:

- `// TODO(auth)`: Implement authentication
- `// TODO(api)`: Confirm exact API endpoints  
- `// TODO(validation)`: Complete validation rules

## 📋 Definition of Done

✅ **Code Quality**
- ESLint passes without errors
- Prettier formatting applied
- TypeScript strict mode
- No console errors

✅ **Functionality** 
- Products CRUD operations
- Search and filtering
- Form validation
- Error handling

✅ **UI/UX**
- Responsive design
- Loading states
- Empty states  
- Error states
- Toast notifications

✅ **Architecture**
- Server actions pattern
- Type-safe API layer
- Data mapping layer
- Reusable components

## 🤝 Contributing

1. Follow the existing code style
2. Add TypeScript types for new features
3. Include error handling
4. Write accessible components
5. Test on different screen sizes

## 📄 License

This project is licensed under the MIT License.
