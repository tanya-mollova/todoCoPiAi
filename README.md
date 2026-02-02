# todoCoAi - Task Management App

A personal task management application with intuitive design for managing tasks efficiently.

## Tech Stack

### Backend
- **Express.js** - Web framework for Node.js
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling

### Frontend
- **React 19** - UI library
- **Redux Toolkit** - State management with RTK Query
- **Material UI 6** - Component library
- **Vite** - Build tool

## Project Structure

```
todoCoAi/
├── client/                 # React frontend
│   ├── src/
│   │   ├── app/           # Redux store & theme
│   │   ├── components/    # Reusable components
│   │   ├── features/      # Feature modules (tasks, ui)
│   │   └── pages/         # Page components
│   └── ...
├── server/                 # Express backend
│   ├── config/            # Database configuration
│   ├── controllers/       # Route controllers
│   ├── middleware/        # Express middleware
│   ├── models/            # Mongoose models
│   └── routes/            # API routes
└── README.md
```

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB (running locally on port 27017)

### Installation

1. **Install server dependencies:**
   ```bash
   cd server
   npm install
   ```

2. **Install client dependencies:**
   ```bash
   cd client
   npm install
   ```

### Running the App

1. **Start MongoDB** (make sure MongoDB is running locally)

2. **Start the backend server:**
   ```bash
   cd server
   npm run dev
   ```
   Server runs on http://localhost:5000

3. **Start the frontend (in a new terminal):**
   ```bash
   cd client
   npm run dev
   ```
   Client runs on http://localhost:3000

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks (with optional filters) |
| GET | `/api/tasks/:id` | Get a single task |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| PATCH | `/api/tasks/bulk-update` | Bulk update tasks (reordering) |

### Query Parameters for GET /api/tasks
- `status` - Filter by status (pending, in-progress, completed)
- `priority` - Filter by priority (low, medium, high)
- `sortBy` - Sort field (createdAt, dueDate, priority)
- `order` - Sort order (asc, desc)

## Features (Planned)
- ✅ Add, edit, delete tasks
- ✅ Filter by status and priority
- ✅ Sort tasks
- ✅ Multiple views (List, Board, Calendar)
- 🔲 Drag and drop reordering
- 🔲 Tags/labels
- 🔲 Due date reminders
- 🔲 Search functionality

## License

MIT
