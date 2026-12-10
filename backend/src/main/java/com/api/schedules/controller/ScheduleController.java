package com.api.schedules.controller;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.api.schedules.dto.ScheduleRequest;
import com.api.schedules.dto.ScheduleResponse;
import com.api.schedules.service.ScheduleService;
import com.api.users.entity.User;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/schedules")
@RequiredArgsConstructor
public class ScheduleController {

	private final ScheduleService scheduleService;

	/* 목록 조회 */
	@GetMapping
	public List<ScheduleResponse> list(@AuthenticationPrincipal User user, 
			@RequestParam(required = false) String keyword, 
			@RequestParam(required = false) String priority, 
			@RequestParam(required = false) String status, 
			@RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime startDate, 
			@RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime endDate) {
		
		List<ScheduleResponse> list = scheduleService.list(user, keyword, priority, status, startDate, endDate);
		
		return list;
	}

	/* 단건 조회 */
	@GetMapping("/{id}")
	public ScheduleResponse view(@AuthenticationPrincipal User user, @PathVariable Long id) {
		return scheduleService.view(user, id);
	}

	/* 등록 */
	@PostMapping
	public ScheduleResponse save(@AuthenticationPrincipal User user, @RequestBody ScheduleRequest request) {
		return scheduleService.save(user, request);
	}

	/* 수정 */
	@PutMapping("/{id}")
	public ScheduleResponse update(@AuthenticationPrincipal User user, @PathVariable Long id,  @RequestBody ScheduleRequest request) {
		return scheduleService.update(user, id, request);
	}

	/* 삭제 */
	@DeleteMapping("/{id}")
	public void delete(@AuthenticationPrincipal User user, @PathVariable Long id) {
		scheduleService.delete(user, id);
	}

}
