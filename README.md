# AI SQL Zen - AI-Powered SQL Assistant

An intelligent SQL assistant that converts plain English questions into SQL queries using AI and executes them safely against your database.

## Features

- 🤖 **AI-Powered SQL Generation**: Converts natural language to SQL using OpenAI
- 🔒 **Safe Query Execution**: Only SELECT queries allowed, with comprehensive validation
- 🗄️ **PostgreSQL Integration**: Connect to your PostgreSQL database
- 📊 **Automatic Schema Detection**: AI uses your database schema for accurate queries
- 🎨 **Modern UI**: Beautiful React interface with shadcn/ui components

## Project Structure

```
├── backend/          # Express.js backend server
│   ├── routes/       # API route handlers
│   ├── services/     # Business logic (AI, DB, validation)
│   └── server.js     # Main server file
└── src/              # React frontend
    ├── components/   # UI components
    ├── pages/        # Page components
    └── ...
```

## Setup Instructions

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL database
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

### Backend Setup

1. **Navigate to backend directory:**
   ```sh
   cd backend
   ```

2. **Install dependencies:**
   ```sh
   npm install
   ```

3. **Configure environment variables:**
   ```sh
   cp .env.example .env
   ```
   
   Edit `.env` and set:
   - `OPENAI_API_KEY`: Your OpenAI API key
   - `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`: Your PostgreSQL credentials

4. **Start the backend server:**
   ```sh
   npm run dev  # Development mode with auto-reload
   # or
   npm start    # Production mode
   ```

   The backend will run on `http://localhost:3000`

### Frontend Setup

1. **Install dependencies (from project root):**
   ```sh
   npm install
   ```

2. **Start the development server:**
   ```sh
   npm run dev
   ```

   The frontend will run on `http://localhost:8080`

   The Vite dev server is configured to proxy `/api` requests to the backend automatically.

### Quick Start (Both Servers)

Open two terminal windows:

**Terminal 1 - Backend:**
```sh
cd backend
npm install
cp .env.example .env
# Edit .env with your credentials
npm run dev
```

**Terminal 2 - Frontend:**
```sh
npm install
npm run dev
```

Then visit `http://localhost:8080` in your browser!

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/b855178b-36c8-4fd2-b370-38785b5def5e) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## API Usage

### POST `/api/query`

Convert a plain English question to SQL and execute it.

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
    { "id": 1, "name": "John Doe", "age": 35, "city": "New York" }
  ]
}
```

## Security Features

- ✅ Only SELECT queries are allowed
- ✅ Dangerous keywords (DROP, DELETE, UPDATE, etc.) are blocked
- ✅ Multiple statements are not allowed
- ✅ All queries are validated before execution

## What technologies are used for this project?

**Frontend:**
- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

**Backend:**
- Node.js / Express
- OpenAI API (GPT-4o-mini)
- PostgreSQL (pg)
- SQL validation

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/b855178b-36c8-4fd2-b370-38785b5def5e) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)
