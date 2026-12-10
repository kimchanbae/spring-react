import axios from 'axios'

let accessToken = null

// jwt 토큰 설정
export const setAccessToken = (token) => {
  accessToken = token
}

// jwt 토큰 가져오기
export const getAccessToken = () => accessToken

const axiosInstance = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  }
})

// 요청 인터셉터
axiosInstance.interceptors.request.use(config => {
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`
  }

  return config
})

export default axiosInstance