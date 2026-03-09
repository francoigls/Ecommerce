import axios from 'axios'

const API_URL = import.meta.env.VITE_BACKEND_URL + '/auth'

axios.defaults.withCredentials = true

export const getProfileService = async () => {
    try {
        const response = await axios.get(`${API_URL}/profile`, {
            withCredentials: true,
        })
        return response.data
    } catch (error) {
        if (error.response?.status === 401) {
            console.warn('Aviso: No hay sesión activa en el servidor.')
        } else {
            console.error('Error en getProfileService:', error.message)
        }

        throw error
    }
}

export const loginService = async (data, reset, setRedirect, setUserInfo) => {
    try {
        const response = await axios.post(`${API_URL}/login`, data, {
            headers: { 'Content-Type': 'application/json' },
            withCredentials: true,
        })

        if (response.status === 200) {
            setUserInfo(response.data)
            reset()
            setRedirect(true)
            return {
                success: true,
                message: 'inicio de sesion exitoso',
            }
        }
    } catch (error) {
        console.log('Error completo del objeto axios:', error.response?.data)
        return {
            success: false,
            message: 'error al loguearse',
        }
    }
}

export const registerService = async (
    data,
    reset,
    setRedirect,
    checkSession,
) => {
    try {
        const response = await axios.post(`${API_URL}/register`, data, {
            headers: { 'Content-Type': 'application/json' },
            withCredentials: true,
        })
        if (response.status === 201 || response.status === 200) {
            await checkSession()
            reset()
            setRedirect(true)

            return {
                message: true,
            }
        }
    } catch (error) {
        return {
            message: false,
        }
    }
}

export const logoutService = async () => {
    try {
        const response = await axios.post(`${API_URL}/logout`)

        return response.data
    } catch (error) {
        const errorMessage =
            error.response?.data?.message || 'error al cerrar la sesión'
        throw new Error(errorMessage)
    }
}
