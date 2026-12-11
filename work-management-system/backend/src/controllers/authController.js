const bcrypt = require("bcryptjs")
const jwt = require('jsonwebtoken')

const User = require("../models/User")

const registerUser = async (req, res) => {

    try {
        const {name, email, password, role} = req.body
        

        // Validate missing fields
        const requiredFields = ['name', 'email', 'password', 'role']

        const missingFields = requiredFields.some(field => req.body[field] === undefined || req.body[field] === null)

        if (missingFields) {
            return res.status(400).json({
                message: "Missing required fields"
            })
        }
        
        // Validate types and formats
        if (requiredFields.some(field => typeof req.body[field] !== 'string')) {
            return res.status(400).json({
                message: "Invalid input types"
            })
        }

        // Validate empty input
        if (!name.trim() || !email.trim() || !password || !role) {
            return res.status(400).json({
                message: "All fields are required"
            })
        }

        // Normalize email and validate format
        const normalizedEmail = email.trim().toLowerCase()
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    
        if (!emailRegex.test(normalizedEmail)) {
            return res.status(400).json({
                message: "Invalid email format"
            })
        }

        // Validate role
        const allowedRoles = ['CEO', 'HR', 'PROJECT_MANAGER', 'EMPLOYEE']

        if (!allowedRoles.includes(role)) {
            return res.status(400).json({
                message: "Invalid role"
            })
        }

        // Validate password length        
        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must be at least 8 characters long"
            })
        }

        // Check if user already exists
        const existingUser = await User.findOne({email: normalizedEmail})

        if (existingUser) {
            return res.status(409).json({
                message: "Email already registered"
            })
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10)

        // Create new user
        const user = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword,
            role: role
        })

        return res.status(201).json({
            message: "User registered successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        })

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Email already registered"
            })
        }
        console.error(error)
        return res.status(500).json({
            message: "Internal Error"
        })
    }
}

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body

        const requiredFields = ['email', 'password']

        const missingFields = requiredFields.some(field => req.body[field] === undefined || req.body[field] === null)

        if (missingFields) {
            return res.status(400).json({
                message: "Missing required fields"
            })
        }

        if (requiredFields.some(field => typeof(req.body[field]) !== 'string')) {
            return res.status(400).json({
                message: "Invalid data type"
            })
        }

        const normalizedEmail = email.trim().toLowerCase()
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    
        if (!emailRegex.test(normalizedEmail)) {
            return res.status(400).json({
                message: "Invalid email format"
            })
        }

        if (password.length === 0) {
            return res.status(400).json({
                message: "Password is required"
            })
        }

        const user = await User.findOne({email: normalizedEmail}).select('+password')

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            })
        }

        const isPasswordValid = await bcrypt.compare(password, user.password)

        if (!isPasswordValid) {
            return res.status(401).json({
                message: "Invalid email or password"
            })
        }

        const token = jwt.sign(
            {userId: user._id},
            process.env.JWT_SECRET,
            {expiresIn: process.env.JWT_EXPIRES_IN || "15m"}
        )

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: "lax",
            maxAge: 15 * 60 * 1000
        })

        return res.status(200).json({
            message: "Login Successful",
            user: {
                name: user.name,
                email: user.email,
                role: user.role
            }
        })

    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message: "Internal error"
        })
    }
}


const logoutUser = (req, res) => {
    res.clearCookie('token', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: "lax"
    })
    return res.status(200).json({
        message: "Logout Successful"
    })
}

module.exports = {registerUser, loginUser, logoutUser}