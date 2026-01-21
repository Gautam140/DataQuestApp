# DataQuest - Hackathon Edition

A gamified Databricks learning platform powered by AI.

## Prerequisites
- Node.js (v18+)
- MongoDB (running locally on port 27017)
- Gemini API Key (optional, for dynamic AI generation)

## Setup Instructions

### 1. Backend Setup
1. Navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up Environment Variables:
   - The `.env` file is already created.
   - (Optional) Add your `GEMINI_API_KEY` in `.env`.
4. Run Database Migrations (Prisma):
   ```bash
   npx prisma generate
   npx prisma db push
   ```
5. Start the Server:
   ```bash
   npm run dev
   ```
   Server will run on `http://localhost:3001`.

### 2. Frontend Setup
1. Navigate to the `client` directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Application:
   ```bash
   npm run dev
   ```
   App will run on `http://localhost:3000`.

## Features Implemented
- **Cosmic Dark Theme**: Built with TailwindCSS.
- **Authentication**: Secure Login/Register with JWT.
- **Dashboard**: Track XP and Level.
- **AI Dungeon Master**: Generates unique coding challenges using Gemini (in `Practice` mode).
- **Course Player**: Structured learning path modules.

## Tech Stack
- **Frontend**: Next.js 14, TailwindCSS, React.
- **Backend**: Express.js, Prisma, MongoDB.
- **AI**: Google Gemini Pro.
