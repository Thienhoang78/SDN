# Hướng Dẫn Deploy Ứng Dụng Car Rental

**Lựa chọn:**
- [Deploy lên Render (Khuyến nghị - Miễn phí, dễ hơn)](#hướng-dẫn-deploy-lên-render)
- [Deploy lên Heroku](#hướng-dẫn-deploy-lên-heroku)

---

# Hướng Dẫn Deploy Lên Render

Render là nền tảng hosting hiện đại, miễn phí cho các dự án nhỏ, không yêu cầu cài đặt CLI.

## Bước 1: Chuẩn bị
1. **Tạo tài khoản GitHub** (nếu chưa có)
   - Đăng ký tại: https://github.com
   - Push code của bạn lên GitHub

2. **Tạo tài khoản Render**
   - Vào: https://render.com
   - Đăng ký bằng GitHub (dễ hơn)

## Bước 2: Kết nối GitHub Repository
1. Đăng nhập vào Render
2. Click "New" → "Web Service"
3. Chọn "Deploy an existing repository"
4. Kết nối GitHub account của bạn
5. Chọn repository `car-rental-api`
6. Nhấn "Connect"

## Bước 3: Cấu hình Web Service

| Trường | Giá trị |
|--------|--------|
| **Name** | car-rental-api (hoặc tên khác) |
| **Environment** | Node |
| **Region** | Singapore (hoặc gần nhất với bạn) |
| **Branch** | main |
| **Build Command** | `npm install` |
| **Start Command** | `npm start` |

## Bước 4: Cấu hình Biến Môi Trường
1. Scroll xuống "Environment"
2. Thêm các biến sau:

```
URI=mongodb+srv://username:password@cluster.mongodb.net/car-rental
DB_NAME=car-rental
HOST=0.0.0.0
AUTHOR=Your Name
```

**Các bước chi tiết:**
- Click "Add Environment Variable"
- Nhập Key: `URI`
- Nhập Value: Lấy từ MongoDB Atlas (xem hướng dẫn bên dưới)
- Repeat cho các biến khác

## Bước 5: Deploy
1. Scroll xuống
2. Chọn **Free** plan (hoặc Paid nếu muốn tốc độ cao)
3. Click "Create Web Service"
4. Render sẽ tự động deploy!

**Đợi 3-5 phút**, bạn sẽ nhận được URL:
```
https://car-rental-api.onrender.com
```

## Bước 6: Kiểm tra
1. Click vào URL được cấp
2. Nếu thấy trang home → Deploy thành công! ✅
3. Nếu lỗi → Xem phần Troubleshooting

## MongoDB Atlas - Lấy Connection String

1. **Đăng ký MongoDB**
   - Vào: https://www.mongodb.com/cloud/atlas
   - Tạo tài khoản miễn phí

2. **Tạo Cluster**
   - Click "Create a Deployment"
   - Chọn "Free" tier
   - Chọn Cloud Provider: AWS
   - Chọn Region: ap-southeast-1 (Singapore)
   - Click "Create Cluster"
   - Đợi ~3 phút để tạo xong

3. **Tạo Database User**
   - Bên trái, click "Database Access"
   - Click "Add New Database User"
   - Username: `admin`
   - Password: Tạo password mạnh (copy lưu lại!)
   - Click "Add User"

4. **Whitelist IP**
   - Bên trái, click "Network Access"
   - Click "Add IP Address"
   - Chọn "Allow access from anywhere"
   - Click "Confirm"

5. **Lấy Connection String**
   - Vào "Clusters" → Click "Connect"
   - Chọn "Connect your application"
   - Copy connection string
   - Thay `<username>` và `<password>` bằng username/password vừa tạo
   - Ví dụ:
   ```
   mongodb+srv://admin:mật-khẩu@cluster.mongodb.net/car-rental?retryWrites=true&w=majority
   ```

## Auto-Deploy từ GitHub

Sau khi kết nối GitHub, mỗi lần bạn:
```bash
git push origin main
```
Render sẽ **tự động deploy** phiên bản mới! 🚀

## Troubleshooting Render

### Lỗi: "Cannot find module"
- **Giải pháp**: Vào Render dashboard → Web Service → Manual Deploy → "Clear build cache and deploy"

### Lỗi: "MongoDB connection refused"
- **Nguyên nhân**: IP của Render chưa được thêm vào MongoDB whitelist
- **Giải pháp**: 
  1. Vào MongoDB Atlas
  2. Network Access → Thêm `0.0.0.0/0` (Allow All)
  3. Hoặc tìm IP của Render service trong logs

### Xem Logs
- Vào Render dashboard
- Click vào Web Service của bạn
- Scroll xuống "Logs" xem chi tiết lỗi

### Restart Service
- Vào Render dashboard
- Click vào Web Service
- Chọn "Manual Deploy" → "Deploy latest commit"

---

# Hướng Dẫn Deploy Lên Heroku

## Bước 1: Chuẩn bị
1. **Cài đặt Heroku CLI**
   - Windows: Tải từ https://devcenter.heroku.com/articles/heroku-cli
   - Hoặc dùng: `npm install -g heroku`

2. **Đăng nhập Heroku**
   ```bash
   heroku login
   ```

3. **Khởi tạo Git repository** (nếu chưa có)
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

## Bước 2: Tạo ứng dụng Heroku
```bash
heroku create tên-app-của-bạn
```
*Nếu không chỉ định tên, Heroku sẽ tạo tên ngẫu nhiên*

## Bước 3: Cấu hình biến môi trường
Đặt các biến môi trường cần thiết:

```bash
# MongoDB URI (bạn phải có tài khoản MongoDB Atlas)
heroku config:set URI=mongodb+srv://username:password@cluster.mongodb.net/car-rental

# Tên cơ sở dữ liệu
heroku config:set DB_NAME=car-rental

# Host (để mặc định cho Heroku)
heroku config:set HOST=0.0.0.0

# Author (tùy chọn)
heroku config:set AUTHOR="Your Name"
```

## Bước 4: Deploy
```bash
git push heroku main
# Hoặc nếu dùng master
git push heroku master
```

## Bước 5: Kiểm tra logs
```bash
heroku logs --tail
```

## Lưu ý quan trọng

### 1. MongoDB Atlas
- Đăng ký tài khoản tại: https://www.mongodb.com/cloud/atlas
- Tạo Cluster và Database
- Lấy connection string
- **Thêm IP address vào whitelist**: Lấy IP từ Heroku hoặc thêm `0.0.0.0/0` (không an toàn cho production)

### 2. PORT trên Heroku
- Heroku sẽ cấp PORT qua biến môi trường `process.env.PORT`
- Code của bạn đã xử lý tốt: `APP_PORT: process.env.PORT||3000`
- HOST phải là `0.0.0.0` trên Heroku

### 3. File package.json
- ✅ Đã có "start": "node src/server.js"
- ✅ Đã có tất cả dependencies cần thiết
- ✅ Type: "module" hỗ trợ ES6 imports

### 4. Procfile
- ✅ Đã tạo file Procfile để Heroku biết cách chạy ứng dụng

## Troubleshooting

**Lỗi: "Cannot find module"**
```bash
heroku run npm install
```

**Xem toàn bộ logs:**
```bash
heroku logs
```

**Kiểm tra trạng thái ứng dụng:**
```bash
heroku ps
```

**Restart ứng dụng:**
```bash
heroku restart
```

**Xóa ứng dụng (nếu cần):**
```bash
heroku apps:destroy --app=tên-app
```

## Để xem ứng dụng đã deploy
```bash
heroku open
# Hoặc vào: https://tên-app.herokuapp.com
```

## Kết nối Database (MongoDB)
Đảm bảo:
1. IP của Heroku được phép truy cập MongoDB
2. Connection string chính xác
3. Database name đúng
