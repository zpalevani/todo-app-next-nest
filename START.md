# How to Start the Application

## Quick Start

### 1. Start the Backend Server

Open a terminal and run:

```bash
cd backend
npm install
npm run start:dev
```

You should see:
```
✅ Backend server running on http://localhost:3001
📡 API available at http://localhost:3001/todos
```

### 2. Start the Frontend Server

Open a **new terminal** and run:

```bash
cd frontend
npm install
npm run dev
```

You should see:
```
  ▲ Next.js 16.0.6
  - Local:        http://localhost:3000
```

### 3. Open in Browser

Open your browser and navigate to:
```
http://localhost:3000
```

## Troubleshooting

### Backend won't start?

1. **Port 3001 already in use?**
   - Change the port in `backend/src/main.ts` (line with `app.listen(3001)`)
   - Update `frontend/services/todo.service.ts` with the new port

2. **Database errors?**
   - Make sure `sqlite3` is installed: `cd backend && npm install sqlite3`
   - Delete `todos.db` and let it recreate

3. **Module not found errors?**
   - Delete `node_modules` and `package-lock.json`
   - Run `npm install` again

### Frontend won't start?

1. **Port 3000 already in use?**
   - Next.js will automatically use the next available port (3001, 3002, etc.)
   - Update `frontend/services/todo.service.ts` if backend is on a different port

2. **Build errors?**
   - Check the terminal for specific error messages
   - Make sure all dependencies are installed: `npm install`

### Can't connect to backend?

1. **CORS errors?**
   - Make sure backend is running
   - Check that CORS origin in `backend/src/main.ts` matches your frontend URL

2. **Connection refused?**
   - Verify backend is running on port 3001
   - Test the API directly: Open `http://localhost:3001/todos` in your browser

## Testing the API

You can test the backend API directly:

```bash
# Get all todos
curl http://localhost:3001/todos

# Create a todo
curl -X POST http://localhost:3001/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Test todo"}'
```

## Need Help?

Check the console logs in:
- Backend terminal for server errors
- Frontend terminal for build errors
- Browser console (F12) for runtime errors

