package com.api.schedules.service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.api.schedules.dto.ScheduleCountResponse;
import com.api.schedules.dto.ScheduleRequest;
import com.api.schedules.dto.ScheduleResponse;
import com.api.schedules.entity.Schedule;
import com.api.schedules.entity.Schedule.SchedulePriority;
import com.api.schedules.entity.Schedule.ScheduleStatus;
import com.api.schedules.repository.ScheduleRepository;
import com.api.users.entity.User;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional
public class ScheduleService {

	private final ScheduleRepository scheduleRepository;

	public List<ScheduleResponse> list(User user, String keyword, String priority, String status,
			LocalDateTime startDate, LocalDateTime endDate) {
		
		List<Schedule> list;
		
//		if (startDate == null || endDate == null || !startDate.isBefore(endDate)) {
//			throw new IllegalArgumentException("조회 기간이 잘못되었습니다.");
//		}
		
		if(user != null) {
			Long userId = user.getId();
			
			if (startDate == null || endDate == null || !startDate.isBefore(endDate)) {
				list = scheduleRepository.findByUserOrderByStartDateDesc(user);
			} else {
				list = scheduleRepository.findCalendarSchedules(userId, startDate, endDate);
			}
		} else {
			list = scheduleRepository.findAllByOrderByCreatedAtDesc();
		}

		return list.stream().filter(
				s -> keyword == null || keyword.isBlank() || s.getTitle().toLowerCase().contains(keyword.toLowerCase()))
				.map(ScheduleResponse::from).toList();
	}

	public ScheduleResponse view(User user, Long id) {
		Schedule schedule = scheduleRepository.findByIdAndUser(id, user)
				.orElseThrow(() -> new IllegalArgumentException("일정이 없습니다."));

		return ScheduleResponse.from(schedule);
	}

	@Transactional
	public ScheduleResponse save(User user, ScheduleRequest request) {
		Schedule schedule = Schedule.builder()
				.user(user).title(request.getTitle()).content(request.getTitle())
				.category(request.getCategory()).priority(SchedulePriority.valueOf(request.getPriority()))
				.status(ScheduleStatus.valueOf(request.getStatus())).color(request.getColor())
				.startDate(request.getStartDate()).endDate(request.getEndDate())
				.build();

		Schedule save = scheduleRepository.save(schedule);

		return ScheduleResponse.from(save);
	}

	@Transactional
	public ScheduleResponse update(User user, Long id, ScheduleRequest request) {
		Schedule schedule = scheduleRepository.findByIdAndUser(id, user)
				.orElseThrow(() -> new IllegalArgumentException("일정을 찾을 수 없습니다."));

		schedule.setTitle(request.getTitle());
		schedule.setContent(request.getContent());
		schedule.setCategory(request.getCategory());
		schedule.setPriority(SchedulePriority.valueOf(request.getPriority()));

		if (request.getStatus() != null) {
			schedule.setStatus(ScheduleStatus.valueOf(request.getStatus()));
		}

		schedule.setColor(request.getColor());
		schedule.setStartDate(request.getStartDate());
		schedule.setEndDate(request.getEndDate());

		return ScheduleResponse.from(schedule);
	}

	@Transactional
	public void delete(User user, Long id) {
		Schedule schedule = scheduleRepository.findByIdAndUser(id, user)
				.orElseThrow(() -> new IllegalArgumentException("일정을 찾을 수 없습니다."));

		scheduleRepository.delete(schedule);
	}
	
	public List<ScheduleCountResponse> monthCount(User user, Integer startYear) {
		
		LocalDateTime startDate = LocalDate.of(startYear, 1, 1).atStartOfDay();
		LocalDateTime endDate = startDate.plusYears(1); 
		
		Long userId = user.getId();
		
		List<ScheduleCountResponse> list = scheduleRepository.findMonthCount(userId, startDate, endDate);
		
		return list;
	}
	
	public List<ScheduleCountResponse> statusCount(User user, Integer startYear) {
		
		LocalDateTime startDate = LocalDate.of(startYear, 1, 1).atStartOfDay();
		LocalDateTime endDate = startDate.plusYears(1); 
		
		Long userId = user.getId();
		
		List<ScheduleCountResponse> list = scheduleRepository.findStatusCount(userId, startDate, endDate);
		
		return list;
	}

}
