# 🎮 Demonlist Hà Tĩnh - Project Documentation

> A regional Geometry Dash demon ranking website for Ha Tinh, Vietnam - Inspired by Pointercrate's design, powered by our own identity.

## 📚 Documentation Overview

This folder contains comprehensive documentation for the Demonlist Hà Tĩnh project. Each document serves a specific purpose:

### 🎯 START HERE: Choose Your Path

**I want to understand the project quickly**  
→ Read **[QUICK_START.md](QUICK_START.md)** (5 min read)

**I want to design the UI/UX**  
→ Read **[UI_UX_DESIGN.md](UI_UX_DESIGN.md)** (page layouts, components, colors)

**I want to implement the backend**  
→ Read **[TECHNICAL_GUIDE.md](TECHNICAL_GUIDE.md)** (code structure, API, database)

**I need the full architecture**  
→ Read **[PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)** (complete overview)

**I need to understand Pointercrate's patterns**  
→ Read **[POINTERCRATE_REFERENCE.md](POINTERCRATE_REFERENCE.md)** (design analysis)

---

## 📋 Document Descriptions

### 1. **QUICK_START.md** (This is your roadmap!)
- **Length**: ~15 min read
- **Contains**: 
  - Project overview
  - Architecture summary
  - Development phases
  - Checklist for getting started
  - Success criteria

**Use this if**: You're new to the project and need an overview

---

### 2. **PROJECT_STRUCTURE.md** (The bible)
- **Length**: ~30 min read
- **Contains**:
  - Complete folder structure
  - Tech stack rationale
  - Database schema (SQL)
  - All features breakdown
  - Deployment options
  - Unique Ha Tinh features

**Use this if**: You need the full technical spec

---

### 3. **UI_UX_DESIGN.md** (Design specifications)
- **Length**: ~20 min read
- **Contains**:
  - Color palette & typography
  - Layout mockups (ASCII art)
  - 6 main page designs:
    - Home page
    - Ranking list
    - Level detail
    - Leaderboard/profiles
    - Admin dashboard
    - Approval forms
  - Component library
  - Responsive design specs
  - Animation specs
  - Dark mode design

**Use this if**: You're building the UI or need design specs

---

### 4. **TECHNICAL_GUIDE.md** (Developer manual)
- **Length**: ~25 min read
- **Contains**:
  - Frontend setup (Next.js)
  - Backend setup (Node.js/Express)
  - Database connection examples
  - Sample SQL queries
  - Google OAuth implementation
  - JWT token management
  - API response formats
  - Testing strategy
  - Performance optimization
  - Monitoring & logging
  - Deployment checklist

**Use this if**: You're writing code

---

### 5. **POINTERCRATE_REFERENCE.md** (Design analysis)
- **Length**: ~20 min read
- **Contains**:
  - Analysis of Pointercrate's structure
  - UI/UX pattern breakdown
  - Layout analysis
  - Technical implementation patterns
  - Security patterns
  - Performance observations
  - Lessons for our project
  - What to keep vs. customize

**Use this if**: You want to understand why we made design decisions

---

## 🏗️ Project at a Glance

```
Demonlist Hà Tĩnh
│
├── Frontend: Next.js React (TypeScript)
│   ├── Pages: Home, Ranking, Leaderboard, Admin, Auth
│   ├── Components: Reusable UI parts
│   └── Styles: TailwindCSS + Dark Mode
│
├── Backend: Node.js/Express (TypeScript)
│   ├── REST API endpoints
│   ├── Google OAuth + JWT auth
│   ├── Admin approval system
│   └── Database queries
│
├── Database: PostgreSQL
│   ├── Players table
│   ├── Levels table
│   ├── Records table
│   └── Admin logs
│
└── Deployment: Docker + Cloud (Vercel/Railway)
```

---

## 🎨 Ha Tinh Branding

### Visual Identity
- **Logo**: Hà Tĩnh + gaming element
- **Primary Color**: Red (#DC3545) - Vietnamese flag inspired
- **Typography**: Clean, modern sans-serif
- **Language**: Vietnamese (primary) + English

### Core Features
✅ View ranked demon levels  
✅ Submit level completions  
✅ Player leaderboard rankings  
✅ Admin approval workflows  
✅ Google OAuth login  
✅ Record verification system  
✅ Points calculation engine  

---

## 🚀 Development Roadmap

| Phase | Timeline | Focus |
|-------|----------|-------|
| **Phase 1: MVP** | 2-3 weeks | Core ranking system |
| **Phase 2: Players** | 2 weeks | Profiles & leaderboard |
| **Phase 3: Admin** | 1-2 weeks | Full admin dashboard |
| **Phase 4: Polish** | 1 week | Performance & launch |

---

## 💻 Tech Stack

| Component | Technology | Why |
|-----------|-----------|-----|
| Frontend | Next.js 14 | SSR, performance, React |
| Styling | TailwindCSS | Utility-first, responsive |
| State | React Query | Perfect for server state |
| Backend | Express.js | Simple, familiar |
| Database | PostgreSQL | Relational, reliable |
| Auth | Google OAuth + JWT | Secure, easy |
| Deploy | Docker + Vercel/Railway | Modern, scalable |

---

## 📱 Key Pages

```
Routes:
/                       Home page
/ranking/               Demon list (paginated)
/ranking/[id]          Level detail
/leaderboard/          Player rankings
/leaderboard/[name]    Player profile
/admin/                Admin dashboard
/auth/login            Google login
```

---

## 🔐 Security Features

✅ Google OAuth 2.0 login  
✅ JWT tokens in HTTP-only cookies  
✅ Role-based access control  
✅ SQL injection prevention  
✅ XSS protection  
✅ Rate limiting  
✅ CORS configuration  

---

## 🌐 Language Support

Currently designed for:
- **Vietnamese** (Primary)
- **English** (Secondary)

Easily extendable to other languages via i18n.

---

## 📊 Database Schema (Summary)

### Players
```
id | username | google_id | email | total_score | rank | banned
```

### Levels
```
id | name | rank | creators[] | verifier_id | points | difficulty | status
```

### Records
```
id | player_id | level_id | verifier_id | video_url | status | points_awarded
```

See [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) for complete schema.

---

## 🎯 Key Design Decisions

### Why These Layouts?
- **Table for Rankings**: Pointercrate proved this works for competitive ranking
- **Card Layout on Mobile**: Natural for touch interfaces
- **Multiple List Categories**: Accommodates different difficulty ranges
- **Verification Workflow**: Ensures quality and trust

### Why This Tech Stack?
- **Next.js**: Best for ranking sites (SSR + static generation)
- **TypeScript**: Catches bugs early, better IDE support
- **PostgreSQL**: Perfect for relational ranking data
- **Google OAuth**: 90% of players already have Google account

---

## 📖 How to Use These Docs

### For Project Managers
1. Read QUICK_START.md for overview
2. Check development phases in PROJECT_STRUCTURE.md
3. Reference success criteria

### For Frontend Developers
1. Read UI_UX_DESIGN.md for page layouts
2. Check TECHNICAL_GUIDE.md for setup
3. Use PROJECT_STRUCTURE.md for component structure

### For Backend Developers
1. Read TECHNICAL_GUIDE.md for database setup
2. Check PROJECT_STRUCTURE.md for API spec
3. Use POINTERCRATE_REFERENCE.md for patterns

### For Designers
1. Read UI_UX_DESIGN.md for complete specs
2. Check POINTERCRATE_REFERENCE.md for inspiration
3. Create Figma mockups based on layouts

### For DevOps Engineers
1. Check TECHNICAL_GUIDE.md deployment section
2. See PROJECT_STRUCTURE.md for tech stack
3. Configure Docker and CI/CD pipelines

---

## ✨ What Makes This Different from Pointercrate?

### Unique Features
🎯 **Regional Focus** - Ha Tinh players only  
🌐 **Vietnamese First** - Native language support  
⚡ **Faster Decisions** - Smaller team, quicker approvals  
🏆 **Local Leaderboard** - Display hometown  
🎮 **Community-Driven** - Player feedback shapes decisions  
📱 **Mobile-First** - Optimized for smartphones  
🌙 **Dark Mode Built-in** - For gaming comfort  

### Our Improvements
- Simplified interface for smaller community
- Faster approval turnaround
- Local cultural branding
- Vietnamese language native support
- Customized scoring for our difficulty curve
- Community spotlight section

---

## 🎓 Learning Path

### New to Web Development?
1. Start: QUICK_START.md (understand what we're building)
2. Design: UI_UX_DESIGN.md (see the interface)
3. Tech: TECHNICAL_GUIDE.md (how to code it)
4. Reference: POINTERCRATE_REFERENCE.md (design patterns)

### Familiar with Web Dev?
1. Architecture: PROJECT_STRUCTURE.md (complete spec)
2. UI: UI_UX_DESIGN.md (page layouts)
3. Code: TECHNICAL_GUIDE.md (implementation details)

### Design-Focused?
1. Quick overview: QUICK_START.md
2. Full design spec: UI_UX_DESIGN.md
3. Reference study: POINTERCRATE_REFERENCE.md

---

## 🔗 External Resources

### Official Sites
- **Pointercrate**: https://pointercrate.com (design reference)
- **Geometry Dash**: https://www.geometrydash.com (community info)

### Technology Docs
- **Next.js**: https://nextjs.org/docs
- **React**: https://react.dev
- **TailwindCSS**: https://tailwindcss.com
- **TypeScript**: https://www.typescriptlang.org
- **PostgreSQL**: https://www.postgresql.org/docs
- **Express.js**: https://expressjs.com

### Design Tools
- **Figma**: https://www.figma.com (design mockups)
- **ColorHunt**: https://colorhunt.co (color palettes)
- **Fonts**: https://fonts.google.com (typography)

---

## 📞 Contributing

When contributing to Demonlist Hà Tĩnh:

1. **Read Relevant Docs** - Understand what you're working on
2. **Follow Design Specs** - Use UI_UX_DESIGN.md as reference
3. **Code to Standards** - Check TECHNICAL_GUIDE.md patterns
4. **Test Everything** - Write tests for new features
5. **Update Docs** - Keep documentation in sync with code

---

## ✅ Project Status

| Component | Status | Notes |
|-----------|--------|-------|
| Documentation | ✅ Complete | All design docs ready |
| Architecture | ✅ Designed | Full tech spec defined |
| UI/UX Specs | ✅ Complete | All page designs documented |
| Database | ✅ Designed | SQL schema ready |
| Project Setup | ⏳ Ready | Awaiting implementation |
| Phase 1 Dev | ⏳ Not Started | Frontend + Backend |
| Phase 2 Dev | 📅 Planned | Player features |
| Phase 3 Dev | 📅 Planned | Admin dashboard |
| Phase 4 Launch | 📅 Planned | Polish & deploy |

---

## 🎯 Next Steps

### To Get Started:
1. ✅ Read **QUICK_START.md** (this is your starting point!)
2. ⏳ Set up development environment
   - Node.js 18+
   - PostgreSQL 14+
   - Git
3. ⏳ Clone/create GitHub repository
4. ⏳ Set up Google OAuth credentials
5. ⏳ Begin Phase 1 implementation

### For Each Role:
- **Frontend Dev**: Read UI_UX_DESIGN.md → TECHNICAL_GUIDE.md
- **Backend Dev**: Read PROJECT_STRUCTURE.md → TECHNICAL_GUIDE.md
- **Designer**: Read UI_UX_DESIGN.md → POINTERCRATE_REFERENCE.md
- **DevOps**: Read TECHNICAL_GUIDE.md (deployment section)

---

## 📝 Document Information

| Attribute | Value |
|-----------|-------|
| Project | Demonlist Hà Tĩnh |
| Version | 1.0 |
| Last Updated | 2026-12-04 |
| Status | Design Phase ✏️ |
| Total Documentation | ~90 pages |
| Implementation Ready | Yes ✅ |

---

## 🙋 FAQ

**Q: Why so many documents?**  
A: Each document serves different audiences. Project managers, designers, and developers each need specific information.

**Q: Do I need to read all of them?**  
A: No. See "How to Use These Docs" section above for your specific role.

**Q: Can I modify the design?**  
A: Absolutely! These are reference specs. Adapt them to your team's needs.

**Q: What if I find an error?**  
A: These docs will be versioned in GitHub. Report issues there.

**Q: Is this production-ready?**  
A: The documentation is complete. The code implementation is not yet started.

---

## 📌 Quick Reference

**Homepage**: `/`  
**Ranking**: `/ranking/`  
**Leaderboard**: `/leaderboard/`  
**Admin Panel**: `/admin/`  
**API**: `https://api.demonlist-ha-tinh.vn` (future)  

**Tech Stack**: Next.js + Express + PostgreSQL  
**Language**: Vietnamese/English  
**Deployment**: Docker + Cloud (Vercel/Railway)  

---

## 🎉 You're Ready!

All documentation is complete. Pick your document based on your role and start building!

**Questions?** Refer to the specific documentation file or create an issue in GitHub.

---

**Happy Building! 🚀**

Demonlist Hà Tĩnh Team

---

**Last Updated**: December 4, 2026  
**Documentation Version**: 1.0  
**Status**: Ready for Implementation ✅
