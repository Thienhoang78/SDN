# Dữ liệu mẫu cho Car Rental System

Thư mục này chứa các file dữ liệu mẫu để import vào MongoDB Atlas.

## Các file có sẵn:

1. **users.json** - Danh sách người dùng mẫu (13 users)
2. **cars.json** - Danh sách xe mẫu (15 cars)
3. **sample-data.json** - File tổng hợp tất cả dữ liệu
4. **insert-sample-data.js** - Script Node.js để tự động insert dữ liệu
5. **mongodb-import-commands.md** - Hướng dẫn chi tiết cách import

## Cách sử dụng nhanh:

### Cách 1: Sử dụng Script Node.js (Khuyến nghị)

```bash
# Đảm bảo đã cấu hình .env với MongoDB URI
node data/insert-sample-data.js
```

Script này sẽ:
- ✅ Kết nối MongoDB
- ✅ Xóa dữ liệu cũ (nếu có)
- ✅ Insert Users
- ✅ Insert Cars (với owner nếu có)
- ✅ Insert Bookings mẫu
- ✅ Insert Contracts cho bookings confirmed

### Cách 2: Import thủ công trên MongoDB Atlas Website

1. Đăng nhập MongoDB Atlas
2. Vào "Browse Collections"
3. Chọn collection (users hoặc cars)
4. Click "Insert Document"
5. Copy nội dung từ file JSON tương ứng
6. Paste vào và click "Insert"

### Cách 3: Sử dụng MongoDB Compass

1. Mở MongoDB Compass
2. Kết nối với MongoDB Atlas
3. Chọn database
4. Click "Add Data" > "Import File"
5. Chọn file JSON (users.json hoặc cars.json)
6. Click "Import"

## Dữ liệu mẫu bao gồm:

### Users (13 users):
- 10 khách hàng thường
- 1 admin
- 2 chủ xe

### Cars (15 cars):
- Các dòng xe phổ biến: Toyota, Honda, Hyundai, Mazda, Ford
- Xe cao cấp: Mercedes, BMW, Audi
- Xe Việt Nam: VinFast
- Giá từ 480,000 - 4,000,000 VND/ngày
- Trạng thái: available, booked, maintenance

## Lưu ý:

1. **ObjectId**: Khi import thủ công, MongoDB sẽ tự động tạo ObjectId
2. **Owner**: Để gán owner cho xe, bạn cần:
   - Import Users trước
   - Copy ObjectId của user
   - Thêm vào field `owner` của car
3. **Bookings**: Nên tạo qua API hoặc script để tự động tính `totalPrice`
4. **Timestamps**: MongoDB sẽ tự động thêm `createdAt` và `updatedAt` nếu schema có `timestamps: true`

## Sau khi import:

Bạn có thể:
- Truy cập giao diện web: `http://localhost:3000`
- Xem danh sách users: `http://localhost:3000/users`
- Xem danh sách cars: `http://localhost:3000/cars`
- Tạo bookings mới qua giao diện
