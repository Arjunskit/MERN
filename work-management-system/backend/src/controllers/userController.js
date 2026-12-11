const bcrypt = require('bcryptjs')

const User = require('../models/User')

const createUser = async (req, res) => {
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
        if (!name.trim() || !email.trim() || !password.trim() || !role.trim()) {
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

        const validRoles = ['CEO', 'HR', 'PROJECT_MANAGER', 'EMPLOYEE']
        
        if (!validRoles.includes(role)) {
            return res.status(400).json({
                message: "Invalid role"
            })
        }

        let allowedRoles = []

        if (req.user.role === 'CEO') {
            allowedRoles = ['HR', 'PROJECT_MANAGER', 'EMPLOYEE']
        } else if (req.user.role === 'HR') {
            allowedRoles = ['PROJECT_MANAGER', 'EMPLOYEE']
        }

        if (!allowedRoles.includes(role)) {
            return res.status(403).json({
                message: "You are not authorized to assign this role"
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
            message: "User created successfully",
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

module.exports = {createUser}