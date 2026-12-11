const express = require('express')
const { authenticate } = require('../middleware/authMiddleware')


const router = express.Router()

const { registerUser, loginUser, logoutUser } = require('../controllers/authController')


router.post('/register', registerUser)
router.post('/login', loginUser)
router.post('/logout', logoutUser)

router.get('/me', authenticate, (req, res) => {
    res.status(200).json({
        message: "User authenticated",
        user: req.user
    })
})


module.exports = router