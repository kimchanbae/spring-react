package com.api.schedules.dto;

import java.time.LocalDateTime;

import com.api.schedules.entity.Schedule;

public record ScheduleResponse(Long id, String title, String content, String category, String priority, String status,
		LocalDateTime startDate, LocalDateTime endDate) {

	public static ScheduleResponse from(Schedule m) {
		return new ScheduleResponse(m.getId(), m.getTitle(), m.getContent(), m.getCategory(), m.getPriority().name(),
				m.getStatus().name(), m.getStartDate(), m.getEndDate());
	}

}
