# ChatGPT 5 Chatbot

A simple Node.js chatbot app that uses OpenAI's API. No database, no history saving - just pure chat functionality.

## Setup

1. **Install Node.js** (if not already installed):
   - Download from https://nodejs.org/
   - Or run: `winget install -e --id OpenJS.NodeJS.LTS`

2. **Create environment file**:
   Create a `.env` file in the project root with:
   ```
   OPENAI_API_KEY=your_api_key_here
   ```

3. **Install dependencies**:
   ```bash
   npm install
   ```

4. **Start the app**:
   ```bash
   npm start
   ```
   Or for development with auto-restart:
   ```bash
   npm run dev
   ```

5. **Open in browser**:
   Go to http://localhost:3000

## Features

- ✅ Pure Node.js + Express backend
- ✅ Vanilla JavaScript frontend
- ✅ No database required
- ✅ No history saving
- ✅ Model selection (gpt-4o-mini, gpt-4o, etc.)
- ✅ Modern dark UI
- ✅ Real-time chat

## Files

- `server/index.js` - Express server with OpenAI integration
- `public/index.html` - Chat interface
- `public/styles.css` - Dark theme styling
- `public/main.js` - Frontend JavaScript
- `package.json` - Dependencies and scripts

## Quick Start

1. Double-click `start.bat` (Windows)
2. Add your OpenAI API key to `.env`
3. Open http://localhost:3000

## API Key

Get your OpenAI API key from: https://platform.openai.com/api-keys
