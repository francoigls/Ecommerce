import express from 'express'
import {
    registerUser,
    profile,
    loginUser,
    logout,
} from '../controllers/AuthControllers.js'

const router = express.Router()

router.post('/register', registerUser)

router.post('/login', loginUser)

router.post('/logout', logout)

router.get('/profile', profile)

router.get('/profile', (req, res) => {
    console.log('peticion POST a profile')
})

export default router
