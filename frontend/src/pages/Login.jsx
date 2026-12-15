import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { loginApi } from '../auth/authApi.jsx'
import { setAccessToken } from '../auth/axiosInstance'

export default function Login() {
  const navigate = useNavigate()

  const [userId, setUserId] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  
  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')

    try {
      const result = await loginApi({
        userId,
        name,
        password
      })

      // axiosInstance에도 토큰 설정
      setAccessToken(result.accessToken)

      // 사용자 저장
      sessionStorage.setItem('userId', result.userId)
      sessionStorage.setItem('userName', result.name)

      // 로그인 인증 성공 후
      navigate('/dashboard')

    } catch (error) {
      setError(
        error.response?.data?.message ||
        '아이디 또는 비밀번호를 확인해주세요.'
      )
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center
                    bg-slate-100 px-4">

      <div className="w-full max-w-md bg-white
                      rounded-2xl shadow-xl p-8">

        <div className="text-center mb-8">
          <div className="text-4xl mb-3">🔐</div>

          <h1 className="text-3xl font-bold text-slate-800">
            Welcome Back
          </h1>

          <p className="text-slate-500 mt-2">
            로그인 후 서비스를 이용하세요.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">

          <div>
            <label className="block text-sm font-semibold mb-2 text-slate-700">아이디</label>

            <input
              type="text"
              value={userId}
              onChange={e => setUserId(e.target.value)}
              placeholder="아이디 입력"
              required
              className="w-full border border-slate-300
                         rounded-lg px-4 py-3
                         focus:ring-2 focus:ring-blue-500
                         focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 text-slate-700">비밀번호</label>

            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="비밀번호 입력"
              required
              className="w-full border border-slate-300
                         rounded-lg px-4 py-3
                         focus:ring-2 focus:ring-blue-500
                         focus:outline-none"
            />
          </div>

          {error && (
            <p className="text-red-500 text-sm">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-blue-600 text-white
                       py-3 rounded-lg font-semibold
                       hover:bg-blue-700 transition"
          >
            로그인
          </button>

        </form>

        <div className="text-center mt-6 text-sm">
          계정이 없으신가요?
          <Link
            to="/signup"
            className="text-blue-600 font-semibold ml-2"
          >
            회원가입
          </Link>
        </div>

      </div>
    </div>
  )
}