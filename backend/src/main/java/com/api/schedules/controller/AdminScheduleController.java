package com.api.schedules.controller;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.api.schedules.dto.ScheduleCountResponse;
import com.api.schedules.service.ScheduleService;
import com.api.users.entity.User;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/admin/schedules")
@RequiredArgsConstructor
public class AdminScheduleController {

	private final ScheduleService scheduleService;

	/* 월별 카운트 */
	@GetMapping("/monthCount")
	public List<ScheduleCountResponse> monthCount(@AuthenticationPrincipal User user, @RequestParam(required = false) Integer startYear) {
		
		if(startYear == null) {
			startYear = LocalDateTime.now().getYear();
		}
		
		List<ScheduleCountResponse> list = scheduleService.monthCount(user, startYear);
		
		return list;
	}

	/* 진행상태 카운트 */
	@GetMapping("/statusCount")
	public List<ScheduleCountResponse> statusCount(@AuthenticationPrincipal User user, @RequestParam(required = false) Integer startYear) {
		
		if(startYear == null) {
			startYear = LocalDateTime.now().getYear();
		}
		
		List<ScheduleCountResponse> list = scheduleService.statusCount(user, startYear);
		
		return list;
	}

}
