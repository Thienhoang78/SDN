import 'dotenv/config'

export const env = {
    MONGODB_URI: process.env.URI,
    DATABASE_NAME: process.env.DB_NAME,
    APP_HOST: process.env.HOST || '0.0.0.0',
    APP_PORT: process.env.PORT || 3000,

    AUTHOR: process.env.AUTHOR || 'Car Rental'

}