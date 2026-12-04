# Admin Dashboard - Hướng Dẫn Sử Dụng

## 🎯 Tính Năng

### 1. **Thêm Level Mới**
Admin có thể thêm level mới vào bảng xếp hạng với các thông tin:

- **ID Level** - Định danh duy nhất (không dấu, không khoảng trắng)
  - Ví dụ: `level_001`, `hexagon_force`, `nightmare_gauntlet`
  
- **Tên Level** - Tên hiển thị của level
  - Ví dụ: `Hexagon Force`, `Nightmare Gauntlet`
  
- **Tác Giả** - Người tạo level
  - Ví dụ: `jdamned`, `Neptune`
  
- **Số Điểm** - Điểm độ khó (1-100+)
  - Ví dụ: `50` cho medium difficulty, `85` cho hard
  - **Điểm này tự động xác định thứ hạng level**
  
- **Link YouTube (Embed)** - Video demo/gameplay
  - Ví dụ: `https://www.youtube.com/embed/abc123xyz`

### 2. **Auto-Ranking System**
- Khi thêm level mới, hệ thống **tự động tính toán thứ hạng** dựa vào **số điểm**
- Level có điểm cao nhất = #1
- Thứ hạng các level cũ tự động điều chỉnh nếu cần

### 3. **Danh Sách Level Real-time**
- Hiển thị tất cả level hiện có trên hệ thống
- Sắp xếp theo thứ hạng (#1, #2, #3,...)
- Hiển thị:
  - Tên level
  - Tác giả
  - Status YouTube
  - Thứ hạng (#)
  - Số điểm (pts)

---

## 📱 Cách Truy Cập

### **Trên Production**
1. Vào https://demonlist-ha-tinh.vercel.app/
2. Click **Đăng Nhập** (Google Login)
3. Sau khi đăng nhập, trong navbar sẽ có link **⚙️ Admin**
4. Click để vào Admin Dashboard

### **Trên Local Development**
1. Chạy backend: `npm start` (port 3001)
2. Mở `http://localhost:5500/admin.html` (hoặc local server của bạn)
3. Đăng nhập để truy cập

---

## 🔧 Backend API

### **Endpoint: POST /api/admin/levels**

**Headers:**
```
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

**Request Body:**
```json
{
  "level_id": "hexagon_force",
  "name": "Hexagon Force",
  "author": "jdamned",
  "points": 50,
  "youtube_url": "https://www.youtube.com/embed/dQw4w9WgXcQ"
}
```

**Response (Success 201):**
```json
{
  "id": "hexagon_force",
  "name": "Hexagon Force",
  "author": "jdamned",
  "points": 50,
  "rank": 1,
  "youtube_url": "https://www.youtube.com/embed/dQw4w9WgXcQ",
  "status": "APPROVED",
  "created_at": "2024-12-05T10:30:00Z"
}
```

**Response (Error 400):**
```json
{
  "error": "Missing required fields: name, author, youtube_url, points, level_id"
}
```

---

## 🚀 Auto-Ranking Logic

### **Quy Tắc**
1. Khi thêm level mới với X điểm
2. Hệ thống đếm số level có điểm > X
3. Thứ hạng = (số level cao hơn) + 1
4. Tất cả level từ thứ hạng mới trở xuống tự động tăng rank lên 1

### **Ví Dụ**
Giả sử hiện có:
- Level A: 100 điểm, #1
- Level B: 80 điểm, #2
- Level C: 60 điểm, #3

Thêm Level D: 70 điểm
→ Hệ thống tính: có 2 level > 70 (A: 100, B: 80)
→ Level D = #3
→ Level C (cũ #3) → #4

**Kết quả:**
- Level A: 100 điểm, #1
- Level B: 80 điểm, #2
- Level D: 70 điểm, #3 ✨ (vừa thêm)
- Level C: 60 điểm, #4

---

## ✅ Validation

Form sẽ kiểm tra:
- ✅ Tất cả trường bắt buộc (*)
- ✅ Level ID là valid (không dấu, không khoảng trắng)
- ✅ Số Điểm là số dương
- ✅ YouTube URL hợp lệ
- ✅ Hiển thị lỗi nếu API trả về lỗi

---

## 📊 Database Schema

**Bảng: levels**
```sql
CREATE TABLE levels (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  author TEXT,
  youtube_url TEXT,
  points INTEGER,
  rank INTEGER,
  status TEXT DEFAULT 'APPROVED',
  created_at TIMESTAMP,
  updated_at TIMESTAMP
);
```

---

## 🔒 Security

- Chỉ **admin được phép** truy cập endpoint `/api/admin/levels`
- JWT Token được kiểm tra thông qua middleware `verifyToken`
- Mỗi request phải có header `Authorization: Bearer <TOKEN>`

---

## 📌 Lưu Ý

1. **Level ID là unique** - Không thể thêm 2 level cùng ID
2. **Thứ hạng tự động** - Không nhập thủ công
3. **YouTube URL** - Phải là dạng embed (`/embed/` chứ không phải `/watch?v=`)
4. **Điểm càng cao → Thứ hạng càng tốt** (#1 là điểm cao nhất)

---

## 🎓 Ví Dụ Thực Tế

### **Thêm 1 level mới**

**Form:**
```
ID Level: golden_conquest
Tên Level: Golden Conquest
Tác Giả: Roro
Số Điểm: 72
YouTube: https://www.youtube.com/embed/H8kpA1k0p2o
```

**Kết quả:**
```
✅ Thêm level "Golden Conquest" thành công! Xếp hạng: #2
```

**Danh sách cập nhật:**
- #1: Hexagon Force (100pts) - jdamned
- #2: Golden Conquest (72pts) - Roro ✨
- #3: Deadlocked (68pts) - Cyclic
- #4: Stereo Madness (50pts) - RobTop

---

## 🐛 Troubleshooting

| Lỗi | Nguyên Nhân | Giải Pháp |
|-----|-----------|----------|
| "Lỗi: Missing required fields" | Thiếu trường nào đó | Điền đầy đủ tất cả trường (*) |
| "Lỗi: Failed to create level" | Backend lỗi | Kiểm tra Render logs, JWT token |
| "401 Unauthorized" | Token hết hạn | Đăng xuất rồi đăng nhập lại |
| Danh sách không cập nhật | Bug tải | Refresh trang (F5) |

---

## 📞 Support

Nếu gặp sự cố:
1. Kiểm tra console browser (F12)
2. Kiểm tra Render backend logs
3. Đảm bảo đã đăng nhập
4. Thử refresh trang

---

**Last Updated:** 2024-12-05
**Version:** 1.0
