# Todo List App

A modern, full-stack todo list application built with Astro, React, TypeScript, TailwindCSS, and Supabase. Features a clean, responsive interface with real-time data persistence.

## ✨ Features

- **Add Tasks**: Create new todo items with a simple form interface
- **Edit Tasks**: Click the edit button to modify existing tasks inline
- **Delete Tasks**: Remove completed or unwanted tasks
- **Real-time Persistence**: All data is stored in Supabase database
- **Responsive Design**: Clean, modern UI built with TailwindCSS
- **Server-Side Rendering**: Fast loading with Astro's SSR capabilities
- **TypeScript**: Full type safety throughout the application
- **Form Validation**: Proper error handling and user feedback

## 🛠️ Tech Stack

- **[Astro](https://astro.build/)** - Web framework with SSR support
- **[React](https://reactjs.org/)** - UI components and interactivity
- **[TypeScript](https://www.typescriptlang.org/)** - Type safety and better DX
- **[TailwindCSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[Supabase](https://supabase.com/)** - Backend-as-a-Service for database and auth

## 🚀 Project Structure

```text
todo-list/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   └── Options.tsx          # Edit/Delete buttons component
│   ├── hooks/
│   │   └── useTodos.ts          # Custom hook for fetching todos
│   ├── layouts/
│   │   └── Layout.astro         # Base HTML layout
│   ├── pages/
│   │   └── index.astro          # Main todo list page
│   ├── styles/
│   │   └── styles.css           # Global styles and Tailwind imports
│   └── utils/
│       ├── supabaseClient.ts    # Supabase client configuration
│       └── types.ts             # TypeScript type definitions
├── astro.config.mjs             # Astro configuration
├── package.json
├── tsconfig.json
└── README.md
```

## 🏗️ Setup & Installation

### Prerequisites

- Node.js (v18 or higher)
- npm or pnpm
- Supabase account and project

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd todo-list
```

### 2. Install Dependencies

```bash
npm install
# or
pnpm install
```

### 3. Environment Variables

Create a `.env` file in the root directory:

```env
PUBLIC_SUPABASE_URL=your_supabase_project_url
PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Database Setup

Create a `todos` table in your Supabase database:

```sql
CREATE TABLE todos (
  id SERIAL PRIMARY KEY,
  task TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Enable Row Level Security (optional but recommended)
ALTER TABLE todos ENABLE ROW LEVEL SECURITY;

-- Create a policy to allow all operations (adjust based on your auth needs)
CREATE POLICY "Allow all operations" ON todos FOR ALL USING (true);
```

### 5. Start Development Server

```bash
npm run dev
```

Visit `http://localhost:4321` to see your todo list in action!

## 🧞 Available Commands

| Command | Action |
|---------|--------|
| `npm install` | Install dependencies |
| `npm run dev` | Start development server at `localhost:4321` |
| `npm run build` | Build production site to `./dist/` |
| `npm run preview` | Preview production build locally |
| `npm run astro` | Run Astro CLI commands |

## 🎯 Usage

1. **Adding Tasks**: Type your task in the input field and click "Add Task" or press Enter
2. **Editing Tasks**: Click the "✎ Edit" button next to any task to modify it
3. **Deleting Tasks**: Click the "🗑️ Delete" button to remove a task
4. **View Tasks**: All tasks are displayed with their creation timestamp

## 🔧 Configuration

### Astro Configuration

The app is configured for server-side rendering with React integration:

```javascript
// astro.config.mjs
export default defineConfig({
  output: "server",
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
```

### Supabase Integration

The app uses Supabase client for database operations:

- **Create**: Add new todos to the database
- **Read**: Fetch all todos ordered by ID
- **Update**: Edit existing todo text
- **Delete**: Remove todos from database

## 🎨 Styling

The application uses TailwindCSS for styling with:

- Responsive design principles
- Clean, modern interface
- Hover and focus states
- Success/error message styling
- Shadow and border effects

## 📝 Type Definitions

```typescript
interface Task {
  id: number;
  task: string;
  created_at: Date;
}

interface Data {
  todos: Task[];
  error: Error | null;
}

interface Alert {
  text: string;
  type: "success" | "error" | "";
}
```

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Deploy to Vercel/Netlify

This app is configured for server-side rendering and can be deployed to platforms that support Astro SSR:

- **Vercel**: Use the Astro Vercel adapter
- **Netlify**: Use the Astro Netlify adapter
- **Node.js**: Use the Astro Node adapter

Make sure to set your environment variables in your deployment platform.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🔗 Links

- [Astro Documentation](https://docs.astro.build)
- [React Documentation](https://reactjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
