# Testing Guide - Running Frontend and Backend in Cursor

This guide explains how to run both the frontend and backend servers simultaneously in Cursor for testing.

## Quick Start

### Option 1: Using Cursor's Integrated Terminal (Recommended)

1. **Open the integrated terminal in Cursor:**
   - Press `` Ctrl+` `` (or `Cmd+` on Mac) to open the terminal
   - Or go to `Terminal` → `New Terminal` from the menu

2. **Start the Backend Server:**
   ```bash
   # Navigate to backend directory
   cd backend
   
   # Install dependencies (first time only)
   npm install
   
   # Make sure you have a .env file with your configuration
   # Copy from env.example.txt if needed
   cp env.example.txt .env
   # Edit .env with your OpenAI API key and database credentials
   
   # Start the backend server
   npm run dev
   ```
   
   You should see:
   ```
   🚀 Server running on http://localhost:3000
   📊 Health check: http://localhost:3000/health
   ```

3. **Open a NEW terminal tab/window for the Frontend:**
   - Click the `+` button in the terminal panel to open a new terminal
   - Or use `Terminal` → `New Terminal` again
   - Or press `` Ctrl+Shift+` `` to split the terminal

4. **Start the Frontend Server:**
   ```bash
   # Make sure you're in the project root (not in backend/)
   cd /Users/chata/Downloads/ai-sql-zen-main
   
   # Install dependencies (first time only)
   npm install
   
   # Start the frontend dev server
   npm run dev
   ```
   
   You should see:
   ```
   VITE v5.x.x  ready in xxx ms
   
   ➜  Local:   http://localhost:8080/
   ➜  Network: use --host to expose
   ```

5. **Test the Connection:**
   - Open your browser to `http://localhost:8080`
   - Navigate to the Chat page (`/chat`)
   - Click the **"Test Backend"** button in the header
   - Check the browser console (F12) for detailed logs
   - You should see a success alert if everything is working!

### Option 2: Using Separate Terminal Windows

If you prefer separate windows:

1. **Terminal Window 1 - Backend:**
   ```bash
   cd /Users/chata/Downloads/ai-sql-zen-main/backend
   npm run dev
   ```

2. **Terminal Window 2 - Frontend:**
   ```bash
   cd /Users/chata/Downloads/ai-sql-zen-main
   npm run dev
   ```

## Testing the Backend Connection

### Using the Test Button

1. Make sure both servers are running
2. Navigate to `http://localhost:8080/chat` in your browser
3. Click the **"Test Backend"** button (blue button with test tube icon) in the header
4. Check the results:
   - **Success**: You'll see an alert with the API response
   - **Error**: You'll see an error alert with troubleshooting tips

### What the Test Does

The test function:
- Sends a POST request to `http://localhost:3000/api/query`
- Uses the test prompt: `"Hello backend"`
- Logs all details to the browser console (F12 → Console tab)
- Shows success/error alerts
- Displays toast notifications

### Console Output

When you click "Test Backend", check the browser console (F12) for:
```
🧪 Testing backend connection...
📍 API URL: http://localhost:3000/api/query
📝 Test prompt: Hello backend
📡 Response status: 200
📡 Response headers: {...}
✅ Full API Response: {
  "sql": "...",
  "explanation": "...",
  "result": [...]
}
```

## Troubleshooting

### Backend Not Starting

**Error: `Cannot find module`**
- Run `npm install` in the `backend/` directory

**Error: `Port 3000 already in use`**
- Kill the process using port 3000:
  ```bash
  # Mac/Linux
  lsof -ti:3000 | xargs kill -9
  
  # Or change PORT in backend/.env
  ```

**Error: `OPENAI_API_KEY is not configured`**
- Make sure you have a `.env` file in the `backend/` directory
- Add your OpenAI API key: `OPENAI_API_KEY=your_key_here`

### Frontend Not Starting

**Error: `Port 8080 already in use`**
- Change the port in `vite.config.ts` or kill the process:
  ```bash
  lsof -ti:8080 | xargs kill -9
  ```

### Connection Failed

**Error: `Failed to fetch` or `Network error`**
- ✅ Check if backend is running on port 3000
- ✅ Check browser console for CORS errors
- ✅ Verify the API URL in the console logs
- ✅ Try accessing `http://localhost:3000/health` directly in browser

**Error: `CORS policy`**
- The backend should have CORS enabled (it's already configured)
- Make sure you're accessing frontend from `http://localhost:8080`

### Database Connection Issues

**Error: `Database connection error`**
- Check your PostgreSQL credentials in `backend/.env`
- Make sure PostgreSQL is running
- Test connection manually:
  ```bash
  psql -h localhost -U your_user -d your_database
  ```

## Quick Test Commands

### Test Backend Health Endpoint
```bash
curl http://localhost:3000/health
```

### Test Backend API Endpoint
```bash
curl -X POST http://localhost:3000/api/query \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Hello backend"}'
```

## Development Tips

1. **Keep both terminals visible**: Use Cursor's terminal split view
2. **Watch for errors**: Both servers will show errors in their terminals
3. **Hot reload**: Both servers support hot reload - changes auto-refresh
4. **Check logs**: Backend logs appear in the terminal, frontend logs in browser console

## Next Steps

Once the test passes:
1. Try asking a real SQL question like "Show me all users"
2. Check the generated SQL query
3. Verify the database results
4. Explore the full functionality!

