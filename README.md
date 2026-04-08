# MockFlow 🚀

**MockFlow** is a powerful, agentic, and modern iPaaS Mock API Engine designed specifically for developers who want to skip the backend wait-time. With MockFlow, you can create robust, dynamic, and realistic mock endpoints in seconds.

![MockFlow Hero](https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=2070)

## ✨ Features

- **🚀 Instant Endpoints**: Create `GET`, `POST`, `PUT`, `DELETE` routes instantly.
- **🎭 Dynamic Faker.js Integration**: Generate realistic data (names, emails, avatars, addresses) using `@faker-js/faker`.
- **📄 Smart Pagination**: Built-in support for `page` and `limit` query parameters with metadata (total, lastPage).
- **🛠️ Visual Schema Editor**: A powerful interface to define your data structure field by field.
- **📂 Project Management**: Organize your APIs into projects with secure ownership.
- **💅 Premium UI**: Built with React, Tailwind CSS, Shadcn/UI, and Framer Motion for a world-class experience.
- **🔒 Secure Auth**: Cookie-based authentication and session management.

## 🛠️ Tech Stack

### Backend
- **Framework**: [NestJS](https://nestjs.com/)
- **Database**: [Prisma](https://www.prisma.io/) (SQLite)
- **Data Generation**: [@faker-js/faker](https://fakerjs.dev/)
- **Auth**: JWT + Cookie Parser
- **Documentation**: Swagger UI

### Frontend
- **Framework**: [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Components**: [Shadcn/UI](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **State Management**: [TanStack Query (React Query)](https://tanstack.com/query/latest)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- npm / yarn / pnpm

### 1. Clone & Install
```bash
git clone https://github.com/your-repo/mockapi.git
cd mockapi
```

### 2. Backend Setup
```bash
cd backend
npm install
npx prisma migrate dev --name init
npm run start:dev
```
The backend will be running at `http://localhost:3000`.
Swagger docs: `http://localhost:3000/api/docs`

### 3. Frontend Setup
```bash
cd ../frontend
npm install
npm run dev
```
The frontend will be running at `http://localhost:5173`.

## 📖 Usage

### Executing a Mock
Once you've created a project and an endpoint (e.g., `/users`), you can access the mock data at:
`http://localhost:3000/mock/:projectId/:path`

**Pagination Example:**
`GET http://localhost:3000/mock/:projectId/users?page=1&limit=5`

**Response Structure:**
```json
{
  "data": [
    {
      "id": "uuid",
      "name": "John Doe",
      "email": "john@example.com"
    },
    ...
  ],
  "meta": {
    "total": 100,
    "page": 1,
    "limit": 5,
    "lastPage": 20
  }
}
```

## 🤝 Contributing
Contributions are welcome! Feel free to open issues or submit pull requests.

## 📄 License
This project is licensed under the MIT License.
