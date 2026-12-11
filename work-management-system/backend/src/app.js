const express = require('express')
const cookieParser = require('cookie-parser')
const authRoutes = require('./routes/authRoutes')
const userRoutes = require('./routes/userRoutes')



const app = express()


app.use(express.json())
app.use(cookieParser())


app.use('/api/auth', authRoutes)
app.use('/api/users', userRoutes)

app.get('/api/health', (req, res) => {
    res.status(200).json({ message: 'API is healthy' })
})

module.exports = app

