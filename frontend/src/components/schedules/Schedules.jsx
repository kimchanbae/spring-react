import React, { useEffect, useState, useCallback, useMemo } from "react";
import { getAccessToken } from "../../auth/axiosInstance";
import ScheduleModal from "./ScheduleModal";

import { ChevronLeft, ChevronRight } from "lucide-react";

function Schedules() {
	const colors = {
		TODO: 'bg-blue-100 text-blue-700',
		IN_PROGRESS: 'bg-amber-100 text-amber-700',
		COMPLETED: 'bg-emerald-100 text-emerald-700'
	}

	const weekdays = ['일', '월', '화', '수', '목', '금', '토']

	const [current, setCurrent] = useState(new Date())
	const [schedules, setSchedules] = useState([]);

	const year = current.getFullYear()
	const month = current.getMonth()

	const days = useMemo(() => {
		const first = new Date(year, month, 1).getDay()
		const count = new Date(year, month + 1, 0).getDate()

		return [
			...Array(first).fill(null),
			...Array.from({ length: count }, (_, i) => i + 1)
		]
	}, [year, month])

	const getDaySchedules = day => {
		if (!day) return []

		return schedules.filter(s => {
			const d = new Date(s.startDate)
			return d.getFullYear() === year &&
				d.getMonth() === month &&
				d.getDate() === day
		})
	}

	const today = new Date()

	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');

	const BASE_API = "/api/schedules"

	const scheduleApi = {
		list: (params) => request(`${BASE_API}?${params.toString()}`, { method: 'GET' }),
		create: (body) => request(`${BASE_API}`, { method: 'POST', body: JSON.stringify(body) }),
		update: (id, body) => request(`${BASE_API}/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
		remove: (id) => request(`${BASE_API}/${id}`, { method: 'DELETE' })
	}

	const load = useCallback(async () => {
		setLoading(true)
		setError('')

		const startDate = year + "-" + parseInt(month + 1) + "-" + "01T00:00:00";
		const endDate = year + "-" + parseInt(month + 1) + "-" + new Date(year, month + 1, 0).getDate() + "T23:59:59";

		try {
			const q = new URLSearchParams();
			q.append("startDate", startDate);
			q.append("endDate", endDate);

			const data = await scheduleApi.list(q);

			setSchedules(data);

		} catch (e) {
			setError('목록을 불러오지 못했습니다. 서버가 실행 중인지 확인하세요.')
		} finally {
			setLoading(false)
		}
	}, [])

	const request = async (url, options = {}) => {
		const accessToken = getAccessToken();

		const res = await fetch(url, {
			...options,
			headers: {
				'Content-Type': 'application/json',
				'Authorization': `Bearer ${accessToken}`,
				...options.headers
			},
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

	useEffect(() => {
		// 검색어 변경 시 300ms 후 조회
		const t = setTimeout(() => load(), 300)
		return () => clearTimeout(t)
	}, [load])

	const [modelOpen, setModelOpen] = useState(false);
	const [selectedDate, setSelectedDate] =useState(null);
	const [selectedSchedule, setSelectedSchedule] = useState(null);

	// 제목 클릭
	const onSelect = (item) => {
		setSelectedSchedule(item);
		setSelectedDate(new Date(item.startDate));
		setModelOpen(true);
	}
	
	// 날짜 클릭
	const onDateSelect = (date) => {
		setSelectedDate(date);
		setSelectedSchedule(null);
		setModelOpen(true);
	}

	const handleSave = async(form, id) => {
		try {
			const body = {
				...form,
				startDate: form.startDate + ':00',
				endDate: form.endDate + ':00'
			}

			if(id) {
				await scheduleApi.update(id, body);
			} else {
				await scheduleApi.create(body);
			}

			setModelOpen(false);
			await load();
			
		} catch(e) {
			console.error(e);
			setError("일정 저장에 실패했습니다");
		}
	}

	if (loading && schedules.length === 0) return <p className="empty">불러오는 중…</p>

	return (
		<div className="rounded-2xl border border-slate-100
      bg-white p-5 shadow-sm">
			<div className="mb-6 flex items-center justify-between">
				<h2 className="text-xl font-bold">
					{year}년 {month + 1}월
				</h2>

				<div className="flex gap-2">
					<button onClick={() => setCurrent(
						new Date(year, month - 1, 1)
					)} className="rounded-lg border p-2">
						<ChevronLeft size={18} />
					</button>

					<button onClick={() => setCurrent(new Date())}
						className="rounded-lg border px-3 text-sm">
						오늘
					</button>

					<button onClick={() => setCurrent(
						new Date(year, month + 1, 1)
					)} className="rounded-lg border p-2">
						<ChevronRight size={18} />
					</button>
				</div>
			</div>

			<ScheduleModal isOpen={modelOpen} onClose={() => setModelOpen(false)} onSave={handleSave} selected={selectedDate} schedule={selectedSchedule} />

			<div className="grid grid-cols-7 gap-1">
				{weekdays.map((day, i) => (
					<div key={day} className={`py-3 text-center
            text-sm font-semibold ${i === 0 ? 'text-red-500' :
							i === 6 ? 'text-blue-500' : 'text-slate-500'
						}`}>
						{day}
					</div>
				))}

				{days.map((day, index) => {
					const items = getDaySchedules(day)
					const isToday = day &&
						today.getFullYear() === year &&
						today.getMonth() === month &&
						today.getDate() === day

					return (
						<div key={index}
							onClick={() => day && onDateSelect(
								new Date(year, month, day)
							)}
							className="min-h-28 cursor-pointer rounded-lg
                border border-slate-100 p-2 hover:bg-violet-50">

							{day && (
								<>
									<div className={`mb-2 flex h-7 w-7
                    items-center justify-center rounded-full
                    text-sm ${isToday
											? 'bg-violet-600 font-bold text-white'
											: 'text-slate-700'
										}`}>
										{day}
									</div>

									<div className="space-y-1">
										{items.slice(0, 3).map(item => (
											<button key={item.id}
												onClick={e => {
													e.stopPropagation()
													onSelect(item)
												}}
												className={`block w-full truncate rounded-md
                          px-1 py-1 text-left text-[10px] font-medium
                          ${colors[item.status] || colors.TODO}`}>
												{item.title}
											</button>
										))}

										{items.length > 3 && (
											<p className="text-[10px] text-slate-400">
												+{items.length - 3}개 더보기
											</p>
										)}
									</div>
								</>
							)}
						</div>
					)
				})}
			</div>
		</div>
	);
}

export default Schedules;