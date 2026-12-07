package com.api.schedules.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.api.schedules.dto.Schedule;


public interface ScheduleRepository extends JpaRepository<Schedule, Long> {

	long count();
	
	List<Schedule> findAllByOrderByIdDesc();
	List<Schedule> findAllByOrderByCreatedAtDesc();
	
	List<Schedule> findByTitleContainingIgnoreCaseOrContentContainingIgnoreCaseOrderByIdDesc(String title, String content);
	
}
