package com.api.schedules.dto;

import java.time.LocalDateTime;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ScheduleRequest {

	@NotBlank
	private String title;
	
	private String content;
	private String category;
	private String priority;
	private String status;
	private String color;
	
	private LocalDateTime startDate;
	private LocalDateTime endDate;
	
}
