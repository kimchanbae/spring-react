package com.api.dashboard.controller;

import java.util.List;
import java.util.Map;

import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.api.schedules.entity.Schedule;
import com.api.schedules.repository.ScheduleRepository;
import com.api.users.entity.User;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
public class DashboardController {

	private final ScheduleRepository scheduleRepository;

	@GetMapping("/stats")
	public Map<String, Long> getStats(@AuthenticationPrincipal User user) {
		List<Schedule> schedules = scheduleRepository.findByUser(user);

		long total = schedules.size();
		
		long completed = schedules.stream().filter(s -> s.getStatus() == Schedule.ScheduleStatus.COMPLETED).count();
		long inProgress = schedules.stream().filter(s -> s.getStatus() == Schedule.ScheduleStatus.IN_PROGRESS).count();
		long todo = schedules.stream().filter(s -> s.getStatus() == Schedule.ScheduleStatus.TODO).count();

		return Map.of("total", total, "completed", completed, "inProgress", inProgress, "todo", todo);
	}

}
