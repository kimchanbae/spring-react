package com.api.schedules.dto;

import java.time.LocalDateTime;

public record ScheduleResponse(Long id, String title, String content, LocalDateTime start_date, LocalDateTime end_date, LocalDateTime createdAt,
		LocalDateTime updatedAt) {

//	public static ScheduleResponse from(Schedule m) {
//		return new ScheduleResponse(m);
//	}
	
}
