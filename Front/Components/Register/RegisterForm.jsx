import { useState, useContext, useEffect } from 'react'
import { useUser } from '../../Context/UserContext'
import { useForm } from 'react-hook-form'
import { FaEye, FaEyeSlash } from 'react-icons/fa'
import { registerService } from '../../Services/AuthServices'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

const RegisterForm = () => {
    const navigate = useNavigate()

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm({
        mode: 'onChange',
    })

    const { userInfo, checkSession } = useUser()
    //const { userInfo, checkSession } = useContext(UserContext)
    const [showPassword, setshowPassword] = useState(false)
    const [redirect, setRedirect] = useState(false)

    useEffect(() => {
        if (redirect && userInfo) {
            if (userInfo.isAdmin) {
                navigate('/admin')
            } else {
                navigate('/')
            }
        }
    }, [redirect, userInfo, navigate])

    const onSubmit = async (data) => {
        const result = await registerService(
            data,
            reset,
            setRedirect,
            checkSession,
        )

        if (result.message) {
            toast.success('registro exitoso')
        } else {
            toast.error('error, intente mas tarde')
        }
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="mt-8 flex flex-col gap-4 lg:gap-6 max-w-[500px] mx-auto"
        >
            <div className="flex flex-col">
                <input
                    {...register('username', {
                        required: 'el nombre de usuario es requerido',

                        minLength: { value: 3, message: 'mínimo 3 caracteres' },

                        maxLength: {
                            value: 20,

                            message: 'máximo 20 caracteres',
                        },
                    })}
                    className={`p-2 outline-2 rounded border focus:outline-primary w-full ${
                        errors.username
                            ? 'border-red-500 outline-red-500 focus:outline-red-500'
                            : 'border-gray-300'
                    }`}
                    type="text"
                    placeholder="Nombre de usuario"
                    autoComplete="username"
                />

                {errors.username && (
                    <p className="text-red-500 text-sm mt-2 ml-1 italic">
                        {errors.username.message}
                    </p>
                )}
            </div>

            <div>
                <input
                    {...register('email', {
                        required: 'el correo es requerido',

                        pattern: {
                            value: /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/,

                            message: 'correo electronico invalido',
                        },

                        minLength: {
                            value: 6,

                            message: 'minimo 6 caracteres',
                        },

                        maxLength: {
                            value: 200,

                            message: 'maximo 200 caracteres',
                        },
                    })}
                    className={`p-2 outline-2 rounded border focus:outline-primary w-full ${
                        errors.email
                            ? 'border-red-500 outline-red-500 focus:outline-red-500'
                            : 'border-gray-300'
                    }`}
                    autoComplete="email"
                    placeholder="correo electronico"
                    type="email"
                />

                {errors.email && (
                    <p className="text-red-500 text-sm mt-2 ml-1 italic">
                        {errors.email.message}
                    </p>
                )}
            </div>

            <div className="relative">
                <input
                    {...register('password', {
                        required: 'la contrasenia es requerida',

                        minLength: {
                            value: 6,

                            message: 'minimo 6 caracteres',
                        },

                        maxLength: {
                            value: 254,

                            message: 'maximo 254 caracteres',
                        },
                    })}
                    type={showPassword ? 'text' : 'password'}
                    placeholder="contrasenia"
                    className={`p-2 outline-2 rounded border focus:outline-primary w-full ${
                        errors.password
                            ? 'border-red-500 outline-red-500 focus:outline-red-500'
                            : 'border-gray-300'
                    }`}
                />

                <button
                    onClick={() => setshowPassword((prev) => !prev)}
                    aria-label={
                        showPassword
                            ? 'ocultar contrasenia'
                            : 'mostrar contrasenia'
                    }
                    type="button"
                    className="cursor-pointer absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-600"
                >
                    {showPassword ? (
                        <FaEyeSlash size={23} />
                    ) : (
                        <FaEye size={23} />
                    )}
                </button>

                {errors.password && (
                    <p className="text-red-500 text-sm mt-2 ml-1 italic">
                        {errors.password.message}
                    </p>
                )}
            </div>

            <button
                type="submit"
                className="bg-primary text-white py-2 px-4 rounded font-bold hover:opacity-90 transition-all active:scale-95"
            >
                Crear cuenta
            </button>
        </form>
    )
}

export default RegisterForm
