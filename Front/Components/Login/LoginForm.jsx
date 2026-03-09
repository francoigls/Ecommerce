import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { FaEye, FaEyeSlash } from 'react-icons/fa'
import { loginService } from '../../Services/AuthServices'
import { useUser } from '../../Context/UserContext'
import toast from 'react-hot-toast'
import { Navigate } from 'react-router-dom'
const LoguinForm = () => {
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm({
        mode: 'onChange',
    })
    const { setUserInfo, userInfo } = useUser()
    const [showPassword, setshowPassword] = useState(false)
    const [redirect, setRedirect] = useState(false)

    const onSubmit = async (data) => {
        const result = await loginService(data, reset, setRedirect, setUserInfo)

        if (result.success) {
            toast.success(result.message)
        } else {
            toast.error(result.message)
        }
    }

    if (redirect && userInfo.isAdmin) {
        // return <Navigate to={"/admin/dashboard"}/>
    }

    if (redirect && !userInfo.isAdmin) {
        return <Navigate to={'/'} />
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="mt-8 flex flex-col gap-4 lg:gap-6 max-w-[500px] mx-auto"
        >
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
export default LoguinForm
