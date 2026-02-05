// Script test kết nối MongoDB
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

async function testConnection() {
  try {
    console.log('Đang kiểm tra kết nối MongoDB...');
    console.log('URI:', process.env.URI ? 'Đã có' : 'CHƯA CÓ');
    console.log('DB_NAME:', process.env.DB_NAME || 'CHƯA CÓ');
    
    if (!process.env.URI) {
      console.error('❌ Lỗi: Chưa cấu hình URI trong file .env');
      console.log('Vui lòng thêm: URI=mongodb+srv://username:password@cluster.mongodb.net');
      process.exit(1);
    }
    
    await mongoose.connect(process.env.URI, {
      dbName: process.env.DB_NAME || 'car-rental'
    });
    
    console.log('✅ Kết nối MongoDB thành công!');
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('❌ Lỗi kết nối MongoDB:', error.message);
    console.log('\nCác nguyên nhân có thể:');
    console.log('1. URI không đúng format');
    console.log('2. Username/password sai');
    console.log('3. MongoDB Atlas chưa cho phép IP của bạn');
    console.log('4. Network connection issue');
    process.exit(1);
  }
}

testConnection();
