import mongoose from 'mongoose'
import { env } from './environment.js'

const connectToDatabase = async () => {
  try {
    await mongoose.connect(env.MONGODB_URI, {
      dbName: env.DATABASE_NAME
    })

    console.log('Kết nối MongoDB thành công ')
  } catch (error) {
    console.error('Kết nối MongoDB thất bại:', error)
    process.exit(1)
  }
}

export default connectToDatabase
