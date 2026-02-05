# Hướng dẫn Import Dữ liệu vào MongoDB Atlas

## Cách 1: Sử dụng MongoDB Compass

1. Mở MongoDB Compass và kết nối với MongoDB Atlas
2. Chọn database của bạn
3. Import từ file JSON:
   - Click vào collection (ví dụ: `users`)
   - Click "Add Data" > "Import File"
   - Chọn file JSON tương ứng
   - Click "Import"

## Cách 2: Sử dụng MongoDB Shell (mongosh)

### Import Users
```bash
mongosh "mongodb+srv://your-connection-string" --eval "
use your-database-name
db.users.insertMany([
  {
    name: 'Nguyễn Văn An',
    email: 'nguyenvanan@example.com',
    phone: '0901234567',
    role: 'customer'
  },
  {
    name: 'Trần Thị Bình',
    email: 'tranthibinh@example.com',
    phone: '0902345678',
    role: 'customer'
  },
  {
    name: 'Admin System',
    email: 'admin@carrental.com',
    phone: '0911111111',
    role: 'admin'
  }
])
"
```

## Cách 3: Sử dụng Script Node.js

Chạy script đã tạo:
```bash
node data/insert-sample-data.js
```

## Cách 4: Import trực tiếp trên MongoDB Atlas Website

1. Đăng nhập vào MongoDB Atlas
2. Vào "Browse Collections"
3. Click "Insert Document"
4. Copy và paste JSON document
5. Click "Insert"

## Dữ liệu mẫu

### Users Collection

```json
[
  {
    "name": "Nguyễn Văn An",
    "email": "nguyenvanan@example.com",
    "phone": "0901234567",
    "role": "customer"
  },
  {
    "name": "Trần Thị Bình",
    "email": "tranthibinh@example.com",
    "phone": "0902345678",
    "role": "customer"
  },
  {
    "name": "Lê Văn Cường",
    "email": "levancuong@example.com",
    "phone": "0903456789",
    "role": "customer"
  },
  {
    "name": "Phạm Thị Dung",
    "email": "phamthidung@example.com",
    "phone": "0904567890",
    "role": "customer"
  },
  {
    "name": "Hoàng Văn Em",
    "email": "hoangvanem@example.com",
    "phone": "0905678901",
    "role": "customer"
  },
  {
    "name": "Admin System",
    "email": "admin@carrental.com",
    "phone": "0911111111",
    "role": "admin"
  },
  {
    "name": "Chủ xe Nguyễn",
    "email": "chuxe1@example.com",
    "phone": "0912222222",
    "role": "customer"
  },
  {
    "name": "Chủ xe Trần",
    "email": "chuxe2@example.com",
    "phone": "0913333333",
    "role": "customer"
  }
]
```

### Cars Collection

```json
[
  {
    "name": "Toyota Vios",
    "brand": "Toyota",
    "pricePerDay": 500000,
    "status": "available"
  },
  {
    "name": "Honda City",
    "brand": "Honda",
    "pricePerDay": 550000,
    "status": "available"
  },
  {
    "name": "Hyundai Accent",
    "brand": "Hyundai",
    "pricePerDay": 480000,
    "status": "available"
  },
  {
    "name": "Mazda 3",
    "brand": "Mazda",
    "pricePerDay": 650000,
    "status": "available"
  },
  {
    "name": "Ford Focus",
    "brand": "Ford",
    "pricePerDay": 600000,
    "status": "available"
  },
  {
    "name": "Toyota Camry",
    "brand": "Toyota",
    "pricePerDay": 1200000,
    "status": "available"
  },
  {
    "name": "Honda CR-V",
    "brand": "Honda",
    "pricePerDay": 1500000,
    "status": "available"
  },
  {
    "name": "Hyundai Tucson",
    "brand": "Hyundai",
    "pricePerDay": 1400000,
    "status": "available"
  },
  {
    "name": "VinFast Lux A2.0",
    "brand": "VinFast",
    "pricePerDay": 2000000,
    "status": "available"
  },
  {
    "name": "Mercedes C200",
    "brand": "Mercedes-Benz",
    "pricePerDay": 3500000,
    "status": "available"
  },
  {
    "name": "BMW 320i",
    "brand": "BMW",
    "pricePerDay": 4000000,
    "status": "available"
  },
  {
    "name": "Audi A4",
    "brand": "Audi",
    "pricePerDay": 3800000,
    "status": "available"
  },
  {
    "name": "Toyota Innova",
    "brand": "Toyota",
    "pricePerDay": 800000,
    "status": "booked"
  },
  {
    "name": "Honda Civic",
    "brand": "Honda",
    "pricePerDay": 700000,
    "status": "maintenance"
  },
  {
    "name": "Hyundai Elantra",
    "brand": "Hyundai",
    "pricePerDay": 580000,
    "status": "available"
  }
]
```

### Lưu ý:
- Khi import Cars, bạn cần thay `owner` bằng ObjectId của user từ collection Users (nếu muốn gán chủ xe)
- Khi import Bookings, bạn cần thay `user` và `car` bằng ObjectId tương ứng
- `totalPrice` sẽ được tính tự động khi tạo booking qua API
