# Hackathon Prompt — Authentication (Next.js 14 + shadcn/ui + Tailwind + TypeScript)

Bạn là FE dev đang code **Next.js 14 (App Router) + TypeScript + shadcn/ui + TailwindCSS**.  
BE đã có sẵn API authentication (login, register, logout, refresh token) qua REST API.  
Nhiệm vụ: tạo UI + logic authentication sẵn sàng để bảo vệ các route trong app.

---

## 1) Folder structure gợi ý
  app/
    (routes)/auth/
      login/page.tsx
      register/page.tsx
      logout/action.ts
    components/
      auth/
        LoginForm.tsx
        RegisterForm.tsx
        AuthButton.tsx # Hiển thị login/logout tuỳ trạng thái
    lib/
      api.ts # axios instance + ApiClient
      auth.ts # function login, register, logout, checkAuth, getUser
      types/auth.ts # interface LoginRequest, RegisterRequest, AuthUser
  context/
    AuthContext.tsx`

---

## 2) API rules
- `POST /auth/login` → body `{ email, password }`, response `{ token, refreshToken, user }`.
- `POST /auth/register` → body `{ name, email, password }`.
- `POST /auth/logout` → invalidate token.
- `GET /auth/me` → lấy thông tin user hiện tại.
- Tất cả API call qua **lib/api.ts** (axios instance).

---

## 3) UI rules
- **LoginForm.tsx**:
  - Form dùng shadcn/ui Form + Input + Button.
  - Validation bằng zod.
  - Submit gọi API login → lưu token (cookie hoặc localStorage).
  - Hiển thị toast/error khi login fail.
- **RegisterForm.tsx**:
  - Tương tự login, validate zod.
- **AuthButton.tsx**:
  - Nếu chưa login → hiển thị “Login / Register”.
  - Nếu đã login → hiển thị “Hi, {user.name} / Logout”.
- **Loading/Error state** rõ ràng khi gọi API.

---

## 4) Route protection
- Tạo **Server Component wrapper** hoặc **client hook** để check user:
  - Nếu không login → redirect `/auth/login`.
  - Nếu login → render content.
- Example: `ProtectedRoute` component hoặc server action `requireAuth()`.

---

## 5) Token handling
- Lưu token an toàn: HttpOnly cookie hoặc localStorage (tuỳ BE).  
- Refresh token nếu API trả refresh token.  
- Axios interceptor tự gắn `Authorization: Bearer <token>` khi call API.

---

## 6) Coding standards
- Async/await + try/catch.
- Type-safe: interface/types cho request/response.
- Tách UI + logic: form chỉ render + handle submit → gọi lib/auth.ts.
- Lint + format pass.

---

## 7) Output expectation
Copilot cần sinh:
- `app/(routes)/auth/login/page.tsx`
- `app/(routes)/auth/register/page.tsx`
- `app/(routes)/auth/logout/action.ts`
- `components/auth/LoginForm.tsx`
- `components/auth/RegisterForm.tsx`
- `components/auth/AuthButton.tsx`
- `lib/auth.ts`
- `lib/types/auth.ts`
- (optional) `context/AuthContext.tsx` nếu dùng client context
- Axios interceptor gắn token tự động.

---

## 8) Definition of Done
- Login/Register/Logout hoạt động end-to-end với API mẫu.
- Token được lưu và gửi khi gọi API.
- Route được bảo vệ đúng (redirect nếu chưa login).
- UI dùng shadcn/ui + Tailwind, có loading/error state.
