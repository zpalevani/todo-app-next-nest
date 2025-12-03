# Todo Fullstack Application

<img width="695" height="415" alt="next-nest" src="https://github.com/user-attachments/assets/124b3117-c529-4d39-ab73-6f0a2ece2ca4" />


A modern, full-stack todo application built with **Next.js** (frontend) and **NestJS** (backend), featuring a clean modular architecture, TypeScript, Tailwind CSS, and SQLite database.

![Next.js](https://img.shields.io/badge/Next.js-16.0-black?style=flat&logo=next.js)
![NestJS](https://img.shields.io/badge/NestJS-11.0-E0234E?style=flat&logo=nestjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?style=flat&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?style=flat&logo=tailwind-css)

## ✨ Features

- ✅ **Create, Read, Update, Delete** todos
- ✅ **Mark todos as complete/incomplete** with a single click
- ✅ **Delete todos** with confirmation
- ✅ **Real-time updates** - changes reflect immediately
- ✅ **Responsive design** - works on desktop, tablet, and mobile
- ✅ **Dark mode support** - automatic theme switching
- ✅ **Clean architecture** - modular, maintainable codebase
- ✅ **Type-safe** - full TypeScript support
- ✅ **RESTful API** - well-structured backend endpoints

## 🛠️ Tech Stack

### Frontend
- **Next.js 16** - React framework with App Router
- **TypeScript** - Type safety and better developer experience
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Beautiful, accessible UI components
- **Lucide React** - Modern icon library

### Backend
- **NestJS 11** - Progressive Node.js framework
- **TypeORM** - Powerful ORM for database operations
- **SQLite** - Lightweight, file-based database
- **class-validator** - DTO validation
- **CORS** - Cross-origin resource sharing enabled

## 📁 Project Structure

```
todo-fullstack-nest-next/
├── frontend/                 # Next.js frontend application
│   ├── app/                  # Next.js app directory
│   │   ├── page.tsx          # Main todo page
│   │   ├── layout.tsx         # Root layout
│   │   └── globals.css        # Global styles
│   ├── components/            # React components
│   │   ├── todo/             # Todo feature components
│   │   │   ├── TodoForm.tsx  # Form to add new todos
│   │   │   ├── TodoItem.tsx  # Individual todo item
│   │   │   └── TodoList.tsx  # List of todos
│   │   └── ui/               # shadcn/ui components
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── checkbox.tsx
│   │       └── input.tsx
│   ├── services/             # API service layer
│   │   └── todo.service.ts   # Todo API client
│   ├── types/                # TypeScript types
│   │   └── todo.ts          # Todo interfaces
│   └── lib/                 # Utilities
│       └── utils.ts         # Helper functions
│
└── backend/                 # NestJS backend application
    └── src/
        ├── todo/            # Todo module (clean architecture)
        │   ├── entities/    # Database entities
        │   │   └── todo.entity.ts
        │   ├── dto/         # Data Transfer Objects
        │   │   ├── create-todo.dto.ts
        │   │   └── update-todo.dto.ts
        │   ├── todo.controller.ts  # HTTP request handlers
        │   ├── todo.service.ts     # Business logic
        │   └── todo.module.ts      # Module definition
        ├── app.module.ts    # Root module
        └── main.ts          # Application entry point
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ and **npm** (or yarn/pnpm)
- **Git** for version control

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/zpalevani/todo-fullstack-nest-next.git
   cd todo-fullstack-nest-next
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

#### Start the Backend Server

```bash
cd backend
npm run start:dev
```

The backend will start on `http://localhost:3001`

You should see:
```
✅ Backend server running on http://localhost:3001
📡 API available at http://localhost:3001/todos
```

#### Start the Frontend Server

Open a **new terminal** and run:

```bash
cd frontend
npm run dev
```

The frontend will start on `http://localhost:3000`

You should see:
```
  ▲ Next.js 16.0.6
  - Local:        http://localhost:3000
```

#### Open in Browser

Navigate to `http://localhost:3000` in your browser.

## 📡 API Endpoints

### Todos

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/todos` | Get all todos |
| `GET` | `/todos/:id` | Get a todo by ID |
| `POST` | `/todos` | Create a new todo |
| `PATCH` | `/todos/:id` | Update a todo |
| `DELETE` | `/todos/:id` | Delete a todo |

### Example API Usage

```bash
# Get all todos
curl http://localhost:3001/todos

# Create a todo
curl -X POST http://localhost:3001/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"My new todo"}'

# Update a todo
curl -X PATCH http://localhost:3001/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"completed":true}'

# Delete a todo
curl -X DELETE http://localhost:3001/todos/1
```

## 🏗️ Architecture

### Backend Architecture (Clean & Modular)

- **Entities**: TypeORM entities representing database models
- **DTOs**: Data Transfer Objects for request/response validation
- **Services**: Business logic layer (data manipulation, validation)
- **Controllers**: HTTP request handlers (route definitions)
- **Modules**: Feature-based module organization

### Frontend Architecture (Clean & Modular)

- **Types**: TypeScript interfaces and types for type safety
- **Services**: API communication layer (HTTP requests)
- **Components**: Reusable UI components
  - Feature components (todo-specific)
  - UI components (shadcn/ui)
- **Pages**: Next.js app router pages

## 🗄️ Database

The application uses **SQLite** with TypeORM. The database file (`todos.db`) is automatically created in the `backend` directory when you first run the application.

### Database Schema

```typescript
Todo {
  id: number (Primary Key, Auto Increment)
  title: string (Required)
  completed: boolean (Default: false)
  createdAt: Date (Auto-generated)
  updatedAt: Date (Auto-updated)
}
```

## 🎨 UI Components

The application uses [shadcn/ui](https://ui.shadcn.com/) components built on top of Radix UI and styled with Tailwind CSS:

- **Button** - Interactive buttons with multiple variants
- **Card** - Container for content sections
- **Checkbox** - Toggle todo completion status
- **Input** - Text input for creating todos

## 🔧 Development

### Backend Scripts

```bash
npm run start:dev    # Start development server with hot reload
npm run build        # Build for production
npm run start:prod   # Start production server
npm run lint         # Run ESLint
npm run test         # Run unit tests
```

### Frontend Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

## 🐛 Troubleshooting

### Backend Issues

**Port 3001 already in use?**
- Change the port in `backend/src/main.ts`
- Update `frontend/services/todo.service.ts` with the new port

**Database errors?**
- Make sure `sqlite3` is installed: `cd backend && npm install sqlite3`
- Delete `todos.db` and let it recreate

**Module not found errors?**
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

### Frontend Issues

**Port 3000 already in use?**
- Next.js will automatically use the next available port
- Update `frontend/services/todo.service.ts` if backend is on a different port

**Build errors?**
- Check the terminal for specific error messages
- Ensure all dependencies are installed: `npm install`

**Can't connect to backend?**
- Verify backend is running on port 3001
- Check CORS configuration in `backend/src/main.ts`
- Test API directly: Open `http://localhost:3001/todos` in browser

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**zpalevani**

- GitHub: [@zpalevani](https://github.com/zpalevani)

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/zpalevani/todo-fullstack-nest-next/issues).

## ⭐ Show Your Support

Give a ⭐️ if this project helped you!

---

Built with ❤️ using Next.js and NestJS
