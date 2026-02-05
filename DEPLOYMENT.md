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
