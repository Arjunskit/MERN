const jwt = require('jsonwebtoken')
const User = require('../models/User')


const authenticate = async (req, res, next) => {
    const token = req.cookies.token

    if (!token) {
        return res.status(401).json({
            message: "Authentication required"
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        const user = await User.findById(decoded.userId)

        if (!user) {
            return res.status(401).json({
                message: "User not found"
            })
        }

        req.user = {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
        }
        
        next()

    } catch (error) {
        return res.status(500).json({
            message: "Invalid or expired token"
        })
    }
}

module.exports = {authenticate}