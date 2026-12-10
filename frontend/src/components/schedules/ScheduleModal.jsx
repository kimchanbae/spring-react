import { useEffect, useState } from "react";
import { X } from "lucide-react";

const initial = {
    title: '',
    content: '',
    startDate: '',
    endDate: '',
    category: '업무',
    status: 'TODO',
    priority: 'MEDIUM'
}

const toInputDate = value => {
    if (!value) return ''
    const d = new Date(value)
    const pad = n => String(n).padStart(2, '0')
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
}

export default function ScheduleModal({
    isOpen, onClose, onSave, selected, schedule
}) {
    const [form, setForm] = useState(initial)

    useEffect(() => {
        if (isOpen) {
            setForm(selected ? {
                ...selected,
                startDate: toInputDate(selected.startDate),
                endDate: toInputDate(selected.endDate)
            } : initial)
        }
    }, [isOpen, selected, schedule])

    if (!isOpen) return null

    const change = e => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const submit = async (e) => {
        e.preventDefault()

        if (new Date(form.endDate) < new Date(form.startDate)) {
            alert('종료일을 시작일 이후로 설정해주세요.')
            return
        }

        onSave(
            form,
            schedule?.id
        )
    }

    const field = "w-full rounded-xl border border-slate-200 p-3 text-sm focus:border-violet-500"

    return (
        <div className="fixed inset-0 z-50 flex items-center
      justify-center bg-slate-950/40 p-4">
            <form onSubmit={submit}
                className="max-h-[90vh] w-full max-w-lg
        overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">

                <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-xl font-bold">
                        {selected ? '일정 수정' : '새 일정 등록'}
                    </h2>
                    <button type="button" onClick={onClose}>
                        <X />
                    </button>
                </div>

                <div className="space-y-4">
                    <div>
                        <label className="mb-2 block text-sm font-medium">
                            일정 제목 *
                        </label>
                        <input className={field} name="title"
                            value={form.title} onChange={change}
                            required placeholder="일정 제목을 입력하세요" />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium">
                            일정 내용
                        </label>
                        <textarea className={field} name="content"
                            rows="3" value={form.content}
                            onChange={change} placeholder="상세 내용" />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium">
                            시작 날짜
                        </label>
                        <input type="datetime-local" required
                            className={field} name="startDate"
                            value={form.startDate} onChange={change} />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium">
                            종료 날짜
                        </label>
                        <input type="datetime-local" required
                            className={field} name="endDate"
                            value={form.endDate} onChange={change} />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                카테고리
                            </label>
                            <select className={field} name="category"
                                value={form.category} onChange={change}>
                                <option>업무</option>
                                <option>개인</option>
                                <option>회의</option>
                                <option>공부</option>
                                <option>기타</option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                우선순위
                            </label>
                            <select className={field} name="priority"
                                value={form.priority} onChange={change}>
                                <option value="HIGH">높음</option>
                                <option value="MEDIUM">보통</option>
                                <option value="LOW">낮음</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium">
                            진행 상태
                        </label>
                        <select className={field} name="status"
                            value={form.status} onChange={change}>
                            <option value="TODO">예정</option>
                            <option value="IN_PROGRESS">진행 중</option>
                            <option value="COMPLETED">완료</option>
                        </select>
                    </div>
                </div>

                <div className="mt-7 flex gap-3">
                    <button type="button" onClick={onClose}
                        className="flex-1 rounded-xl border border-slate-200 py-3">
                        취소
                    </button>
                    <button className="flex-1 rounded-xl
            bg-violet-600 py-3 font-semibold text-white
            hover:bg-violet-700">
                        저장하기
                    </button>
                </div>
            </form>
        </div>
    );
}