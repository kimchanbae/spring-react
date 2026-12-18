import React, { useEffect, useState, useCallback, useMemo } from "react";
import { ResponsiveContainer, BarChart, PieChart, CartesianGrid, XAxis, YAxis, Bar, Tooltip, Pie, Legend } from "recharts";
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
			const start = new Date(s.startDate)
			const end = new Date(s.endDate)

			const current = new Date(year, month, day)

			start.setHours(0,0,0,0)
			end.setHours(0,0,0,0)
			current.setHours(0,0,0,0)

			return current >= start && current <= end
		})
	}

	const today = new Date()

	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');

	const BASE_API = "/api/schedules"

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

	const scheduleApi = {
		list: (params) => request(`${BASE_API}?${params.toString()}`, { method: 'GET' }),
		create: (body) => request(`${BASE_API}`, { method: 'POST', body: JSON.stringify(body) }),
		update: (id, body) => request(`${BASE_API}/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
		remove: (id) => request(`${BASE_API}/${id}`, { method: 'DELETE' }),
		monthCount: (params) => request(`/api/admin/schedules/monthCount?${params.toString()}`, {method: 'GET'}),
		statusCount: (params) => request(`/api/admin/schedules/statusCount?${params.toString()}`, {method: 'GET'})
	}

	const [prevCount, setPrevCount] = useState('')
	const [nextCount, setNextCount] = useState('')

	const load = useCallback(async () => {
		setLoading(true)
		setError('')

		try {
			const q = new URLSearchParams();
			
			const data = await scheduleApi.list(q);
			setSchedules(data);

			const todayStr = today.toISOString().slice(0, 10)

			const prevScheduleCount = data.filter(item => {
				return item.endDate.slice(0, 10) < todayStr
			}).length
			setPrevCount(prevScheduleCount)

			const nextScheduleCount = data.filter(item => {
				return item.startDate.slice(0, 10) >= todayStr
			}).length
			setNextCount(nextScheduleCount)

		} catch (e) {
			setError('목록을 불러오지 못했습니다. 서버가 실행 중인지 확인하세요.')
		} finally {
			setLoading(false)
		}
	}, [year, month])

	const [monthData, setMonthData] = useState([])
	const [statusData, setStatusData] = useState([])
	const [schYear, setSchYear] = useState(year)

	const countLoad = useCallback(async () => {
		const q = new URLSearchParams();
		q.append("startYear", schYear);
		
		const monthArray = await scheduleApi.monthCount(q);

		const monthChart = Array.from({length:12}, (_, index) => {
			const month = index+1;
			const item = monthArray.find(data => data.month === month);

			return{
				month: `${month}월`,
				count: item ? item.count : 0,
				fill: '#2563eb'
			}
		})

		setMonthData(monthChart)

		const statusArray = await scheduleApi.statusCount(q);

		const statusMap = {
			TODO: {title: '진행예정', fill: '#2563eb'},
			IN_PROGRESS: {title: '진행중', fill: '#EAB308'},
			COMPLETED: {title: '진행완료', fill: '#22c55e'}
		}

		const statusChart = statusArray.map((data) => {
			return {
				title: statusMap[data.status]?.title || data.status,
				count: data.count,
				fill: statusMap[data.status]?.fill || '#2563eb'
			}
		})

		setStatusData(statusChart)
	}, [schYear])

	const handleCount = (e) => {
		setSchYear(e.target.value)
	}

	useEffect(() => {
		// 최초 로딩 시 1회 실행
		load()
		countLoad()

		// 이후 1분마다: 로딩 
        const timer = setInterval(() => {load(), countLoad()}, 60*1000);
        // 타이머 정리
		return () => clearInterval(timer);
	}, [load, countLoad])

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
		setSelectedSchedule(null);
		setSelectedDate(date);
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
			await countLoad();
			
		} catch(e) {
			console.error(e);
			setError("일정 저장에 실패했습니다");
		}
	}

	const handleRemove = async (id) => {
		await scheduleApi.remove(id)

		await load();
		await countLoad();
	}

	if (loading && schedules.length === 0) return <p className="empty">불러오는 중…</p>

	return (
		<div className="flex gap-4">
			<ScheduleModal isOpen={modelOpen} onClose={() => setModelOpen(false)} onSave={handleSave} selected={selectedDate} schedule={selectedSchedule} onRemove={handleRemove} />

			<div className="w-[55%] rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
				<div class="grid grid-cols-3 gap-6 mb-4">
					<div class="bg-gray-50 rounded-xl shadow-md p-6">
						<h3 class="text-base">전체 일정</h3>
						<p class="text-sm font-bold text-right">{schedules.length}</p>
					</div>

					<div class="bg-gray-50 rounded-xl shadow-md p-6">
						<h3 class="text-base">지난 일정</h3>
						<p class="text-sm font-bold text-right">{prevCount}</p>
					</div>

					<div class="bg-gray-50 rounded-xl shadow-md p-6">
						<h3 class="text-base">다음 일정</h3>
						<p class="text-sm font-bold text-right">{nextCount}</p>
					</div>
				</div>
				
				<div className="mb-6 flex items-center justify-between">
					<h2 className="text-xl font-bold">{year}년 {month + 1}월</h2>

					<div className="flex gap-2">
						<button onClick={() => setCurrent(
							new Date(year, month - 1, 1)
						)} className="rounded-lg border p-2">
							<ChevronLeft size={18} />
						</button>

						<button onClick={() => setCurrent(new Date())} className="rounded-lg border px-3 text-sm">오늘</button>

						<button onClick={() => setCurrent(
							new Date(year, month + 1, 1)
						)} className="rounded-lg border p-2">
							<ChevronRight size={18} />
						</button>
					</div>
				</div>

				<div className="grid grid-cols-7 gap-1">
					{weekdays.map((day, i) => (
						<div key={day} 
							className={`py-3 text-center text-sm font-semibold 
								${i === 0 ? 'bg-red-200 text-red-500' :
								i === 6 ? 'bg-blue-200 text-blue-500' : 'bg-gray-200 text-slate-500'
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
							<div key={index} onClick={() => day && onDateSelect(new Date(year, month, day))}
								className="min-h-28 cursor-pointer rounded-lg border border-slate-100 p-2 hover:bg-violet-50">

								{day && (
									<>
										<div className={`mb-2 flex h-7 w-7 items-center justify-center rounded-full text-sm 
												${isToday ? 'bg-violet-600 font-bold text-white'
												: 'text-slate-700'
											}`}>{day}
										</div>

										<div className="space-y-1">
											{items.slice(0, 3).map(item => (
												<button key={item.id}
													onClick={e => {
														e.stopPropagation() 
														onSelect(item)
													}}
													className={`block w-full truncate rounded-md px-1 py-1 text-left text-[10px] font-medium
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

			<div className="w-[40%] rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
				<div className="flex items-center justify-between">
					<h2 className="text-xl font-bold">일정현황</h2>
					<div className="flex gap-2">
						<select name="schYear" value={schYear} onChange={handleCount}
								className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 focus:border-blue-500 
								focus:outline-none focus:ring-2 focus:ring-blue-200 sm:w-32">
							<option value="2026">2026년</option>
							<option value="2027">2027년</option>
							<option value="2028">2028년</option>
						</select>						
					</div>
				</div>
				
				<div class="grid gap-6 bg-gray-50 rounded-xl shadow-md h-75 mt-7">
					<div class="h-[calc(100%-40px)]">
						<ResponsiveContainer width="100%" height="100%">
							<PieChart>
								<Pie data={statusData} dataKey="count" nameKey="title" cx="50%" cy="50%"
									outerRadius={80} label>
								</Pie>
								<Tooltip />
								<Legend />
							</PieChart>
						</ResponsiveContainer>
					</div>
				</div>

				<div class="grid gap-6 h-75 mt-7">
					<div class="bg-gray-50 rounded-xl shadow-md h-full">
						<h3 class="text-base m-5">월별</h3>
						
						<div class="h-[calc(100%-60px)]">
							<ResponsiveContainer width="100%" height="100%">
								<BarChart data={monthData}>
									<CartesianGrid strokeDasharray="3 3" />
									<XAxis dataKey="month" />
									<YAxis />
									<Tooltip formatter={(value) => [`${value}`, '건수']} />
									<Bar
										dataKey="count"
										radius={[5, 5, 0, 0]}
									/>
								</BarChart>
							</ResponsiveContainer>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

export default Schedules;