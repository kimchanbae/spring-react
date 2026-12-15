package com.api.schedules.dto;


public interface ScheduleCountResponse {

	Integer getYear();
	Integer getMonth();
	
	String getStatus();
	
	Long getCount();
	
}
