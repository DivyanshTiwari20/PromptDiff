# PromptDiff (Git for Prompts)

PromptDiff is a modern, minimal web application for developers to manage, version, and compare LLM prompts. Think of it as Git, but specifically built for the prompt engineering workflow.

## Features

- **Version Control**: Every save creates a new version (v1, v2, v3...) with commit messages.
- **Visual Diff**: Side-by-side comparison of any two prompt versions with syntax highlighting for additions and removals.
- **Integrated Testing**: Run a single user input against two different prompt versions simultaneously to compare LLM outputs.
- **Token Usage**: Track estimated token counts for model responses.
- **Rollback**: Easily revert the "Active" status to any previous version.

---

## How to Run in AI Studio

1. **Open the Project**: Ensure all files are visible in the AI Studio editor.
2. **Preview**: Click the **Run** or **Preview** button in the AI Studio interface. The application will mount in the integrated frame.
3. **API Key**: AI Studio automatically handles the `process.env.API_KEY` environment variable. You do not need to manually enter a key to test the Gemini integration within the Studio.

---

## Environment Variables & BYO API Key

The application relies on a Google Gemini API Key to perform prompt testing.

### In AI Studio
The platform provides the `API_KEY` via the `process.env` context automatically. 

### Local Development (BYO Key)
If you wish to use your own API key while developing or running the app:
1. Obtain an API key from [Google AI Studio](https://aistudio.google.com/app/apikey).
2. Set the environment variable in your terminal before starting your local server:
   ```bash
   # Unix/macOS
   export API_KEY=your_actual_key_here
   
   # Windows (Command Prompt)
   set API_KEY=your_actual_key_here
   
   # Windows (PowerShell)
   $env:API_KEY="your_actual_key_here"
   ```
*Note: Depending on your local dev server setup (e.g., Vite, Webpack), you may need to prefix the variable or use a `.env` file.*

---

## Local Setup & Github Download

If you have downloaded this code from Github and want to run it on your own machine:

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- A basic understanding of the command line.

### 2. Setup Options

#### Option A: Simple Static Server (Recommended)
Since the app uses ES6 Modules and an `importmap` via `esm.sh`, you don't necessarily need a heavy build step.
1. Navigate to the project folder.
2. Run a simple server:
   ```bash
   npx serve .
   ```
3. Open the provided URL (usually `http://localhost:3000`).

#### Option B: Modern Bundler (Vite)
For a more robust developer experience:
1. Initialize a Vite project:
   ```bash
   npm init vite@latest . -- --template react-ts
   ```
2. Move the `index.html`, `App.tsx`, and other source files into the appropriate locations (typically `index.html` at root and `.tsx` files in `src/`).
3. Update the `index.html` to remove the `importmap` and let Vite handle the imports.
4. Run `npm install` and `npm run dev`.

### 3. Handling the API Key Locally
Because the browser cannot read environment variables directly from your OS for security reasons, you must ensure your local server shims `process.env.API_KEY`. 
- If using **Vite**, rename the variable to `VITE_API_KEY` in your `.env` file and update `services/gemini.ts` to use `import.meta.env.VITE_API_KEY`.
- If using a simple static server, you might need to temporarily hardcode the key in `services/gemini.ts` for testing (not recommended for production) or use a proxy.

---

## Technical Stack

- **Framework**: React 19 (via esm.sh)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **LLM SDK**: @google/genai (Gemini 3 Pro Preview)
- **Data Persistence**: LocalStorage
