# Demonlist Hà Tĩnh - Project Structure & Design Guide

## 🎯 Project Overview

**Demonlist Hà Tĩnh** is a regional Geometry Dash demon ranking website for Ha Tinh province, Vietnam. It combines the proven design patterns from Pointercrate with custom features tailored for the Ha Tinh gaming community.

### Core Identity
- **Name**: Demonlist Hà Tĩnh (Dự Toán Mạo Hiểm Hà Tĩnh)
- **Region**: Ha Tinh, Vietnam 🇻🇳
- **Purpose**: Rank the hardest GD levels by local players
- **Community Focus**: Local Vietnamese gamers with international support

---

## 📐 Project Architecture

### Tech Stack (Recommended)
```
Frontend:
- React 18+ / Next.js 14+ (for SSR and performance)
- TypeScript
- TailwindCSS (UI styling)
- Framer Motion (animations)
- React Query (data fetching)

Backend:
- Node.js / Express.js or Next.js API Routes
- PostgreSQL (database)
- JWT (authentication)
- Google OAuth 2.0 (login)

DevOps:
- Docker & Docker Compose
- Vercel / Railway / AWS (deployment)
- GitHub Actions (CI/CD)
```

### Directory Structure
```
demonlist-ha-tinh/
├── frontend/                 # Next.js / React application
│   ├── public/              # Static assets
│   │   ├── logo.svg
│   │   ├── favicon.ico
│   │   └── images/
│   ├── src/
│   │   ├── pages/           # Page components
│   │   │   ├── index.tsx    # Home page
│   │   │   ├── ranking/     # Demonlist ranking pages
│   │   │   │   ├── [id].tsx # Level detail page
│   │   │   │   └── index.tsx
│   │   │   ├── leaderboard/ # Player stats viewer
│   │   │   │   ├── [playerName].tsx
│   │   │   │   └── index.tsx
│   │   │   ├── admin/       # Admin dashboard
│   │   │   │   ├── approve.tsx
│   │   │   │   ├── submit.tsx
│   │   │   │   └── dashboard.tsx
│   │   │   ├── auth/        # Auth pages
│   │   │   │   ├── login.tsx
│   │   │   │   └── logout.tsx
│   │   │   └── 404.tsx
│   │   ├── components/      # Reusable components
│   │   │   ├── Header.tsx
│   │   │   ├── Navigation.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── LevelCard.tsx
│   │   │   ├── PlayerCard.tsx
│   │   │   ├── LevelRankingTable.tsx
│   │   │   ├── PlayerLeaderboard.tsx
│   │   │   └── ...
│   │   ├── styles/          # Global styles
│   │   ├── hooks/           # Custom React hooks
│   │   ├── utils/           # Utility functions
│   │   ├── types/           # TypeScript types
│   │   ├── context/         # React Context
│   │   └── lib/             # External library configs
│   ├── package.json
│   └── tsconfig.json

├── backend/                  # Express.js / Node API
│   ├── src/
│   │   ├── routes/          # API endpoints
│   │   │   ├── auth.ts      # Authentication routes
│   │   │   ├── levels.ts    # Level management
│   │   │   ├── players.ts   # Player management
│   │   │   ├── records.ts   # Record submission
│   │   │   └── admin.ts     # Admin operations
│   │   ├── controllers/     # Business logic
│   │   ├── models/          # Database models
│   │   ├── middleware/      # Express middleware
│   │   ├── utils/           # Utility functions
│   │   ├── types/           # TypeScript types
│   │   ├── config/          # Configuration
│   │   └── server.ts        # Main server entry
│   ├── package.json
│   └── tsconfig.json

├── database/                 # Database migrations & seeds
│   ├── migrations/
│   ├── seeds/
│   └── schema.sql

├── docs/                     # Documentation
│   ├── API.md
│   ├── DATABASE.md
│   ├── DEPLOYMENT.md
│   └── CONTRIBUTING.md

├── docker-compose.yml        # Local dev environment
├── .env.example              # Environment variables template
├── .github/
│   └── workflows/           # GitHub Actions
│       ├── deploy.yml
│       └── test.yml
└── README.md
```

---

## 🎨 Design System & UI/UX Reference

### Color Palette (Ha Tinh Inspired)
```
Primary Colors:
- Ha Tinh Red: #DC3545 (regional identity)
- Dark Navy: #1a1a2e (professional)
- Accent Gold: #FDB913 (elite rankings)

Secondary Colors:
- Success Green: #28a745
- Warning Orange: #ffc107
- Error Red: #dc3545
- Light Gray: #f8f9fa

Text Colors:
- Primary Text: #212529 (dark backgrounds)
- Secondary Text: #6c757d (muted)
- Light Text: #ffffff (on dark)
```

### Typography
```
Headings:
- Font: Inter / SF Pro Display
- Weights: Bold (700), SemiBold (600)
- Sizes: H1 (2.5rem), H2 (2rem), H3 (1.5rem)

Body:
- Font: Inter
- Weight: Regular (400)
- Size: 1rem (16px)
- Line Height: 1.6

Code:
- Font: Fira Code / Consolas
- Size: 0.875rem
```

### Design Patterns (from Pointercrate)

#### 1. **Main Ranking Page**
```
Layout:
├── Header (Logo + Navigation)
├── Tab Navigation (Main List | Extended | Legacy)
├── Level List Table/Cards
│   ├── Rank (#)
│   ├── Level Name
│   ├── Creator(s)
│   ├── Verifier
│   ├── Points
│   └── Status Badge
├── Pagination/Infinite Scroll
└── Footer
```

#### 2. **Level Detail Page**
```
Layout:
├── Level Header
│   ├── Rank & Title
│   ├── Creator/Verifier Info
│   └── Difficulty Badge
├── Video Section
│   ├── YouTube Embed
│   └── Description
├── Level Info Card
│   ├── Points
│   ├── Position
│   ├── Records Count
│   └── Last Verified Date
├── Records Table
│   ├── Player Name
│   ├── Verifier
│   ├── Date
│   └── Status
├── Related Levels (similar difficulty)
└── Comments Section (optional)
```

#### 3. **Player Profile / Leaderboard**
```
Layout:
├── Player Info Card
│   ├── Rank
│   ├── Username
│   ├── Flag (Country)
│   ├── Points (Leaderboard)
│   ├── Records Count
│   └── Join Date
├── Stats Overview
│   ├── Total Points
│   ├── Completed Levels
│   ├── Verifications
│   └── Rank Progress Chart
├── Records/Completions Table
│   ├── Level Name
│   ├── Rank
│   ├── Points
│   ├── Video Link
│   └── Date Completed
└── Achievements/Badges (optional)
```

#### 4. **Admin Dashboard**
```
Layout:
├── Dashboard Overview
│   ├── Stats Cards
│   │   ├── Total Levels
│   │   ├── Total Players
│   │   ├── Pending Approvals
│   │   └── Recent Records
│   └── Activity Chart
├── Level Management
│   ├── Pending Submissions
│   ├── Approval Form
│   ├── Edit Level Info
│   └── Publish/Archive
├── Player Management
│   ├── Ban/Unban
│   ├── Verify Players
│   └── View Stats
├── Record Management
│   ├── Pending Records
│   ├── Verify Records
│   └── Reject Records
└── Settings
    ├── List Configuration
    ├── Point Calculations
    └── User Permissions
```

---

## 🔧 Database Schema

### Core Tables

```sql
-- Users/Players Table
CREATE TABLE players (
  id SERIAL PRIMARY KEY,
  username VARCHAR(255) UNIQUE NOT NULL,
  google_id VARCHAR(255) UNIQUE,
  email VARCHAR(255) UNIQUE,
  avatar_url TEXT,
  nationality_code VARCHAR(2),
  total_score DECIMAL(10, 2) DEFAULT 0,
  rank INT,
  verified BOOLEAN DEFAULT FALSE,
  banned BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Levels/Demons Table
CREATE TABLE levels (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  rank INT UNIQUE NOT NULL,
  creators VARCHAR(255)[],
  verifier_id INT REFERENCES players(id),
  difficulty_rating INT (1-10),
  points DECIMAL(10, 2),
  gd_level_id BIGINT,
  description TEXT,
  video_url TEXT,
  submission_status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
  published_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Records/Completions Table
CREATE TABLE records (
  id SERIAL PRIMARY KEY,
  player_id INT NOT NULL REFERENCES players(id),
  level_id INT NOT NULL REFERENCES levels(id),
  verifier_id INT REFERENCES players(id),
  video_url TEXT,
  status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
  points_awarded DECIMAL(10, 2),
  completed_at TIMESTAMP,
  submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(player_id, level_id)
);

-- Player Points History (for leaderboard)
CREATE TABLE player_points_history (
  id SERIAL PRIMARY KEY,
  player_id INT NOT NULL REFERENCES players(id),
  points DECIMAL(10, 2),
  rank INT,
  recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Level Points History (for tracking changes)
CREATE TABLE level_points_history (
  id SERIAL PRIMARY KEY,
  level_id INT NOT NULL REFERENCES levels(id),
  points_before DECIMAL(10, 2),
  points_after DECIMAL(10, 2),
  reason VARCHAR(255),
  changed_by INT REFERENCES players(id),
  changed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Admin Logs
CREATE TABLE admin_logs (
  id SERIAL PRIMARY KEY,
  admin_id INT NOT NULL REFERENCES players(id),
  action VARCHAR(255),
  entity_type VARCHAR(50),
  entity_id INT,
  details JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 🔐 Authentication & Authorization

### Google OAuth 2.0 Flow
```
1. User clicks "Login with Google"
2. Redirected to Google OAuth consent screen
3. Google returns authorization code
4. Backend exchanges code for tokens
5. Create/update player record in database
6. Issue JWT token to frontend
7. Store JWT in secure HTTP-only cookie
```

### Role-Based Access Control (RBAC)
```
Roles:
- Guest: View rankings and profiles
- Player: Submit levels, records; Edit own profile
- Verifier: Approve/reject records for verified levels
- Curator: Manage level rankings and points
- Admin: Full system access, user management

Permissions:
- view_rankings: All roles
- view_profiles: All roles
- submit_level: Player+
- verify_record: Verifier+
- manage_levels: Curator+
- manage_users: Admin
- view_admin_panel: Admin
```

---

## 🎯 Key Features Implementation

### 1. Level Approval System
```
Workflow:
Creator → Submits Level Info + Video
         ↓
   Pending Review
         ↓
Verifier → Approves/Rejects
         ↓
   Published (with Points)
         ↓
   Live on Ranking
```

### 2. Level Points Calculation
```
Based on:
- Difficulty rating (1-10)
- Creator reputation
- Verifier verification count
- Regional difficulty curve
- Player completion percentage

Formula:
points = base_difficulty * reputation_multiplier * difficulty_curve
```

### 3. Player Points & Leaderboard
```
Player Score Calculation:
- Sum of all completed level points
- Bonuses for rare completions
- Penalties for unverified records

Ranking:
- Sorted by total_score DESC
- Ties broken by recent activity
- Separate rankings for different categories
```

### 4. Record Submission & Verification
```
Workflow:
Player → Submits Video Link
       ↓
 Pending Review (by Verifier)
       ↓
Verifier → Watch video, verify
        ├→ Approved (points added)
        └→ Rejected (with reason)
```

---

## 🌐 API Endpoints Structure

### Authentication
```
POST   /api/auth/google/callback    - Google OAuth callback
POST   /api/auth/logout              - Logout
GET    /api/auth/me                  - Get current user
```

### Levels (Demonlist)
```
GET    /api/levels                   - List all levels (paginated)
GET    /api/levels?rank=1-50         - Specific rank range
GET    /api/levels/:id               - Level detail
POST   /api/levels                   - Submit new level (Player)
PUT    /api/levels/:id               - Update level (Curator)
GET    /api/levels/:id/records       - Level's records
```

### Players (Leaderboard)
```
GET    /api/players                  - Player leaderboard (paginated)
GET    /api/players?sort=points      - Sort options
GET    /api/players/:id              - Player profile detail
GET    /api/players/:id/records      - Player's completions
PUT    /api/players/:id              - Update profile (self)
```

### Records
```
POST   /api/records                  - Submit record
GET    /api/records/pending          - Pending records (Verifier)
PUT    /api/records/:id/verify       - Verify record (Verifier)
PUT    /api/records/:id/reject       - Reject record (Verifier)
```

### Admin Panel
```
GET    /api/admin/stats              - Dashboard stats
GET    /api/admin/levels/pending     - Pending level approvals
PUT    /api/admin/levels/:id/approve - Approve level
GET    /api/admin/players            - Player management
POST   /api/admin/players/:id/ban    - Ban player
DELETE /api/admin/players/:id/ban    - Unban player
GET    /api/admin/logs               - Admin activity logs
```

---

## 📱 Responsive Design

### Breakpoints
```
Mobile:    < 640px   (s)
Tablet:    640px     (sm)
Desktop:   1024px    (lg)
Wide:      1536px    (xl)
```

### Mobile-First Approach
- Stack cards vertically on mobile
- Collapsible navigation menu
- Touch-friendly buttons (min 44x44px)
- Optimized table layouts for small screens

---

## 🚀 Deployment & Hosting

### Local Development
```bash
docker-compose up -d
npm run dev (frontend)
npm run server (backend)
```

### Production Deployment
```
Option 1: Vercel + Railway
- Frontend: Vercel
- Backend: Railway.app
- Database: Railway PostgreSQL

Option 2: Self-hosted
- Docker on VPS (DigitalOcean, Linode)
- Nginx reverse proxy
- Let's Encrypt SSL

Option 3: AWS
- Frontend: CloudFront + S3
- Backend: EC2 / ECS
- Database: RDS PostgreSQL
```

### Environment Variables
```
NEXT_PUBLIC_API_URL=https://api.demonlist-ha-tinh.vn
GOOGLE_CLIENT_ID=xxx
GOOGLE_CLIENT_SECRET=xxx
DATABASE_URL=postgresql://user:pass@host/db
JWT_SECRET=xxx
JWT_EXPIRES_IN=7d
NODE_ENV=production
```

---

## 🔄 Unique Ha Tinh Branding

### Visual Identity
- Logo: Mix of "Hà Tĩnh" characters with demon/gaming theme
- Color: Red accent (from Vietnamese flag + Ha Tinh provincial theme)
- Tagline: "Hà Tĩnh's Hardest Demons" / "Những Mạo Hiểm Khó Nhất Hà Tĩnh"

### Regional Features
- Vietnamese language support (i18n)
- Display player hometown (ward/district in Ha Tinh)
- Ha Tinh community spotlight section
- Local events & competitions
- Regional difficulty rankings

### Distinctions from Pointercrate
- Smaller, local focus (not global)
- Faster decision-making on level approvals
- Community-driven curation
- Local player highlighting
- Regional language support
- Custom scoring tailored to local player skill distribution

---

## 📋 Development Phases

### Phase 1: MVP (Core Ranking System)
- [x] Project structure
- [ ] Database schema & setup
- [ ] Frontend: Home page, ranking list, level details
- [ ] Backend: Level API, authentication
- [ ] Google OAuth login
- [ ] Deploy basic site

### Phase 2: Player Features
- [ ] Player profiles/leaderboard
- [ ] Record submission system
- [ ] Points calculation
- [ ] Player search & filtering
- [ ] Social features (follows, comments)

### Phase 3: Admin Dashboard
- [ ] Admin panel UI
- [ ] Level approval workflow
- [ ] Record verification
- [ ] User management
- [ ] Analytics dashboard

### Phase 4: Polish & Optimization
- [ ] Performance optimization
- [ ] SEO improvements
- [ ] Mobile optimization
- [ ] i18n (Vietnamese/English)
- [ ] Dark mode

---

## 📚 Documentation to Create

1. **API_DOCUMENTATION.md** - Full API reference
2. **DATABASE_SCHEMA.md** - Detailed schema explanation
3. **DEPLOYMENT_GUIDE.md** - Step-by-step deployment
4. **CONTRIBUTING.md** - Developer guidelines
5. **USER_GUIDE.md** - For players/curators
6. **ADMIN_GUIDE.md** - For administrators

---

## 🎓 Key References

- **Pointercrate**: https://pointercrate.com/
  - Overall architecture & UI patterns
  - Level ranking system
  - Player leaderboard design
  - API structure

- **Geometry Dash**: Official game mechanics and community standards

---

## 📞 Contact & Community

**Project Repository**: [To be created on GitHub]
**Discord Server**: [To be created]
**Email**: contact@demonlist-ha-tinh.vn (future)

---

**Version**: 1.0  
**Last Updated**: 2026-12-04  
**Status**: Design Phase ✏️
