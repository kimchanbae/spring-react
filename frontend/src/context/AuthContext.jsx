import { createContext, useContext, useEffect, useState} from 'react'
import axiosInstance, { setAccessToken} from '../auth/axiosInstance'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {

    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    const login = async (userId, password) => {

        const response = await axiosInstance.post(
            '/auth/login',
            { userId, password }
        )

        setAccessToken(response.data.accessToken)

        setUser({
            userId: response.data.userId,
            name: response.data.name,
            role: response.data.role
        })

        return response.data
    }

    const signup = async (data) => {

        const response = await axiosInstance.post(
            '/auth/signup',
            data
        )

        return response.data
    }

    const logout = async () => {

        try {
            await axiosInstance.post('/auth/logout')
        } finally {
            setAccessToken(null)
            setUser(null)
        }
    }

    useEffect(() => {

        const initializeAuth = async () => {

            try {
                const response = await axiosInstance.post(
                    '/auth/refresh'
                )

                setAccessToken(response.data.accessToken)

                setUser({
                    userId: response.data.userId,
                    name: response.data.name,
                    role: response.data.role
                })

            } catch {
                setAccessToken(null)
                setUser(null)

            } finally {
                setLoading(false)
            }
        }

        initializeAuth()

    }, [])

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                signup,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)