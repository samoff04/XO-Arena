# XO Arena

A full-stack real-time Tic Tac Toe game built with React, TypeScript, Socket.io, Supabase, and Framer Motion.

## Tech Stack

- React 18, TypeScript, Vite
- Tailwind CSS, Framer Motion
- Zustand, Socket.io, Supabase
- Node.js, Express, PostgreSQL

## Features

- Local 1v1, AI opponent with Easy and Hard Minimax, Online real-time multiplayer
- Room creation and join by 6-letter code
- Live in-game chat during online matches
- Email and Google OAuth authentication
- User profiles with auto-generated avatars
- Global ELO-based leaderboard with win rate
- Animated board with glow effects and screen transitions

## Overview

![alt text](images/image.png)
![alt text](images/image-1.png)
![alt text](images/image-2.png)
![alt text](images/image-3.png)
![alt text](images/image-4.png)

## Project Structure

```
XO-Arena/
├── src/
│   ├── types/
│   ├── utils/
│   ├── lib/
│   ├── store/
│   ├── hooks/
│   └── components/
│       ├── auth/
│       ├── online/
│       └── leaderboard/
├── server/
│   └── src/
├── supabase/
├── images/
├── .gitignore
└── README.md
```

## Setup

### Prerequisites

- Node.js 18 or above
- Supabase account at supabase.com

### 1. Clone and install

```bash
git clone https://github.com/samoff04/XO-Arena.git
cd XO-Arena
npm install
cd server && npm install
```

### 2. Supabase

Create a project at supabase.com, run the SQL file from the `supabase/` folder in the SQL Editor, then go to Settings > API and copy the Project URL and Publishable key.

### 3. Environment variables

Create `xo-arena/.env`:

```
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_publishable_key
VITE_SERVER_URL=http://localhost:3001
```

Create `xo-arena/server/.env`:

```
PORT=3001
```

### 4. Run

```bash
# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend
cd xo-arena
npm run dev
```

Open `http://localhost:5173`

## How to Play

**Local** - Two players take turns on the same device.

**vs AI** - Play against the Minimax engine. Easy mode plays randomly. Hard mode is unbeatable.

**Online** - Create a room and share the 6-letter code with a friend. Play in real time with live chat.

## Future Improvements

- 5x5 and custom board sizes
- Tournament bracket mode
- Mobile app with React Native
- Voice chat during online matches
- Seasonal ranked mode with rank badges
- Spectator mode for live games
- AI difficulty beyond Hard using neural networks

## Author

Samarth Varshney