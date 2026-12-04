# Demonlist Hà Tĩnh - Technical Implementation Guide

## 🏗️ Frontend Architecture (Next.js)

### Project Setup
```bash
# Create Next.js project with TypeScript
npx create-next-app@latest demonlist-ha-tinh --typescript --tailwind --eslint

# Install dependencies
npm install
# - axios (API calls)
# - react-query (data fetching & caching)
# - zustand (state management)
# - next-auth (authentication with Google OAuth)
# - framer-motion (animations)
# - date-fns (date formatting)
# - clsx (conditional classes)
```

### Folder Structure Explanation

```
frontend/src/
├── pages/
│   ├── _app.tsx              # Global app wrapper, authentication
│   ├── _document.tsx         # HTML document structure
│   ├── index.tsx             # Home page
│   ├── ranking/
│   │   ├── index.tsx         # Ranking list (paginated/infinite scroll)
│   │   └── [id].tsx          # Single level detail page
│   ├── leaderboard/
│   │   ├── index.tsx         # Player leaderboard
│   │   └── [playerName].tsx  # Individual player profile
│   ├── admin/
│   │   ├── index.tsx         # Admin dashboard (stats overview)
│   │   ├── levels.tsx        # Level approval management
│   │   ├── records.tsx       # Record verification
│   │   └── players.tsx       # User management
│   ├── auth/
│   │   ├── login.tsx         # Login page (Google OAuth)
│   │   └── callback.tsx      # OAuth callback handler
│   ├── 404.tsx               # Not found page
│   └── _error.tsx            # Error page
│
├── components/
│   ├── common/
│   │   ├── Header.tsx        # Navigation header
│   │   ├── Footer.tsx        # Footer with links
│   │   ├── NavBar.tsx        # Main navigation menu
│   │   ├── SidebarNav.tsx    # Admin sidebar
│   │   └── Layout.tsx        # Page layout wrapper
│   │
│   ├── ranking/
│   │   ├── LevelCard.tsx     # Level card for grid/list
│   │   ├── LevelRankingTable.tsx  # Rankings table
│   │   ├── LevelDetail.tsx   # Full level detail view
│   │   ├── RecordsTable.tsx  # Records/completions table
│   │   └── FilterBar.tsx     # Search & filter controls
│   │
│   ├── leaderboard/
│   │   ├── PlayerLeaderboard.tsx  # Leaderboard table
│   │   ├── PlayerCard.tsx    # Player info card
│   │   ├── PlayerProfile.tsx # Full player profile
│   │   └── StatsSummary.tsx  # Player stats overview
│   │
│   ├── admin/
│   │   ├── ApprovalForm.tsx  # Level/Record approval form
│   │   ├── StatsOverview.tsx # Dashboard stats cards
│   │   ├── PendingItems.tsx  # Lists pending approvals
│   │   ├── UserManagement.tsx # Ban/unban users
│   │   └── ActivityLog.tsx   # Admin action logs
│   │
│   ├── forms/
│   │   ├── LoginForm.tsx     # Google OAuth login
│   │   ├── LevelSubmission.tsx   # Submit new level
│   │   ├── RecordSubmission.tsx  # Submit record/completion
│   │   └── ProfileEdit.tsx   # Edit player profile
│   │
│   ├── common/ui/
│   │   ├── Button.tsx        # Reusable button
│   │   ├── Card.tsx          # Card container
│   │   ├── Modal.tsx         # Modal dialog
│   │   ├── Toast.tsx         # Notification toast
│   │   ├── Badge.tsx         # Status/role badges
│   │   ├── Table.tsx         # Sortable table
│   │   ├── Pagination.tsx    # Pagination controls
│   │   ├── Spinner.tsx       # Loading spinner
│   │   └── Skeleton.tsx      # Skeleton loader
│   │
│   └── icons/
│       ├── IconCheck.tsx     # Reusable icons
│       ├── IconX.tsx
│       └── ...
│
├── hooks/
│   ├── useAuth.ts            # Authentication hook
│   ├── useLevels.ts          # Fetch levels data
│   ├── usePlayers.ts         # Fetch player data
│   ├── useRecords.ts         # Fetch records data
│   ├── useAdmin.ts           # Admin operations
│   └── useApi.ts             # Generic API hook
│
├── context/
│   ├── AuthContext.tsx       # Auth state provider
│   └── NotificationContext.tsx # Toast notifications
│
├── types/
│   ├── index.ts              # Shared types
│   ├── level.ts              # Level type definitions
│   ├── player.ts             # Player type definitions
│   ├── record.ts             # Record type definitions
│   └── api.ts                # API response types
│
├── utils/
│   ├── api.ts                # API client configuration
│   ├── auth.ts               # Authentication utilities
│   ├── format.ts             # Date/number formatting
│   ├── constants.ts          # App constants
│   └── validators.ts         # Form validation
│
├── styles/
│   ├── globals.css           # Global styles
│   ├── variables.css         # CSS variables (colors, spacing)
│   └── animations.css        # Animation definitions
│
├── lib/
│   ├── queryClient.ts        # React Query setup
│   ├── nextAuth.ts           # NextAuth config
│   └── axios.ts              # Axios configuration
│
└── stores/
    └── useStore.ts           # Zustand store (if using)
```

---

## 🔌 Backend Architecture (Node.js/Express)

### Project Setup
```bash
# Initialize Node.js project
npm init -y

# Install dependencies
npm install express
npm install pg             # PostgreSQL client
npm install bcryptjs       # Password hashing
npm install jsonwebtoken   # JWT tokens
npm install dotenv         # Environment variables
npm install cors           # CORS handling
npm install helmet         # Security headers
npm install express-validator  # Input validation

# Dev dependencies
npm install -D typescript ts-node nodemon @types/node
npm install -D @types/express @types/pg
```

### Backend Structure
```
backend/src/
├── routes/
│   ├── auth.ts           # Authentication endpoints
│   ├── levels.ts         # Level management
│   ├── players.ts        # Player management & leaderboard
│   ├── records.ts        # Record submission & verification
│   ├── admin.ts          # Admin-only operations
│   └── index.ts          # Route aggregator
│
├── controllers/
│   ├── authController.ts     # Auth business logic
│   ├── levelController.ts    # Level operations
│   ├── playerController.ts   # Player operations
│   ├── recordController.ts   # Record operations
│   └── adminController.ts    # Admin operations
│
├── models/
│   ├── Level.ts              # Level model/queries
│   ├── Player.ts             # Player model/queries
│   ├── Record.ts             # Record model/queries
│   └── Admin.ts              # Admin queries
│
├── middleware/
│   ├── auth.ts               # JWT verification
│   ├── admin.ts              # Admin role check
│   ├── errorHandler.ts       # Error handling
│   ├── validation.ts         # Input validation
│   └── rateLimiter.ts        # Rate limiting
│
├── utils/
│   ├── database.ts           # Database connection
│   ├── jwt.ts                # JWT operations
│   ├── validators.ts         # Validation logic
│   ├── logger.ts             # Logging utility
│   └── constants.ts          # Constants
│
├── config/
│   ├── database.ts           # DB configuration
│   ├── auth.ts               # Auth configuration
│   └── env.ts                # Environment variables
│
├── types/
│   ├── index.ts              # Shared types
│   ├── express.ts            # Express type extensions
│   └── database.ts           # Database types
│
├── migrations/
│   ├── 001_init_schema.sql
│   ├── 002_add_indexes.sql
│   └── ...
│
├── seeds/
│   ├── seed_initial_data.sql
│   └── seed_test_data.sql
│
└── server.ts                 # Main application entry
```

---

## 🗄️ Database Setup (PostgreSQL)

### Connection Management
```typescript
// backend/src/utils/database.ts
import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const pool = new Pool({
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME,
});

export async function query(text: string, params?: any[]) {
  const start = Date.now();
  try {
    const res = await pool.query(text, params);
    console.log(`Query executed in ${Date.now() - start}ms`);
    return res;
  } catch (error) {
    console.error('Database error:', error);
    throw error;
  }
}

export { pool };
```

### Sample Queries
```typescript
// Get ranked levels with creators info
export const getLevelsRanked = async (limit: number, offset: number) => {
  return await query(
    `SELECT 
      l.id, l.name, l.rank, l.creators, l.verifier_id, 
      l.difficulty_rating, l.points, l.published_at,
      p.username as verifier_name
     FROM levels l
     LEFT JOIN players p ON l.verifier_id = p.id
     WHERE l.published_at IS NOT NULL
     ORDER BY l.rank ASC
     LIMIT $1 OFFSET $2`,
    [limit, offset]
  );
};

// Get player leaderboard
export const getPlayerLeaderboard = async (limit: number, offset: number) => {
  return await query(
    `SELECT 
      id, username, total_score, rank, 
      (SELECT COUNT(*) FROM records WHERE player_id = p.id AND status = 'approved') as completed_levels
     FROM players p
     WHERE banned = FALSE AND total_score > 0
     ORDER BY total_score DESC, updated_at DESC
     LIMIT $1 OFFSET $2`,
    [limit, offset]
  );
};

// Recalculate player score
export const updatePlayerScore = async (playerId: number) => {
  return await query(
    `UPDATE players 
     SET total_score = (
       SELECT COALESCE(SUM(l.points), 0)
       FROM records r
       JOIN levels l ON r.level_id = l.id
       WHERE r.player_id = $1 AND r.status = 'approved'
     ),
     rank = (
       SELECT COUNT(*) + 1
       FROM players p2
       WHERE p2.total_score > players.total_score
     ),
     updated_at = CURRENT_TIMESTAMP
     WHERE id = $1`,
    [playerId]
  );
};
```

---

## 🔐 Authentication Implementation

### Google OAuth Setup
```typescript
// backend/src/config/auth.ts
import dotenv from 'dotenv';

dotenv.config();

export const googleOAuthConfig = {
  clientId: process.env.GOOGLE_CLIENT_ID!,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
  redirectUrl: process.env.GOOGLE_REDIRECT_URI || 'http://localhost:3000/auth/callback',
};

// Verify Google token and exchange for user info
export async function verifyGoogleToken(token: string) {
  const response = await fetch(
    'https://www.googleapis.com/oauth2/v1/tokeninfo',
    { headers: { Authorization: `Bearer ${token}` } }
  );
  
  if (!response.ok) throw new Error('Invalid token');
  return await response.json();
}
```

### JWT Token Management
```typescript
// backend/src/utils/jwt.ts
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET!;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

export function generateToken(payload: any) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

export function verifyToken(token: string) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    return null;
  }
}

export function decodeToken(token: string) {
  return jwt.decode(token);
}
```

---

## 🔄 API Response Format

### Standard Success Response
```typescript
// 200 OK with data
{
  "success": true,
  "data": { /* actual data */ },
  "message": "Operation successful"
}

// 201 Created
{
  "success": true,
  "data": { /* newly created resource */ },
  "message": "Resource created successfully"
}
```

### Error Response
```typescript
{
  "success": false,
  "error": "INVALID_INPUT",
  "message": "Validation failed",
  "details": {
    "field": "email",
    "reason": "Invalid email format"
  }
}
```

### Paginated Response
```typescript
{
  "success": true,
  "data": [ /* array of items */ ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "pages": 8
  }
}
```

---

## 🚀 Deployment Checklist

### Pre-deployment
```bash
# Environment setup
cp .env.example .env
# Update .env with production values

# Build frontend
npm run build

# Run database migrations
npm run migrate

# Run tests
npm run test

# Check for security vulnerabilities
npm audit
```

### Docker Setup
```dockerfile
# Dockerfile (Frontend)
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

### Environment Variables (.env.production)
```env
# Frontend
NEXT_PUBLIC_API_URL=https://api.demonlist-ha-tinh.vn
NEXT_PUBLIC_APP_URL=https://demonlist-ha-tinh.vn

# Backend
NODE_ENV=production
PORT=3001
JWT_SECRET=<strong-random-secret>
JWT_EXPIRES_IN=7d

# Database
DB_HOST=db.example.com
DB_PORT=5432
DB_NAME=demonlist_ha_tinh
DB_USER=<db-user>
DB_PASSWORD=<secure-password>

# Google OAuth
GOOGLE_CLIENT_ID=<your-google-client-id>
GOOGLE_CLIENT_SECRET=<your-google-client-secret>
GOOGLE_REDIRECT_URI=https://demonlist-ha-tinh.vn/api/auth/google/callback

# Logging
LOG_LEVEL=info
```

---

## 🧪 Testing Strategy

### Frontend Testing
```bash
# Install testing tools
npm install -D jest @testing-library/react @testing-library/jest-dom

# Test commands
npm run test              # Run all tests
npm run test:watch       # Watch mode
npm run test:coverage    # Coverage report
```

### Backend Testing
```bash
# Install testing tools
npm install -D jest supertest @types/jest

# Test files structure
backend/src/__tests__/
├── auth.test.ts
├── levels.test.ts
├── players.test.ts
└── records.test.ts

# Commands
npm run test
npm run test:watch
npm run test:coverage
```

---

## 📊 Performance Optimization

### Frontend
- Image optimization (Next.js Image component)
- Code splitting by route
- Static generation (SSG) for ranking pages
- API data caching with React Query
- Infinite scroll pagination

### Backend
- Database indexing on frequently queried columns
- Query optimization (avoid N+1)
- Redis caching for leaderboard
- API response compression (gzip)
- Rate limiting per IP

### Database
```sql
-- Important indexes
CREATE INDEX idx_levels_rank ON levels(rank);
CREATE INDEX idx_levels_published ON levels(published_at);
CREATE INDEX idx_players_rank ON players(rank);
CREATE INDEX idx_records_player ON records(player_id);
CREATE INDEX idx_records_level ON records(level_id);
CREATE INDEX idx_records_status ON records(status);
```

---

## 🔍 Monitoring & Logging

### Backend Logging
```typescript
// Use winston or similar
import winston from 'winston';

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' }),
  ],
});
```

### Error Tracking
- Sentry for error monitoring
- Google Analytics for frontend tracking
- Database query logs for optimization

---

## 📝 Development Workflow

```bash
# Start local dev environment
docker-compose up -d

# Frontend dev server
cd frontend && npm run dev

# Backend dev server (in another terminal)
cd backend && npm run dev

# Database migrations
npm run migrate
npm run migrate:rollback

# Seed test data
npm run seed
```

---

**Version**: 1.0  
**Last Updated**: 2026-12-04  
**Framework Versions**: Next.js 14+, Node.js 18+, PostgreSQL 14+
