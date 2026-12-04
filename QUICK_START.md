# Demonlist Hà Tĩnh - Quick Start Guide

## 📚 Documentation Index

This project has comprehensive documentation organized into several guides:

1. **PROJECT_STRUCTURE.md** - Overall architecture, features, and phases
2. **UI_UX_DESIGN.md** - Interface design, layouts, and component specifications
3. **TECHNICAL_GUIDE.md** - Implementation details, code structure, and setup
4. **POINTERCRATE_REFERENCE.md** - Design patterns learned from Pointercrate

---

## 🎯 Key Design Decisions

### Based on Pointercrate's Success

#### 1. **Clear Visual Hierarchy**
- Large level names and ranks
- Color-coded status indicators
- Consistent typography scale
- Whitespace for readability

#### 2. **Table-Based Ranking Display**
```
Rank | Level Name | Creator | Verifier | Points
─────┼────────────┼─────────┼──────────┼────────
#1   | GRIEF      | Gren... | [CD]...  | 100
#2   | NIGHTMARE  | Jax...  | [CD]...  | 95
```
This is proven to work well for displaying competitive rankings.

#### 3. **Modular Component Design**
- Reusable level cards
- Flexible leaderboard tables
- Pluggable admin forms
- Responsive layouts

#### 4. **API-Driven Architecture**
- Frontend independently fetches data
- Multiple frontends can use same API
- Easy to add mobile app later
- Clear separation of concerns

---

## 🏗️ Project Architecture Overview

```
Demonlist Hà Tĩnh
│
├── Frontend (Next.js React)
│   ├── Pages: Home, Ranking, Leaderboard, Admin, Auth
│   ├── Components: Reusable UI parts
│   ├── Hooks: Data fetching, auth state
│   └── TypeScript for type safety
│
├── Backend (Node.js/Express)
│   ├── REST API endpoints
│   ├── Database queries
│   ├── Authentication (Google OAuth + JWT)
│   ├── Admin operations
│   └── Business logic
│
├── Database (PostgreSQL)
│   ├── Players/Users table
│   ├── Levels/Demons table
│   ├── Records/Completions table
│   ├── Admin logs
│   └── Historical data
│
└── Deployment (Docker + Cloud)
    ├── Frontend: Vercel or similar
    ├── Backend: Railway, Heroku, or VPS
    └── Database: Managed PostgreSQL
```

---

## 🎨 Ha Tinh Identity Elements

### Visual Branding
- **Logo**: "Hà Tĩnh" text with demon/gaming element
- **Primary Color**: Red (#DC3545) - Vietnamese flag inspired
- **Secondary**: Navy blue (#1a1a2e) for professional look
- **Accent**: Gold (#FDB913) for elite rankings

### Regional Features
- Vietnamese language support
- Display player hometown
- Local events section
- Regional leaderboard filters
- Ha Tinh community spotlight

### Distinction from Pointercrate
- Smaller, local focus (not global)
- Faster decision-making
- Community-driven curation
- Tailored difficulty curve
- Vietnamese community emphasis

---

## 📋 Essential Features

### For Players
- ✅ View ranked demon levels
- ✅ Submit level completions/records
- ✅ Build player profile with achievements
- ✅ See leaderboard rankings
- ✅ Login via Google OAuth
- ✅ Follow other players (optional)

### For Creators/Verifiers
- ✅ Submit new levels for ranking
- ✅ Request verifications
- ✅ Verify player records
- ✅ Publish levels to list

### For Admins
- ✅ Approve/reject level submissions
- ✅ Verify player records
- ✅ Manage level rankings and points
- ✅ User management (ban/unban)
- ✅ View admin logs and analytics

---

## 🚀 Development Phases

### Phase 1: MVP (Core System)
**Timeline: 2-3 weeks**
- Database schema & setup
- Basic frontend pages (home, ranking list)
- Backend API (levels, players, auth)
- Google OAuth login
- Simple admin approval form
- Deploy to cloud

### Phase 2: Player Features
**Timeline: 2 weeks**
- Player profiles & leaderboard
- Record submission system
- Points calculation engine
- Player search & filtering

### Phase 3: Admin Dashboard
**Timeline: 1-2 weeks**
- Full admin panel
- Level approval workflow
- Record verification interface
- User management system
- Analytics dashboard

### Phase 4: Polish & Launch
**Timeline: 1 week**
- Performance optimization
- Mobile responsiveness
- SEO improvements
- i18n (Vietnamese/English)
- Dark mode
- Public launch

---

## 💻 Tech Stack Summary

| Layer | Technology | Reason |
|-------|-----------|--------|
| Frontend | Next.js 14 | SSR, performance, React ecosystem |
| Styling | TailwindCSS | Utility-first, responsive design |
| State Mgmt | React Query | Perfect for server state management |
| Backend | Node.js/Express | JavaScript full-stack, familiar |
| Database | PostgreSQL | Relational data, reliability |
| Auth | Google OAuth + JWT | Secure, easy login |
| Deployment | Docker + Vercel/Railway | Modern, scalable, easy CI/CD |

---

## 📱 Key Pages & Routes

```
Frontend Routes:
/                           - Home page (hero + featured)
/ranking/                   - Main demon list (paginated/infinite)
/ranking/[id]              - Level detail page
/leaderboard/              - Player rankings
/leaderboard/[playerName]  - Individual player profile
/auth/login                - Login page (Google)
/admin/                    - Admin dashboard (stats)
/admin/levels              - Level approval manager
/admin/records             - Record verification
/admin/players             - User management

API Routes:
GET  /api/levels           - Get levels (filtered, paginated)
GET  /api/levels/[id]      - Get level details
GET  /api/players          - Get leaderboard
GET  /api/players/[id]     - Get player profile
POST /api/records          - Submit record
POST /api/admin/approve    - Approve level/record
POST /api/auth/google      - Google OAuth
```

---

## 🔐 Security Considerations

### Frontend
- Secure HTTP-only JWT cookies
- CSRF protection with tokens
- Input validation on all forms
- XSS prevention (React escaping)

### Backend
- Validate all inputs server-side
- Rate limiting per IP
- SQL parameterization (prevent injection)
- API key/secret management
- CORS configuration

### Database
- Password hashing (bcryptjs)
- Principle of least privilege
- Regular backups
- Encrypted connections

---

## 📊 Database Schema Overview

### Players Table
```
id | username | google_id | email | total_score | rank | banned | created_at
```

### Levels Table
```
id | name | rank | creators[] | verifier_id | points | difficulty | status | published_at
```

### Records Table
```
id | player_id | level_id | verifier_id | video_url | status | points_awarded | completed_at
```

---

## 🎯 Content Strategies

### Level Ranking Methodology
1. Creator difficulty rating (1-10)
2. Player completion percentage
3. Historical verification difficulty
4. Regional player performance data
5. Points adjusted periodically

### Player Points System
- Sum of all verified record points
- Bonus for rare/hard completions
- Penalties for time-based rankings only
- Monthly/seasonal leaderboards (optional)

---

## 🌐 Internationalization (i18n)

### Language Support
- Vietnamese (Tiếng Việt) - Primary
- English - Secondary
- Ready for other languages

### Implementation
```typescript
// Use next-i18next or similar
import { useTranslation } from 'next-i18next';

export function Component() {
  const { t } = useTranslation('common');
  return <h1>{t('level.title')}</h1>;
}
```

### Translation Keys Structure
```
common/
├── en.json
├── vi.json

ranking/
├── en.json
├── vi.json

admin/
├── en.json
├── vi.json
```

---

## 🧪 Testing Approach

### Frontend Testing
- Unit tests for components
- Integration tests for pages
- E2E tests for user flows
- Coverage target: > 80%

### Backend Testing
- Unit tests for controllers
- Integration tests for APIs
- Database migrations testing
- Coverage target: > 85%

### Manual Testing
- Cross-browser testing
- Mobile responsiveness
- Load testing (many concurrent users)
- Security penetration testing

---

## 📈 Growth Roadmap (Post-Launch)

### Month 1-2: Stabilization
- Bug fixes and performance
- Community feedback integration
- Regional marketing

### Month 2-3: Features
- Social features (comments, follows)
- Streaming integration (Twitch)
- Mobile app (React Native)
- YouTube shorts/TikTok integration

### Month 3-6: Community
- Tournaments & competitions
- Achievement badges
- Sponsorship opportunities
- Content creator program

### 6+ Months: Scaling
- Multi-game support
- International regions
- Marketplace/cosmetics (fun/optional)
- Pro player support

---

## 📞 Getting Started Checklist

- [ ] Review all documentation files
- [ ] Set up development environment (Node.js, PostgreSQL)
- [ ] Clone/create repository on GitHub
- [ ] Set up Google OAuth credentials
- [ ] Create database locally
- [ ] Install dependencies (frontend + backend)
- [ ] Create .env.local files
- [ ] Run database migrations
- [ ] Start dev servers
- [ ] Begin Phase 1 development

---

## 🎓 Key Concepts

### Why Pointercrate's Design Works
1. **Simplicity** - Focus on what matters (rankings)
2. **Performance** - Fast loading even with thousands of players
3. **Clarity** - No confusion about ranks or standings
4. **Extensibility** - Easy to add new features

### Our Improvements Over Generic Leaderboard
1. **Regional Identity** - Ha Tinh branding
2. **Vietnamese Language** - Native support
3. **Community Focus** - Local player highlighting
4. **Custom Scoring** - Tailored to our difficulty curve
5. **Faster Approvals** - Smaller team = quicker decisions

---

## 📚 Learning Resources

### For Frontend Development
- Next.js Documentation: https://nextjs.org/docs
- React Documentation: https://react.dev
- TailwindCSS: https://tailwindcss.com
- TypeScript: https://www.typescriptlang.org

### For Backend Development
- Express.js: https://expressjs.com
- PostgreSQL: https://www.postgresql.org/docs
- JWT: https://jwt.io
- OAuth 2.0: https://tools.ietf.org/html/rfc6749

### For Design
- Pointercrate: https://pointercrate.com
- Figma: https://www.figma.com
- Design System Tokens: https://www.designtokens.org

---

## ✅ Success Criteria

### MVP Launch (Phase 1)
- ✅ All core pages working
- ✅ Login/logout functional
- ✅ At least 10 test levels in ranking
- ✅ < 2s page load time
- ✅ Mobile responsive

### Full Feature Release (Phase 2-3)
- ✅ 100+ levels in ranking
- ✅ 1000+ registered players
- ✅ Admin approval system working
- ✅ Community-driven content
- ✅ < 100ms API response time

### Launch Ready (Phase 4)
- ✅ All documentation complete
- ✅ Zero critical bugs
- ✅ Community guidelines established
- ✅ Marketing materials ready
- ✅ Support channel active

---

**Document Version**: 1.0  
**Last Updated**: 2026-12-04  
**Status**: Design & Planning Phase ✏️

For questions or clarifications, refer to the specific guide:
- Architecture → PROJECT_STRUCTURE.md
- UI/UX → UI_UX_DESIGN.md
- Code → TECHNICAL_GUIDE.md
- Design Reference → Study Pointercrate screenshots
