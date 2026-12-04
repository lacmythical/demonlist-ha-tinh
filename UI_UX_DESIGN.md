# Demonlist Hà Tĩnh - UI/UX Design Guide

## 🎨 Design System Overview

### Visual Hierarchy
Based on Pointercrate's proven design patterns with Ha Tinh branding:

#### 1. HOME PAGE
```
┌─────────────────────────────────────────┐
│  HEADER: Logo | Nav Menu | Auth Button  │
├─────────────────────────────────────────┤
│                                         │
│  HERO SECTION                           │
│  "Demonlist Hà Tĩnh"                    │
│  "Những Mạo Hiểm Khó Nhất"              │
│  [Enter Ranking Button]                 │
│                                         │
├─────────────────────────────────────────┤
│  FEATURED SECTION                       │
│  ┌─────────┬─────────┬─────────┐        │
│  │ Top 10  │  Stats  │ Records │        │
│  │ Demons  │ Viewer  │  Info   │        │
│  └─────────┴─────────┴─────────┘        │
├─────────────────────────────────────────┤
│  RECENT ACTIVITY / CHANGELOG             │
│  - Level X approved                     │
│  - Player Y reached rank Z              │
│  - Record W verified                    │
├─────────────────────────────────────────┤
│  FOOTER: Links | Social | Credits       │
└─────────────────────────────────────────┘
```

#### 2. RANKING PAGE (Main Feature)
```
┌─────────────────────────────────────────┐
│  HEADER & NAVIGATION                    │
├─────────────────────────────────────────┤
│  [Main List] [Extended] [Legacy] [Rated+]│
├─────────────────────────────────────────┤
│  SEARCH & FILTER BAR                    │
│  [Search] [Filter by Creator] [Sort]    │
├─────────────────────────────────────────┤
│  RANKING TABLE                          │
│                                         │
│  Rank │ Name         │ Creator│Ver│Pts  │
│  ─────┼──────────────┼────────┼───┼─────│
│   #1  │ GRIEF        │ Gren...│[CD]│100 │
│   #2  │ NIGHTMARE    │ Jax... │[CD]│95  │
│   #3  │ BLOODBATH    │ Mas... │[CD]│90  │
│  ... (20 per page)                      │
│                                         │
│  [< Prev] [1 2 3 ... N] [Next >]        │
│                                         │
│  PAGINATION or INFINITE SCROLL          │
├─────────────────────────────────────────┤
│  FOOTER                                 │
└─────────────────────────────────────────┘
```

#### 3. LEVEL DETAIL PAGE
```
┌─────────────────────────────────────────┐
│  HEADER & NAV                           │
├─────────────────────────────────────────┤
│                                         │
│  RANK & TITLE SECTION (Center)          │
│  #1 │  GRIEF  │  >                      │
│                                         │
│  by GrenadeofTacos & more               │
│  Published by icedcave                  │
│  Verified by [TCD] Doggie               │
│  "The End."                             │
│                                         │
├─────────────────────────────────────────┤
│  VIDEO SECTION                          │
│  ┌─────────────────────────────────┐    │
│  │                                 │    │
│  │   YouTube Video Embed           │    │
│  │   (Walkthrough/FC Video)        │    │
│  │                                 │    │
│  └─────────────────────────────────┘    │
├─────────────────────────────────────────┤
│  INFO CARDS (3 Column Grid)             │
│  ┌──────────┬──────────┬──────────┐    │
│  │ Rank: 1  │Position: │ Points:  │    │
│  │          │ #1       │ 100 pts  │    │
│  ├──────────┼──────────┼──────────┤    │
│  │ Verifier │Records:  │Modified: │    │
│  │ [CD]...  │ 150      │ 2 hrs    │    │
│  └──────────┴──────────┴──────────┘    │
├─────────────────────────────────────────┤
│  RECORDS TABLE                          │
│  Player │ Verifier │ Date │ Status │    │
│  ────────────────────────────────────│    │
│  [Players who completed]                │
├─────────────────────────────────────────┤
│  SUBMIT RECORD BUTTON (if logged in)    │
│  FOOTER                                 │
└─────────────────────────────────────────┘
```

#### 4. LEADERBOARD / PLAYER PROFILE
```
┌─────────────────────────────────────────┐
│  HEADER & NAV                           │
├─────────────────────────────────────────┤
│  LEADERBOARD TABLE OR PLAYER PROFILE    │
│                                         │
│  TABLE VIEW:                            │
│  Rank│ Player │ Points │ Records│Nation│
│  ─────────────────────────────────────│
│   1  │ Player A│ 1500  │  50   │ 🇻🇳   │
│   2  │ Player B│ 1400  │  48   │ 🇻🇳   │
│   3  │ Player C│ 1300  │  47   │ 🇺🇸   │
│                                         │
│  PAGINATION                             │
│                                         │
├─────────────────────────────────────────┤
│  PLAYER DETAIL VIEW (if single player)  │
│  ┌─────────────────────────────────┐    │
│  │ [Avatar] Player Name       Rank │    │
│  │ 🇻🇳 Hà Tĩnh, Vietnam              │    │
│  │                                 │    │
│  │ Total Points: 1500 | #1 Rank   │    │
│  │ Completed: 50 | Verified: 5    │    │
│  │                                 │    │
│  │ [Edit Profile] [Follow/Unfollow]│    │
│  └─────────────────────────────────┘    │
│                                         │
│  RECORDS SECTION                        │
│  Level │ Points │ Date │ Verifier       │
│  ──────────────────────────────────────│
│  GRIEF │ 100    │ ...  │ [CD] Doggie   │
│                                         │
│  FOOTER                                 │
└─────────────────────────────────────────┘
```

#### 5. ADMIN DASHBOARD
```
┌─────────────────────────────────────────┐
│  HEADER │ Admin Panel │ [Logout]        │
├─────────────────────────────────────────┤
│  SIDEBAR NAVIGATION                     │
│  ├─ Dashboard (📊)                      │
│  ├─ Levels (📋)                         │
│  │  ├─ Pending Approvals                │
│  │  ├─ Manage Levels                    │
│  │  └─ Edit Rankings                    │
│  ├─ Records (✓)                         │
│  │  ├─ Pending Verification             │
│  │  └─ Verify Records                   │
│  ├─ Players (👥)                        │
│  │  ├─ User Management                  │
│  │  ├─ Ban/Unban Players                │
│  │  └─ Verify Creators/Verifiers        │
│  ├─ Settings (⚙️)                       │
│  └─ Logs (📝)                           │
├─────────────────────────────────────────┤
│  MAIN CONTENT AREA                      │
│                                         │
│  DASHBOARD (default):                   │
│  ┌────────┬────────┬────────┬────────┐  │
│  │ Total  │ Total  │Pending │Pending │  │
│  │ Levels │ Players│Approvals│Records│  │
│  │  150   │ 5000   │  12    │  34   │  │
│  └────────┴────────┴────────┴────────┘  │
│                                         │
│  QUICK ACTIONS:                         │
│  ┌─────────────────────────────────┐   │
│  │ Pending Level Approvals (12)    │   │
│  │ ├─ Level A: [Approve][Reject]  │   │
│  │ ├─ Level B: [Approve][Reject]  │   │
│  │ └─ ...                          │   │
│  └─────────────────────────────────┘   │
│                                         │
│  ACTIVITY LOG:                          │
│  - User X approved Level Y (2 hrs ago)  │
│  - Record Z verified (1 hr ago)         │
│                                         │
│  FOOTER                                 │
└─────────────────────────────────────────┘
```

#### 6. ADMIN APPROVAL FORM (Level or Record)
```
┌─────────────────────────────────────────┐
│  REVIEW: [Level Name] / [Player Record] │
├─────────────────────────────────────────┤
│                                         │
│  ITEM DETAILS:                          │
│  ├─ Title: ___________                 │
│  ├─ Creator/Player: ___________        │
│  ├─ Verifier/Submitter: ___________   │
│  ├─ Points: ___________                │
│  └─ Difficulty: [Slider: 1 ---- 10]   │
│                                         │
│  PREVIEW / VIDEO:                       │
│  ┌─────────────────────────────────┐   │
│  │  YouTube Video Preview          │   │
│  │  [Play]                         │   │
│  └─────────────────────────────────┘   │
│                                         │
│  NOTES:                                 │
│  ┌─────────────────────────────────┐   │
│  │ Additional notes or concerns    │   │
│  │ from review                     │   │
│  └─────────────────────────────────┘   │
│                                         │
│  REJECTION REASON (if reject):          │
│  ┌─────────────────────────────────┐   │
│  │ [Dropdown] Select reason...     │   │
│  │ Invalid Video                   │   │
│  │ Unclear Verification            │   │
│  │ Quality Issues                  │   │
│  │ Other                           │   │
│  └─────────────────────────────────┘   │
│  ┌─────────────────────────────────┐   │
│  │ Additional rejection message    │   │
│  │ (send to creator)               │   │
│  └─────────────────────────────────┘   │
│                                         │
│  ACTION BUTTONS:                        │
│  [< Back] [Reject] [Approve]            │
│                                         │
│  FOOTER                                 │
└─────────────────────────────────────────┘
```

---

## 🎯 Key Design Principles

### 1. Clarity & Hierarchy
- Large, bold level names
- Clear rank numbers
- Distinct creator/verifier roles
- Color-coded status badges

### 2. Fast Information Scanning
- Table layouts for desktop
- Card layouts for mobile
- Visual grouping with spacing
- Icons for quick recognition

### 3. Pointercrate-Inspired Elements
- Clean, minimal aesthetic
- Dark mode support
- Responsive grid layouts
- Smooth hover transitions

### 4. Ha Tinh Customization
- Red accent color (#DC3545)
- Vietnamese language support
- Local player highlighting
- Regional badge/flag display

---

## 🎪 Component Library

### Standard Components
```
Buttons:
- Primary: Solid red background
- Secondary: Outline style
- Danger: Red for destructive
- Link: Text only

Cards:
- Level Card: Rank + Title + Info
- Player Card: Avatar + Stats
- Record Card: Video + Status
- Stat Card: Single metric

Tables:
- Ranking Table: Sortable, paginated
- Record Table: Status indicators
- Admin Table: Bulk actions

Forms:
- Text Input: Search, filter
- Dropdown: Sorting, filtering
- Text Area: Comments, notes
- File Upload: Video submission

Navigation:
- Main Nav: Logo + Menu + Auth
- Breadcrumbs: Page location
- Pagination: Next/Previous
- Tabs: List categories

Badges/Labels:
- Status: Pending, Approved, Rejected
- Role: Creator, Verifier, Admin
- Rank: Top 10, Rising Star, etc.
- Difficulty: 1-10 scale
```

---

## 📐 Responsive Breakpoints

### Mobile-First (< 640px)
- Single column layout
- Full-width cards
- Collapsible navigation
- Stacked forms
- Touch-friendly buttons (48px)

### Tablet (640px - 1024px)
- 2-column grid
- Condensed tables
- Sidebar navigation (collapsible)
- Optimized spacing

### Desktop (> 1024px)
- Full multi-column layouts
- Side-by-side comparison
- Fixed navigation
- Optimal information density

---

## 🌙 Dark Mode

### Color Scheme
```
Light Mode:
- Background: #ffffff
- Text: #212529
- Cards: #f8f9fa

Dark Mode:
- Background: #1a1a2e
- Text: #e0e0e0
- Cards: #252d48

Accents (Both modes):
- Primary: #DC3545
- Success: #28a745
- Warning: #ffc107
- Error: #dc3545
```

---

## ✨ Micro-interactions

### Hover Effects
- Level cards: Slight lift + shadow
- Buttons: Color transition
- Links: Underline animation
- Rankings: Highlight row

### Loading States
- Skeleton screens for tables
- Spinner for async operations
- Progress bar for uploads

### Feedback
- Toast notifications (success/error)
- Confirmation dialogs
- Validation error messages
- Loading indicators

---

## 📱 Mobile Navigation

```
TOP NAVIGATION BAR:
┌─────────────────────────────┐
│ ☰  Logo  [Icon]             │  (Hamburger menu)
└─────────────────────────────┘

DRAWER MENU (when ☰ clicked):
┌────────────────────┐
│ ✕                  │
├────────────────────┤
│ Home               │
│ Ranking            │
│ Leaderboard        │
│ My Profile         │
│ Admin (if admin)   │
│ Settings           │
│ Logout             │
├────────────────────┤
│ 🇻🇳 Hà Tĩnh Demonlist│
└────────────────────┘
```

---

## 🎬 Animation Specifications

### Page Transitions
- Fade in/out: 200ms
- Slide up/down: 300ms
- Easing: ease-in-out

### Interactive Elements
- Button press: 150ms
- Hover effect: 200ms
- Menu open/close: 250ms

### Loading Animations
- Spinner rotation: 2s infinite
- Skeleton loading: Shimmer effect
- Progress bar: Smooth fill

---

## 📊 Data Visualization

### Charts (Optional)
- Player rank trend: Line chart
- Level difficulty distribution: Histogram
- Activity timeline: Bar chart
- Leaderboard changes: Heatmap

### Visual Indicators
- Rank badges: Gold (#FDB913) for top 10
- Status colors: Green (approved), Red (rejected), Gray (pending)
- Difficulty bars: Color gradient based on 1-10 scale

---

**Design Guide Version**: 1.0  
**Last Updated**: 2026-12-04  
**Compatible with**: Figma, Adobe XD, Sketch
