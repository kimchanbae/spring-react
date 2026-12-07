import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { UserPlus } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function Signup() {

  const { signup } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    userId: '',
    password: '',
    name: ''
  })

  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {

    e.preventDefault()
    setError('')
    setSubmitting(true)

    try {
      await signup(form)

      alert('회원가입이 완료되었습니다.')

      navigate('/login')

    } catch (err) {
      setError(
        err.response?.data?.message ||
        '회원가입에 실패했습니다.'
      )

    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center
                    bg-slate-100 px-4">

      <div className="w-full max-w-md bg-white
                      rounded-2xl shadow-xl p-8">

        <div className="text-center mb-8">

          <div className="inline-flex bg-blue-100
                          p-4 rounded-xl mb-4">
            <UserPlus className="text-blue-600" size={32} />
          </div>

          <h1 className="text-3xl font-bold text-slate-800">
            Create Account
          </h1>

          <p className="text-slate-500 mt-2">
            새로운 계정을 생성하세요.
          </p>

        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="block font-semibold text-sm mb-2">
              이름
            </label>

            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="이름 입력"
              required
              className="w-full border rounded-lg px-4 py-3
                         focus:ring-2 focus:ring-blue-500
                         outline-none"
            />
          </div>

          <div>
            <label className="block font-semibold text-sm mb-2">
              아이디
            </label>

            <input
              name="userId"
              value={form.userId}
              onChange={handleChange}
              placeholder="아이디 입력 (4~50자)"
              minLength={4}
              maxLength={50}
              required
              className="w-full border rounded-lg px-4 py-3
                         focus:ring-2 focus:ring-blue-500
                         outline-none"
            />
          </div>

          <div>
            <label className="block font-semibold text-sm mb-2">
              비밀번호
            </label>

            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="비밀번호 입력 (8자 이상)"
              minLength={8}
              maxLength={100}
              required
              autoComplete="new-password"
              className="w-full border rounded-lg px-4 py-3
                         focus:ring-2 focus:ring-blue-500
                         outline-none"
            />
          </div>

          {error && (
            <div className="bg-red-50 text-red-600
                            rounded-lg p-3 text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-blue-600 text-white
                       py-3 rounded-lg font-semibold
                       hover:bg-blue-700 disabled:opacity-50"
          >
            {submitting ? '가입 중...' : '회원가입'}
          </button>

        </form>

        <div className="text-center mt-6 text-sm text-slate-500">
          이미 계정이 있으신가요?

          <Link
            to="/login"
            className="text-blue-600 font-semibold ml-2"
          >
            로그인
          </Link>
        </div>

      </div>
    </div>
  )
}