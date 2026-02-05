# Hướng dẫn chạy dự án Car Rental System

## Bước 1: Cấu hình môi trường

Tạo file `.env` trong thư mục gốc với nội dung:

```env
# MongoDB Connection
URI=mongodb+srv://username:password@cluster.mongodb.net
DB_NAME=car-rental

# Server Configuration
HOST=localhost
PORT=3000

# Author
AUTHOR=Your Name
```

**Lưu ý:** Thay `username`, `password`, và `cluster.mongodb.net` bằng thông tin MongoDB Atlas của bạn.

## Bước 2: Cài đặt dependencies (nếu chưa cài)

```bash
npm install
```

## Bước 3: Import dữ liệu mẫu (Tùy chọn)

```bash
npm run seed
```

Hoặc import thủ công từ các file trong thư mục `data/`

## Bước 4: Chạy server

### Chế độ Development (với nodemon):
```bash
npm run dev
```

### Chế độ Production:
```bash
npm start
```

## Bước 5: Truy cập ứng dụng

Sau khi server chạy thành công, bạn có thể truy cập:

- **Trang chủ:** http://localhost:3000
- **Danh sách xe:** http://localhost:3000/cars
- **Danh sách đặt xe:** http://localhost:3000/bookings
- **Danh sách người dùng:** http://localhost:3000/users
- **Admin Dashboard:** http://localhost:3000/admin/dashboard?role=admin
- **Owner Bookings:** http://localhost:3000/owner/bookings?ownerId=YOUR_OWNER_ID

## API Endpoints

- **Cars API:** http://localhost:3000/api/cars
- **Bookings API:** http://localhost:3000/api/bookings
- **Users API:** http://localhost:3000/api/users

## Xử lý lỗi

### Lỗi kết nối MongoDB:
- Kiểm tra file `.env` có đúng thông tin kết nối không
- Kiểm tra MongoDB Atlas có cho phép IP của bạn truy cập không
- Kiểm tra username/password có đúng không

### Lỗi port đã được sử dụng:
- Đổi PORT trong file `.env` sang port khác (ví dụ: 3001)
- Hoặc tắt ứng dụng đang dùng port 3000

### Lỗi module không tìm thấy:
- Chạy lại `npm install`
- Xóa `node_modules` và `package-lock.json`, sau đó chạy `npm install` lại
