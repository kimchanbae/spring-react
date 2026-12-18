import React, { useEffect, useState, useCallback, useMemo } from "react";
import { getAccessToken } from "../../auth/axiosInstance";
import { fmt } from "../../common/Date";

function Users() {
	const [users, setUsers] = useState([])
	const [summary, setSummary] = useState({totalCount: 0, useCount: 0, unsedCount: 0})
	const [query, setQuery] = useState('')
	const [editing, setEditing] = useState(null)   // 수정 중인 회원 (null이면 신규 등록)
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState('')

	const BASE_API = '/api/users'

	const memberApi = {
		list: (q = '') => request(`${BASE_API}?q=${encodeURIComponent(q)}`),
		create: (body) => request(`${BASE_API}`, { method: 'POST', body: JSON.stringify(body) }),
		update: (id, body) => request(`${BASE_API}/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
		remove: (id) => request(`${BASE_API}/${id}`, { method: 'DELETE' })
	}

	const load = useCallback(async (q) => {
		setLoading(true)
		setError('')

		try {
			const userData = await memberApi.list(q)
			setUsers(userData.users ?? [])

			setSummary({
				totalCount: userData.totalCount ?? 0, 
				useCount: userData.useCount ?? 0,
				unsedCount: userData.unsedCount ?? 0
			})
		} catch (e) {
			setError('목록을 불러오지 못했습니다. 서버가 실행 중인지 확인하세요.')
		} finally {
			setLoading(false)
		}
	}, [])

	const request = async (url, options = {}) => {
		const accessToken = getAccessToken();
		
		const res = await fetch(url, {
			method: 'GET',
			headers: { 
				'Content-Type': 'application/json', 
				'Authorization': `Bearer ${accessToken}`
			},
			...options,
		})

		if (res.status === 204) return null

		const data = await res.json().catch(() => ({}))

		if (!res.ok) {
			const err = new Error(data.message || '요청에 실패했습니다.')
			err.fields = data.fields || {}
			err.status = res.status
			throw err
		}
		return data
	}

	const [field, setField] = useState('all');
	const [keyword, setKeyword] = useState('');
	const [applied, setApplied] = useState({ field: 'all', keyword: '' })

	const FIELD_OPTIONS = [
		{ value: 'all', label: '전체' },
		{ value: 'name', label: '이름' },
		{ value: 'email', label: '이메일' },
		{ value: 'phone', label: '전화번호' },
	]

	const handleSubmit = (e) => {
		e.preventDefault();		// 새로고침 방지, Enter 키 검색 지원
		load(keyword);
	}

	const handleReset = () => {
		setField('all');
		setKeyword('');
		setApplied({ field: 'all', keyword: '' })
	}

	// 검색 결과 (users 또는 applied가 바뀔 때만 계산)
	const filtered = useMemo(() => {
		const kw = applied.keyword.trim().toLowerCase()
		if (!kw) return users

		return users.filter((u) => {
			const target =
				applied.field === 'all'
					? [u.name, u.email, u.phone]
					: [u[applied.field]]
			return target.some((v) => String(v ?? '').toLowerCase().includes(kw))
		})
	}, [users, applied])

	useEffect(() => {
		// 검색어 변경 시 300ms 후 조회
		const t = setTimeout(() => load(query), 300)
		return () => clearTimeout(t)
	}, [query, load])

	if (loading && users.length === 0) return <p className="empty">불러오는 중…</p> 

	return (
		<div>
			<div class="grid grid-cols-3 gap-4">
				<div class="bg-gray-50 rounded-xl shadow-md p-6">
					<h3 class="text-lg font-bold text-green-500">총 회원</h3>
					<p class="text-green-500 font-bold">{summary.totalCount} 건</p>
				</div>

				<div class="bg-gray-50 rounded-xl shadow-md p-6">
					<h3 class="text-lg font-bold text-blue-500">사용 회원</h3>
					<p class="text-blue-500 font-bold">{summary.useCount} 건</p>
				</div>

				<div class="bg-gray-50 rounded-xl shadow-md p-6">
					<h3 class="text-lg font-bold text-red-300">미사용 회원</h3>
					<p class="text-red-300 font-bold">{summary.unsedCount} 건</p>
				</div>
			</div>

			<h2 className="mb-4 text-xl font-bold text-gray-800 mt-7">회원 검색</h2>

			{/* 검색 폼 */}
			<form
				onSubmit={handleSubmit}
				className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:flex-row"
			>
				<select
					value={field}
					onChange={(e) => setField(e.target.value)}
					className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 sm:w-32"
				>
					{FIELD_OPTIONS.map((o) => (
						<option key={o.value} value={o.value}>
							{o.label}
						</option>
					))}
				</select>

				<div className="relative flex-1">
					<svg
						className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
						fill="none"
						stroke="currentColor"
						strokeWidth="2"
						viewBox="0 0 24 24"
					>
						<circle cx="11" cy="11" r="7" />
						<path d="m20 20-3.5-3.5" strokeLinecap="round" />
					</svg>
					<input
						type="text"
						value={keyword}
						onChange={(e) => setKeyword(e.target.value)}
						placeholder="검색어를 입력하세요"
						className="w-full rounded-lg border border-gray-300 py-2 pl-9 pr-3 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
					/>
				</div>

				<div className="flex gap-2">
					<button
						type="submit"
						disabled={loading}
						className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
					>
						검색
					</button>
					<button
						type="button"
						onClick={handleReset}
						className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
					>
						초기화
					</button>
				</div>
			</form>

			<h2 className="mb-4 text-xl font-bold text-gray-800 mt-7">회원 목록</h2>

			{/* 결과 개수 */}
			<p className="mt-4 text-sm text-gray-500">
				총 <span className="font-semibold text-blue-600">{filtered.length}</span> 건
			</p>

			<div className="grid overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm mt-4">
				<table className="w-full border-collapse text-left text-sm">
					<thead className="bg-gray-100 text-gray-600 text-center">
						<tr>
							<th className="px-5 py-4 font-semibold">이름</th>
							<th className="px-5 py-4 font-semibold">이메일</th>
							<th className="px-5 py-4 font-semibold">전화번호</th>
							<th className="px-5 py-4 font-semibold">가입일</th>
							<th className="px-5 py-4 font-semibold">사용여부</th>
							<th className="px-5 py-4 font-semibold">변경</th>
							<th className="px-5 py-4 font-semibold">권한</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-100">
						{users.length === 0 ? (
							<tr>
								<td className="px-5 py-4 font-bold text-gray-500 text-center" colSpan={6}>조건에 맞는 회원이 없습니다.</td>
							</tr>
						) : (
						users.map((m) => (
							<tr key={m.id}>
								<td className="px-5 py-4">{m.name}</td>
								<td className="px-5 py-4">{m.email}</td>
								<td className="px-5 py-4 text-center">{m.phone || '-'}</td>
								<td className="px-5 py-4 text-center">{fmt(m.createdAt, "YYYY-MM-DD HH:mm:ss")}</td>
								<td className="px-5 py-4 text-center">{m.isUseYn === 'Y' ? '사용' : '미사용'}</td>
								<td className="px-5 py-4 row-actions text-center">
									<button className="rounded-lg px-2 py-1 bg-blue-500 text-sm text-white" onClick={() => onEdit(m)}>수정</button>
									<button className="ml-3 rounded-lg px-3 py-1 bg-red-500 text-sm text-white" onClick={() => onDelete(m)}>삭제</button>
								</td>
								<td className="px-5 py-4 text-center">{m.role === 'USER' ? '사용자' : '관리자'}</td>
							</tr>
						)))}
					</tbody>
				</table>
			</div>
		</div>
	);
}

export default Users;