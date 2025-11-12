# AI SQL Assistant Backend

Backend server for the AI SQL Assistant application. Converts plain English questions into SQL queries using OpenAI and executes them safely against a PostgreSQL database.

## Features

- 🤖 AI-powered SQL generation using OpenAI
- 🔒 SQL validation (SELECT queries only)
- 🗄️ PostgreSQL database integration
- 🛡️ Safety checks to prevent dangerous operations
- 📊 Automatic schema detection for better AI context

## Setup

1. **Install dependencies:**
   ```bash
   cd backend
   npm install
   ```

2. **Configure environment variables:**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and set:
   - `OPENAI_API_KEY`: Your OpenAI API key
   - Database credentials (PostgreSQL)

3. **Start the server:**
   ```bash
   npm run dev  # Development mode with auto-reload
   # or
   npm start    # Production mode
   ```

## API Endpoints

### `POST /api/query`

Converts a plain English question into SQL and executes it.

**Request:**
```json
{
  "prompt": "Show me all users older than 30"
}
```

**Response:**
```json
{
  "sql": "SELECT id, name, age, city FROM users WHERE age > 30;",
  "explanation": "This query selects the id, name, age and city of all users in the 'users' table whose age is more than 30.",
  "result": [
    { "id": 1, "name": "John Doe", "age": 35, "city": "New York" },
    { "id": 2, "name": "Jane Smith", "age": 32, "city": "Los Angeles" }
  ]
}
```

### `GET /health`

Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "service": "AI SQL Assistant Backend"
}
```

## Security

- Only SELECT queries are allowed
- Dangerous SQL keywords (DROP, DELETE, UPDATE, etc.) are blocked
- Multiple statements are not allowed
- All queries are validated before execution

## Database Schema

The backend automatically detects your database schema and provides it as context to the AI, resulting in more accurate SQL generation. This happens automatically when the server starts.

## Error Handling

The API returns appropriate HTTP status codes:
- `200`: Success
- `400`: Bad request (invalid prompt or SQL)
- `500`: Server error (AI generation failed, database error, etc.)

