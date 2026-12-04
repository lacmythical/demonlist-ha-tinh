# 🎯 Admin Dashboard - Quick Reference

## 🌐 Access Point
```
https://demonlist-ha-tinh.vercel.app/admin.html
(Click ⚙️ Admin in navbar after login)
```

## 📋 Form Fields

| Field | Type | Required | Example |
|-------|------|----------|---------|
| ID Level | Text | ✅ | `hexagon_force` |
| Tên Level | Text | ✅ | `Hexagon Force` |
| Tác Giả | Text | ✅ | `jdamned` |
| Số Điểm | Number | ✅ | `100` |
| YouTube | URL | ✅ | `https://www.youtube.com/embed/...` |

## 🏆 Auto-Ranking Algorithm

```
Input: points = 75

SELECT COUNT(*) FROM levels WHERE points > 75
→ Result: 2 levels have higher points
→ New Rank = 2 + 1 = #3

UPDATE levels SET rank = rank + 1 
WHERE rank >= 3
(All levels from rank 3+ move down by 1)
```

## 🎨 Admin Dashboard UI

```
┌─────────────────────────────────────────────┐
│  ⚙️ Admin Dashboard          [Username] [Exit] │
├──────────────────────┬──────────────────────┤
│                      │                      │
│  ➕ Thêm Level Mới   │  📊 Danh Sách Levels │
│                      │                      │
│  [ID Level ____]     │  #1 Hexagon Force    │
│  [Tên _________]     │  #2 Deadlocked       │
│  [Tác Giả ____]      │  #3 Stereo Madness   │
│  [Điểm _______]      │                      │
│  [YouTube ____]      │  ... (more levels)   │
│                      │                      │
│  [Thêm Level]        │                      │
│                      │                      │
└──────────────────────┴──────────────────────┘
```

## 🔄 Data Flow

```
User fills form
     ↓
Click "Thêm Level"
     ↓
Form validation
     ↓
POST /api/admin/levels
(with JWT token)
     ↓
Backend:
  1. Count levels with higher points
  2. Calculate new rank
  3. Update existing levels' rank
  4. Insert new level
     ↓
Return success + rank number
     ↓
Display success message
Reload level list
     ↓
Clear form
```

## ✅ Validation Checklist

Before form submission:
- [x] All fields filled
- [x] Level ID is valid (no spaces, no special chars)
- [x] Points is a positive number
- [x] YouTube URL contains "youtube.com"
- [x] No duplicate Level ID in database

## 🚨 Error Handling

| Error | Cause | Fix |
|-------|-------|-----|
| "Missing required fields" | Empty field | Fill all fields (*) |
| "Failed to create level" | Backend error | Check Render logs |
| "No token provided" | Not logged in | Login again |
| "Invalid status" | Bad data | Refresh & retry |

## 💡 Tips

1. **Level ID** - Use lowercase, no spaces
   - ✅ Good: `hexagon_force`, `deadlocked`
   - ❌ Bad: `Hexagon Force`, `Hexagon-Force`

2. **Points** - Higher = Better rank
   - 100 = Hardest (#1)
   - 1 = Easiest (last)

3. **YouTube URL** - Must be embed format
   - ✅ Good: `https://www.youtube.com/embed/dQw4w9WgXcQ`
   - ❌ Bad: `https://youtube.com/watch?v=dQw4w9WgXcQ`

4. **Real-time Updates** - List refreshes automatically

## 📱 Responsive Design

✅ Works on:
- Desktop (1200px+)
- Tablet (768px+)
- Mobile (320px+)

Grid layout adapts automatically

## 🔐 Security

- JWT token required
- 7-day token expiration
- Google OAuth integration
- Token stored in localStorage
- Sent as Bearer token in Authorization header

## 📊 Example Workflow

### Step 1: Add Level
```
Form Input:
  ID: golden_conquest
  Name: Golden Conquest
  Author: Roro
  Points: 72
  YouTube: https://www.youtube.com/embed/xyz123
```

### Step 2: System Processes
```
Check: 2 levels have points > 72
  → Hexagon Force (100)
  → Deadlocked (80)
Rank = 2 + 1 = #3
Update: Stereo Madness #3→#4, etc.
Insert: golden_conquest #3
```

### Step 3: Result
```
Success! ✅ "Golden Conquest" at rank #3
Level list updates:
  #1: Hexagon Force (100)
  #2: Deadlocked (80)
  #3: Golden Conquest (72) ← NEW
  #4: Stereo Madness (60)
```

## 🧪 Test Command

```bash
node test-admin-api.js
```

Requires JWT token (get from browser console):
```javascript
localStorage.getItem('auth_token')
```

## 📞 Quick Support

| Issue | Solution |
|-------|----------|
| Can't see Admin link | Login first |
| Form won't submit | Check all fields filled |
| List not updating | Refresh page (F5) |
| Token expired | Logout & login again |
| Backend error | Check Render logs |

---

**Version:** 1.0
**Status:** ✅ Production Ready
**Last Updated:** 2024-12-05
