# It Works On My Machine™

A full-stack application built with Node.js, Express, React, and TypeScript.

## Project Structure

```
├── frontend/                # React + TypeScript + Vite
│   ├── public/             # Static assets
│   └── src/
│       ├── components/     # Reusable React components
│       ├── pages/          # Page components
│       └── services/       # API services and utilities
├── backend/                # Node.js + Express + TypeScript
│   ├── src/
│   │   ├── routes/        # API routes
│   │   ├── controllers/   # Request handlers
│   │   └── models/        # Data models
│   └── dist/              # Compiled JavaScript (generated)
└── package.json           # Root package.json for scripts
```

## Tech Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **TypeScript** - Type safety
- **Helmet** - Security middleware
- **Morgan** - HTTP request logger
- **CORS** - Cross-origin resource sharing

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd "It Works On My Machine™_ChallengeName"
```

2. Install all dependencies (root, frontend, and backend)
```bash
npm run install:all
```

3. Set up environment variables

**Frontend** (`frontend/.env`):
```bash
cp frontend/.env.example frontend/.env
```

**Backend** (`backend/.env`):
```bash
cp backend/.env.example backend/.env
```

### Development

Run both frontend and backend concurrently:
```bash
npm run dev
```

Or run them separately:

**Frontend only** (http://localhost:3000):
```bash
npm run dev:frontend
```

**Backend only** (http://localhost:5000):
```bash
npm run dev:backend
```

### Building for Production

Build both frontend and backend:
```bash
npm run build
```

### Running Production Build

```bash
npm start
```

## API Endpoints

- `GET /health` - Health check
- `GET /api/` - API information
- `GET /api/example` - Get all items
- `GET /api/example/:id` - Get item by ID
- `POST /api/example` - Create new item
- `PUT /api/example/:id` - Update item
- `DELETE /api/example/:id` - Delete item

## Project Features

✅ Full TypeScript support (frontend & backend)  
✅ Hot module replacement in development  
✅ API service with interceptors  
✅ CORS enabled  
✅ Security headers with Helmet  
✅ Request logging with Morgan  
✅ Modern React with hooks  
✅ React Router for navigation  
✅ Modular architecture  
✅ Environment variable support  

## Next Steps

1. Add a database (MongoDB, PostgreSQL, etc.)
2. Implement authentication (JWT)
3. Add input validation
4. Create more components and pages
5. Add unit and integration tests
6. Set up CI/CD pipeline

## License

ISC
