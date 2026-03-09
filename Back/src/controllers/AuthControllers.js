import { registerschema, loginSchema } from '../schemas/AuthSchema.js'
import UserModel from '../models/UserModel.js'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { json } from 'zod'
import { ZodError } from 'zod'

export const registerUser = async (req, res) => {
    try {
        const { username, email, password } = registerschema.parse(req.body)

        const existingUser = await UserModel.findOne({ email })
        if (existingUser) {
            return res.status(400).json({ message: 'el usuario existe' })
        }

        const hashedpsw = await bcrypt.hash(password, 10)
        const isFirstUser = (await UserModel.countDocuments()) === 0

        const newUser = await UserModel.create({
            username,
            email,
            password: hashedpsw,
            isAdmin: isFirstUser,
        })

        //generar tokens con jwt
        //payload
        const { JWT_SECRET } = process.env
        const token = jwt.sign({ userId: newUser._id }, JWT_SECRET, {
            expiresIn: '1h',
        })

        res.cookie('acessToken', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production', // true
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
            maxAge: 60 * 60 * 1000,
        })
        const { password: _, ...userWithoutPassword } = newUser._doc
            .status(201)
            .json({ message: 'usuario registrado con exito' })
    } catch (error) {
        console.log(error)
        res.status(error.issues ? 400 : 500).json({
            message: 'Error en el registro',
            error: error.errors || error.message,
        })
    }
}

//funcion x comprobar usuario registrado
export const profile = async (req, res) => {
    console.log('req.cookies', req.cookies)
    const token = req.cookies.acessToken
    console.log('token', token)

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        const user = await UserModel.findById(decoded.userId)

        if (!user) {
            return res.status(404).json({ message: 'Usuario no encontrado' })
        }

        res.status(200).json({
            id: user._id,
            email: user.email,
            isAdmin: user.isAdmin,
            username: user.username,
        })
    } catch (error) {
        console.error('Error verificando token:', error.message)
        return res.status(401).json({ message: 'Token no válido o expirado' })
    }
}

export const loginUser = async (req, res) => {
    try {
        const JWT_SECRET = process.env.JWT_SECRET

        //saco el mail y contrasenia y valido

        const { email, password } = loginSchema.parse(req.body)

        //buscar usuario x email
        const user = await UserModel.findOne({ email })
        if (!user) {
            return res.status(400).json({ message: 'credencial invalida' })
        }
        //comparar psw
        const isPasswordValid = await bcrypt.compare(password, user.password)

        if (!isPasswordValid) {
            return res.status(400).json({ message: 'credenciales invalidas' })
        }

        //generar token con JWT
        const token = jwt.sign(
            { userId: user._id, username: user.username },
            JWT_SECRET,
            {
                expiresIn: '1h',
            }
        )

        const userData = {
            id: user._id,
            username: user.username,
            email: user.email,
            isAdmin: user.isAdmin,
        }

        res.cookie('accessToken', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
            maxAge: 60 * 60 * 1000,
        })
            .status(200)
            .json(userData)
    } catch (error) {
        if (error instanceof ZodError) {
            return res
                .status(400)
                .json(error.issues.map((issue) => ({ message: issue.message })))
        }

        res.status(500).json({
            message: 'error al inici de sesion',
            error: error,
        })
    }
}

export const logout = (req, res) => {
    res.clearCookie('accessToken', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    })
        .status(200)
        .json({ message: 'Cierre de sesión exitoso' })
}
