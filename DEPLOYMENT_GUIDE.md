# 🚀 Deployment Guide - Demonlist Hà Tĩnh

## Chuẩn Bị

### 1️⃣ Tạo GitHub Account
- Truy cập: https://github.com/signup
- Đăng ký tài khoản

### 2️⃣ Tạo GitHub Repositories

**Repository 1: Frontend (Vercel)**
- Tên: `demonlist-ha-tinh-frontend`
- Mô tả: Demonlist Hà Tĩnh - Frontend
- Công khai (Public)
- Files: `index.html`, `ranking.html`, `leaderboard.html`, `vercel.json`

**Repository 2: Backend (Railway)**
- Tên: `demonlist-ha-tinh-backend`
- Mô tả: Demonlist Hà Tĩnh - Backend API
- Công khai (Public)
- Files: `server.js`, `package.json`, `Procfile`, `railway.json`, `.env.example`

---

## 🎯 Deploy Frontend (Vercel)

### Bước 1: Push Frontend to GitHub

```bash
# Tạo folder frontend riêng
mkdir frontend
cd frontend

# Copy files
cp index.html ranking.html leaderboard.html vercel.json ./

# Git setup
git init
git config user.name "Your Name"
git config user.email "your@email.com"
git add .
git commit -m "Initial commit: Frontend files"

# Add remote (thay YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/demonlist-ha-tinh-frontend.git
git branch -M main
git push -u origin main
```

### Bước 2: Deploy to Vercel

1. Truy cập: https://vercel.com/new
2. Đăng nhập với GitHub account
3. Chọn repository: `demonlist-ha-tinh-frontend`
4. Framework: Chọn "Other"
5. Deploy!

✅ Vercel sẽ tự động deploy khi bạn push code

**Vercel URL sẽ là**: `https://demonlist-ha-tinh-frontend.vercel.app`

---

## 🚂 Deploy Backend (Railway)

### Bước 1: Push Backend to GitHub

```bash
# Tạo folder backend riêng
mkdir backend
cd backend

# Copy files
cp server.js package.json Procfile railway.json .env.example ./

# Git setup
git init
git config user.name "Your Name"
git config user.email "your@email.com"
git add .
git commit -m "Initial commit: Backend API"

# Add remote (thay YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/demonlist-ha-tinh-backend.git
git branch -M main
git push -u origin main
```

### Bước 2: Deploy to Railway

1. Truy cập: https://railway.app
2. Đăng nhập / Đăng ký (dùng GitHub)
3. Click "Create New Project"
4. Chọn "Deploy from GitHub repo"
5. Chọn: `demonlist-ha-tinh-backend`
6. Railway sẽ tự động detect Node.js

### Bước 3: Set Environment Variables

1. Vào Project Settings
2. Chọn tab "Variables"
3. Thêm:

```
SUPABASE_URL=https://your-supabase-url.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
PORT=3001
NODE_ENV=production
```

ℹ️ **Lấy từ Supabase Settings → API Keys**

4. Railway sẽ auto-generate domain: `https://demonlist-ha-tinh-backend.up.railway.app`

---

## ✅ Verification

### Test Frontend
```
Truy cập: https://demonlist-ha-tinh-frontend.vercel.app
- Kiểm tra Trang Chủ
- Kiểm tra Bảng Xếp Hạng
- Kiểm tra Bảng Xếp Người Chơi
```

### Test Backend
```bash
curl https://demonlist-ha-tinh-backend.up.railway.app/api/health
# Output:
# {"status":"ok","message":"Backend is running"}

curl https://demonlist-ha-tinh-backend.up.railway.app/api/players
# Should return JSON array of players
```

---

## 🔄 Update Code Sau Này

### Frontend
```bash
cd frontend
# Edit files
git add .
git commit -m "Update: Description"
git push origin main
# Vercel tự động deploy
```

### Backend
```bash
cd backend
# Edit files
git add .
git commit -m "Update: Description"
git push origin main
# Railway tự động deploy
```

---

## 🆘 Troubleshooting

### "Cannot fetch from API"
- Kiểm tra Railway backend chạy: `https://[your-domain].up.railway.app/api/health`
- Kiểm tra SUPABASE_* variables trong Railway

### "CORS Error"
- Thêm CORS origin vào Railway environment:
  ```
  ALLOWED_ORIGINS=https://demonlist-ha-tinh-frontend.vercel.app
  ```

### Railway Build Failed
- Kiểm tra `package.json` có hợp lệ
- Kiểm tra `Procfile` cú pháp đúng
- Xem Logs trong Railway dashboard

---

## 📌 Chú Ý

- ⚠️ **Không commit `.env`** vào GitHub! (.gitignore đã setup)
- ✅ Dùng `.env.example` để chia sẻ template
- 🔐 Luôn set SECRET_KEY trong Railway Settings (không commit)
- 🌍 Vercel & Railway đều có free tier

---

## 🎉 Hoàn Thành!

Khi toàn bộ hoạt động:
- Frontend: https://demonlist-ha-tinh-frontend.vercel.app
- Backend: https://demonlist-ha-tinh-backend.up.railway.app/api

Mọi request từ frontend sẽ tự động điều hướng đến backend!
