require('dotenv').config()
const connectDB = require('./src/config/db')
const app = require('./src/app')


const PORT = process.env.PORT || 3000

const startServer = async () => {
    try {
        await connectDB()
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`)
        })
    } catch (error) {
        console.error(`Error: ${error.message}`)
        process.exit(1)
    }
}

startServer()

