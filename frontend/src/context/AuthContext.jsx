import { createContext, useContext, useEffect, useState} from 'react'
import axiosInstance, { setAccessToken, getAccessToken, removeAccessToken} from '../auth/axiosInstance'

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
            removeAccessToken()
            setUser(null)
        }
    }

    // 새로고침 시 인증 확인
    useEffect(() => {

        const initializeAuth = async () => {

            const accessToken = getAccessToken()

            if(accessToken){
                try {
                    // 기존 토큰으로 사용자 인증
                    const response = await axiosInstance.get('/auth/me')

                    setUser({
                        userId: response.data.userId,
                        name: response.data.name,
                        role: response.data.role
                    })

                } catch(error) {
                    console.error('인증 확인 실패:', error)

                    // 인증 실패 시에만 토큰 삭제
                    if (error.response?.status === 401 || error.response?.status === 403) {
                        removeAccessToken()
                        setUser(null)

                        logout()
                    }

                }
            }

            setLoading(false)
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