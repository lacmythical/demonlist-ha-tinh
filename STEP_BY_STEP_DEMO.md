# 🎬 STEP-BY-STEP DEMO GUIDE

## 🗑️ **DEMO 1: Delete Level (Admin)**

### **Step 1: Access Admin Dashboard**
```
URL: https://demonlist-ha-tinh.vercel.app/admin.html
Result: See login requirement
```

### **Step 2: Login**
```
Click "⚙️ Admin" in navbar (or go directly to admin.html)
Google Sign-In popup
Choose account
Redirect to admin dashboard
```

### **Step 3: See Level List with Delete Buttons**
```
Right panel shows:
✅ #1 Hexagon Force (100pts) [🗑️ Xóa]
✅ #2 Deadlocked (80pts)   [🗑️ Xóa]
✅ #3 Stereo Madness (60pts)[🗑️ Xóa]
```

### **Step 4: Click Delete Button**
```
Click: 🗑️ Xóa on Deadlocked
Popup: "⚠️ Bạn chắc chắn muốn xóa 'Deadlocked'?"
Click: Confirm
```

### **Step 5: Auto-Ranking**
```
Backend processes:
1. Delete Deadlocked (#2)
2. Find all levels with rank > 2
3. Update: Stereo Madness #3 → #2
✅ Done!

Success message shows:
"✅ Đã xóa level 'Deadlocked' và cập nhật xếp hạng!"
```

### **Step 6: See Updated List**
```
Result:
✅ #1 Hexagon Force (100pts) [🗑️ Xóa]
✅ #2 Stereo Madness (60pts) [🗑️ Xóa]  ← Moved up from #3
   (Deadlocked gone)
```

---

## 📤 **DEMO 2: Submit Record (Player)**

### **Step 1: Access Submit Record Page**
```
Option A: Click navbar "📤 Submit Record"
Option B: Direct URL: /submit-record.html
Redirect: Login if not logged in
Display: "📤 Submit Record" page
```

### **Step 2: Search Level**
```
Input field: "Tìm Level (ID)"
Type: "hexagon_force"
Click: "🔍 Tìm"
```

### **Step 3: Display Level Info**
```
✅ Shows:
   Name: Hexagon Force
   Author: jdamned
   Rank: #1
   Points: 100 pts
   YouTube Video: (embedded video preview)
```

### **Step 4: Fill Form**
```
① Tiến Độ:
   Slider: 0-100
   Current: 100%
   (Move slider → see progress bar update)
   Real-time display: "100%"
   Progress bar: fills to 100%

② Link Video:
   Input: "https://youtube.com/watch?v=abc123"
   Or: "https://www.bilibili.com/..."
```

### **Step 5: Submit Record**
```
Click: "📤 Gửi Record Chờ Duyệt"
Backend receives:
  {
    player_id: "user_123",
    level_id: "hexagon_force",
    video_url: "https://...",
    progress: 100
  }
Database insert:
  status: PENDING (waiting for admin)
  submitted_at: 2024-12-05 01:35:00
```

### **Step 6: Success**
```
Message: "✅ Record đã được gửi chờ duyệt!"
        "⏳ Record sẽ được gửi chờ admin duyệt."
        "Bạn sẽ được thông báo kết quả."

Form resets:
  - Level info hidden
  - Form hidden
  - Search box cleared
  - Ready for next submission
```

---

## 🎯 Real Workflow Examples

### **Example 1: Admin Workflow**
```
Time: 14:00
Admin logs in → Goes to /admin.html

Sees level list:
#1: Hexagon Force (100) ✅
#2: Deadlocked (80) ✅
#3: Stereo Madness (60) ✅
#4: The Nightmare (45) ✅

Task: "Remove Deadlocked level"

Action: Clicks "🗑️ Xóa" on Deadlocked
Confirm: Yes
Result: Level deleted!

New list:
#1: Hexagon Force (100) ✅
#2: Stereo Madness (60) ← Auto #3→#2
#3: The Nightmare (45)   ← Auto #4→#3

Time: 14:01
Task complete! Rankings maintained.
```

### **Example 2: Player Workflow**
```
Time: 14:30
Player: "Roro" logs in

Goes to: /submit-record.html

Task: "Submit completion of Hexagon Force"

Steps:
1. Type: "hexagon_force"
2. Click: "🔍 Tìm"
3. See: Level info + YouTube video
4. Set: Progress = 100%
5. Paste: Video URL
6. Click: "📤 Gửi"

Result: 
✅ Record submitted!
📊 Status: PENDING
⏳ Waiting for admin approval
📧 Notification: "Roro completed Hexagon Force!"

Time: 14:31
Roro can submit more records or leave page.

Admin notified:
🔔 "New record from Roro on Hexagon Force (100%)"
Admin reviews video → Approves/Rejects
Roro gets notification of result
```

---

## 🎨 UI Preview Text

### **Admin Dashboard (after delete):**
```
┌─────────────────────────────────────────┐
│  ⚙️ Admin Dashboard   [Roro] [Exit]    │
├─────────────────────┬───────────────────┤
│                     │                   │
│  ➕ Thêm Level Mới   │  📊 Danh Sách    │
│                     │                   │
│  [Form...]          │  #1 Hexagon ✅    │
│                     │  🗑️ [Delete]     │
│  [Thêm Level]       │                   │
│                     │  #2 Stereo ✅     │
│                     │  🗑️ [Delete]     │
│                     │                   │
└─────────────────────┴───────────────────┘
```

### **Submit Record Page (after search):**
```
┌─────────────────────────────────────────┐
│  📤 Submit Record        [Roro] [Exit]  │
├─────────────────────────────────────────┤
│                                         │
│  🔍 Search: [hexagon_force] [🔍 Tìm]   │
│                                         │
│  ✅ Level Found!                        │
│  ┌─────────────────────────────────────┐│
│  │ Hexagon Force                       ││
│  │ 👤 jdamned                          ││
│  │ [#1] [100pts]                       ││
│  │ [YouTube Video Preview]             ││
│  └─────────────────────────────────────┘│
│                                         │
│  Tiến Độ: 100% ████████████████████   │
│  Link: [https://youtube.com/...]       │
│                                         │
│  [📤 Gửi Record Chờ Duyệt]              │
│                                         │
└─────────────────────────────────────────┘
```

---

## ⌨️ Keyboard Shortcuts

**On Submit Record Page:**
```
Enter key (in search box) = Click "🔍 Tìm"
Tab = Navigate between fields
100 max = Auto-cap progress at 100%
Ctrl+Enter = Submit form (optional)
```

---

## 🐛 Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| "Delete button not showing" | Make sure logged in as admin |
| "Level not found" | Check level ID spelling (case-sensitive) |
| "Record submit failed" | Verify video URL is valid |
| "Progress stuck at 0" | Refresh page, try again |
| "Delete not working" | Check JWT token not expired (re-login) |

---

## 📞 Testing Checklist

### **Admin - Delete Level:**
- [ ] Can see delete button
- [ ] Confirm dialog appears
- [ ] Level disappears from list
- [ ] Other levels' ranks update
- [ ] Success message shows
- [ ] No errors in console (F12)

### **Player - Submit Record:**
- [ ] Can access /submit-record.html
- [ ] Search by ID works
- [ ] Level info displays correctly
- [ ] YouTube video shows
- [ ] Progress slider works
- [ ] Form validates (URL required)
- [ ] Submit successful
- [ ] Form resets after submit
- [ ] No errors in console (F12)

---

## 🎓 Technical Details

### **Delete Flow:**
```
Client → DELETE /api/admin/levels/hexagon_force
       ← Verify token
       ← Find level
       ← Delete level
       ← Update ranks
       ← Return success
Client ← Parse response
      ← Reload list
      ← Display message
```

### **Submit Flow:**
```
Client → GET /api/levels/hexagon_force (search)
       ← Return level info
Client → Display info + form

Client → POST /api/records
         { player_id, level_id, video_url, progress }
       ← Validate data
       ← Insert into DB
       ← Set status PENDING
       ← Return record
Client ← Display success
      ← Clear form
      ← Ready for next
```

---

## 🚀 Production Checklist

- [x] Code deployed to Vercel (frontend)
- [x] Code deployed to Render (backend)
- [x] Database connected (Supabase)
- [x] JWT tokens working
- [x] CORS enabled
- [x] HTTPS active
- [x] Error handling working
- [x] Responsive design verified
- [x] Mobile/tablet tested
- [x] Form validation working
- [x] Auto-ranking logic verified
- [x] Record PENDING status verified

**Result: ✅ READY FOR PRODUCTION USE**

---

**Last Updated:** 2024-12-05
**Version:** 1.0
**Status:** ✅ COMPLETE
