const express = require('express')
const { authenticate } = require('../middleware/authMiddleware')
const { authorizeRoles } = require('../middleware/authorizeRoles')
const { createUser } = require('../controllers/userController')

const router = express.Router()


router.post('/', authenticate, authorizeRoles('CEO', 'HR'), createUser)

module.exports = router