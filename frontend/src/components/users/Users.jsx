import React from "react";

function User({ users=[], loading, selectedId, onEdit, onDelete }) {
	if (loading && users.length === 0) return <p className="empty">불러오는 중…</p>
	// if (users.length === 0) {
	// 	return <div className="rounded-lg border border-dashed border-gray-300 bg-gray-50 p-10 text-center">
	// 		조건에 맞는 회원이 없습니다. 왼쪽에서 첫 회원을 등록해 보세요.
	// 		<p className="text-gray-500">
	// 			조건에 맞는 회원이 없습니다.
	// 		</p>
	// 		<p className="mt-2 text-sm text-gray-400">
	// 			첫 회원을 등록해 주세요.
	// 		</p></div>
	// }

	return (
		<div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
			<table className="w-full border-collapse text-left text-sm">
				<thead className="bg-gray-50 text-gray-600">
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
						<tr key={m.id} className={m.id === selectedId ? 'selected' : ''}>
							<td>{m.name}</td>
							<td>{m.email}</td>
							<td>{m.phone || '-'}</td>
							<td>{fmt(m.createdAt)}</td>
							<td className="row-actions">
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