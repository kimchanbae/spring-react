import axios from 'axios'

const axiosInstance = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  }
})

// jwt 토큰 설정
export const setAccessToken = (token) => {
  if(token) {
    sessionStorage.setItem('accessToken', token)
  } else {
    sessionStorage.setItem('accessToken')
  }
}

// jwt 토큰 가져오기
export const getAccessToken = () => {
  return sessionStorage.getItem('accessToken')
}

// jwt 토큰 삭제
export const removeAccessToken = () => {
  sessionStorage.removeItem('accessToken');
}

// 요청 인터셉터
axiosInstance.interceptors.request.use(config => {
  if(config.url === '/auth/login' || config.url === '/auth/signup') {
    return config
  }

  const accessToken = getAccessToken()
  
  if (accessToken) {
    config.headers = config.headers || {}
    config.headers.Authorization = `Bearer ${accessToken}`
  }

  return config
})

export default axiosInstance