// Script để insert dữ liệu mẫu vào MongoDB
// Sử dụng: node data/insert-sample-data.js
// Hoặc import vào MongoDB Compass / MongoDB Atlas

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../src/models/User.js';
import Car from '../src/models/Car.js';
import Booking from '../src/models/Booking.js';
import Contract from '../src/models/Contract.js';

dotenv.config();

const sampleData = {
  users: [
    {
      name: "Nguyễn Văn An",
      email: "nguyenvanan@example.com",
      phone: "0901234567",
      role: "customer"
    },
    {
      name: "Trần Thị Bình",
      email: "tranthibinh@example.com",
      phone: "0902345678",
      role: "customer"
    },
    {
      name: "Lê Văn Cường",
      email: "levancuong@example.com",
      phone: "0903456789",
      role: "customer"
    },
    {
      name: "Phạm Thị Dung",
      email: "phamthidung@example.com",
      phone: "0904567890",
      role: "customer"
    },
    {
      name: "Hoàng Văn Em",
      email: "hoangvanem@example.com",
      phone: "0905678901",
      role: "customer"
    },
    {
      name: "Vũ Thị Phương",
      email: "vuthiphuong@example.com",
      phone: "0906789012",
      role: "customer"
    },
    {
      name: "Đỗ Văn Giang",
      email: "dovangiang@example.com",
      phone: "0907890123",
      role: "customer"
    },
    {
      name: "Bùi Thị Hoa",
      email: "buithihoa@example.com",
      phone: "0908901234",
      role: "customer"
    },
    {
      name: "Nguyễn Văn Hùng",
      email: "nguyenvanhung@example.com",
      phone: "0909012345",
      role: "customer"
    },
    {
      name: "Trần Văn Khoa",
      email: "tranvankhoa@example.com",
      phone: "0910123456",
      role: "customer"
    },
    {
      name: "Admin System",
      email: "admin@carrental.com",
      phone: "0911111111",
      role: "admin"
    },
    {
      name: "Chủ xe Nguyễn",
      email: "chuxe1@example.com",
      phone: "0912222222",
      role: "customer"
    },
    {
      name: "Chủ xe Trần",
      email: "chuxe2@example.com",
      phone: "0913333333",
      role: "customer"
    }
  ],
  cars: [
    {
      name: "Toyota Vios",
      brand: "Toyota",
      pricePerDay: 500000,
      status: "available"
    },
    {
      name: "Honda City",
      brand: "Honda",
      pricePerDay: 550000,
      status: "available"
    },
    {
      name: "Hyundai Accent",
      brand: "Hyundai",
      pricePerDay: 480000,
      status: "available"
    },
    {
      name: "Mazda 3",
      brand: "Mazda",
      pricePerDay: 650000,
      status: "available"
    },
    {
      name: "Ford Focus",
      brand: "Ford",
      pricePerDay: 600000,
      status: "available"
    },
    {
      name: "Toyota Camry",
      brand: "Toyota",
      pricePerDay: 1200000,
      status: "available"
    },
    {
      name: "Honda CR-V",
      brand: "Honda",
      pricePerDay: 1500000,
      status: "available"
    },
    {
      name: "Hyundai Tucson",
      brand: "Hyundai",
      pricePerDay: 1400000,
      status: "available"
    },
    {
      name: "VinFast Lux A2.0",
      brand: "VinFast",
      pricePerDay: 2000000,
      status: "available"
    },
    {
      name: "Mercedes C200",
      brand: "Mercedes-Benz",
      pricePerDay: 3500000,
      status: "available"
    },
    {
      name: "BMW 320i",
      brand: "BMW",
      pricePerDay: 4000000,
      status: "available"
    },
    {
      name: "Audi A4",
      brand: "Audi",
      pricePerDay: 3800000,
      status: "available"
    },
    {
      name: "Toyota Innova",
      brand: "Toyota",
      pricePerDay: 800000,
      status: "booked"
    },
    {
      name: "Honda Civic",
      brand: "Honda",
      pricePerDay: 700000,
      status: "maintenance"
    },
    {
      name: "Hyundai Elantra",
      brand: "Hyundai",
      pricePerDay: 580000,
      status: "available"
    }
  ]
};

async function insertSampleData() {
  try {
    // Kết nối MongoDB
    await mongoose.connect(process.env.URI, {
      dbName: process.env.DB_NAME
    });
    console.log('✅ Đã kết nối MongoDB');

    // Xóa dữ liệu cũ (tùy chọn)
    console.log('🗑️  Đang xóa dữ liệu cũ...');
    await User.deleteMany({});
    await Car.deleteMany({});
    await Booking.deleteMany({});
    await Contract.deleteMany({});

    // Insert Users
    console.log('👥 Đang thêm Users...');
    const users = await User.insertMany(sampleData.users);
    console.log(`✅ Đã thêm ${users.length} users`);

    // Lấy ID của một số users để gán làm owner
    const owner1 = users.find(u => u.email === 'chuxe1@example.com');
    const owner2 = users.find(u => u.email === 'chuxe2@example.com');

    // Gán owner cho một số xe
    const carsWithOwner = sampleData.cars.map((car, index) => {
      if (index < 5 && owner1) {
        return { ...car, owner: owner1._id };
      } else if (index >= 5 && index < 10 && owner2) {
        return { ...car, owner: owner2._id };
      }
      return car;
    });

    // Insert Cars
    console.log('🚗 Đang thêm Cars...');
    const cars = await Car.insertMany(carsWithOwner);
    console.log(`✅ Đã thêm ${cars.length} cars`);

    // Tạo một số bookings mẫu
    const customer1 = users.find(u => u.email === 'nguyenvanan@example.com');
    const customer2 = users.find(u => u.email === 'tranthibinh@example.com');
    const car1 = cars.find(c => c.name === 'Toyota Vios');
    const car2 = cars.find(c => c.name === 'Honda City');
    const car3 = cars.find(c => c.name === 'Toyota Camry');

    const bookings = [
      {
        user: customer1._id,
        car: car1._id,
        startDate: new Date('2024-12-01'),
        endDate: new Date('2024-12-05'),
        status: 'confirmed'
      },
      {
        user: customer2._id,
        car: car2._id,
        startDate: new Date('2024-12-10'),
        endDate: new Date('2024-12-15'),
        status: 'pending'
      },
      {
        user: customer1._id,
        car: car3._id,
        startDate: new Date('2024-12-20'),
        endDate: new Date('2024-12-25'),
        status: 'confirmed'
      }
    ];

    // Tính totalPrice cho bookings
    for (const booking of bookings) {
      const car = cars.find(c => c._id.toString() === booking.car.toString());
      if (car) {
        const days = Math.ceil((booking.endDate - booking.startDate) / (1000 * 60 * 60 * 24));
        booking.totalPrice = days * car.pricePerDay;
      }
    }

    console.log('📅 Đang thêm Bookings...');
    const insertedBookings = await Booking.insertMany(bookings);
    console.log(`✅ Đã thêm ${insertedBookings.length} bookings`);

    // Tạo contracts cho các booking confirmed
    const confirmedBookings = insertedBookings.filter(b => b.status === 'confirmed');
    const contracts = confirmedBookings.map(booking => ({
      booking: booking._id,
      signedDate: new Date(),
      status: 'active'
    }));

    if (contracts.length > 0) {
      console.log('📄 Đang thêm Contracts...');
      const insertedContracts = await Contract.insertMany(contracts);
      console.log(`✅ Đã thêm ${insertedContracts.length} contracts`);
    }

    console.log('\n🎉 Hoàn thành! Dữ liệu mẫu đã được thêm vào database.');
    console.log('\n📊 Tóm tắt:');
    console.log(`   - Users: ${users.length}`);
    console.log(`   - Cars: ${cars.length}`);
    console.log(`   - Bookings: ${insertedBookings.length}`);
    console.log(`   - Contracts: ${contracts.length}`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Lỗi:', error);
    process.exit(1);
  }
}

insertSampleData();
