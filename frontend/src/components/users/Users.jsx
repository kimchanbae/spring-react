import React, { useEffect, useState, useCallback } from "react";

function User() {
	const fmt = (iso) => (iso ? new Date(iso).toLocaleDateString('ko-KR') : '')

	const [users, setUsers] = useState([])
	const [query, setQuery] = useState('')
	const [editing, setEditing] = useState(null)   // 수정 중인 회원 (null이면 신규 등록)
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState('')

	const BASE_API = '/api/users'

	const load = useCallback(async (q) => {
		setLoading(true)
		setError('')
		try {
			setUsers(await memberApi.list(q))
		} catch (e) {
			setError('목록을 불러오지 못했습니다. 서버가 실행 중인지 확인하세요.')
		} finally {
			setLoading(false)
		}
	}, [])

	const memberApi = {
		list: (q = '') => request(`${BASE_API}?q=${encodeURIComponent(q)}`),
		create: (body) => request(BASE, { method: 'POST', body: JSON.stringify(body) }),
		update: (id, body) => request(`${BASE}/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
		remove: (id) => request(`${BASE_API}/${id}`, { method: 'DELETE' }),
	}

	const request = async(url, options = {}) => {
		const res = await fetch(url, {
			headers: { 'Content-Type': 'application/json' },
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

	// 검색어 변경 시 300ms 후 조회
	useEffect(() => {
		const t = setTimeout(() => load(query), 300)
    	return () => clearTimeout(t)
	}, [query, load])

	if (loading && users.length === 0) return <p className="empty">불러오는 중…</p>
	if (users.length === 0) {
		return <div className="rounded-lg border border-dashed border-gray-300 bg-gray-50 p-10 text-center">
			조건에 맞는 회원이 없습니다. 왼쪽에서 첫 회원을 등록해 보세요.
			<p className="text-gray-500">
				조건에 맞는 회원이 없습니다.
			</p>
			<p className="mt-2 text-sm text-gray-400">
				첫 회원을 등록해 주세요.
			</p></div>
	}

	return (
		<div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
			<table className="w-full border-collapse text-left text-sm">
				<thead className="bg-gray-100 text-gray-600 text-center">
					<tr>
						<th className="px-5 py-4 font-semibold">이름</th>
						<th className="px-5 py-4 font-semibold">이메일</th>
						<th className="px-5 py-4 font-semibold">전화번호</th>
						<th className="px-5 py-4 font-semibold">가입일</th>
						<th className="px-5 py-4 font-semibold text-center">직업</th>
					</tr>
				</thead>
				<tbody className="divide-y divide-gray-100">
		 			{users.map((m) => (
		 				<tr key={m.id}>
		 					<td className="px-5 py-4">{m.name}</td>
		 					<td className="px-5 py-4">{m.email}</td>
		 					<td className="px-5 py-4 text-center">{m.phone || '-'}</td>
		 					<td className="px-5 py-4 text-center">{fmt(m.createdAt)}</td>
		 					<td className="px-5 py-4 row-actions text-center">
		 						<button className="link" onClick={() => onEdit(m)}>수정</button>
		 						<button className="link danger" onClick={() => onDelete(m)}>삭제</button>
		 					</td>
		 				</tr>
		 			))}
				</tbody>
			</table>
		</div>
	);
}

export default User;