package com.api.schedules.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.api.schedules.dto.ListScheduleResponse;
import com.api.schedules.dto.Schedule;
import com.api.schedules.repository.ScheduleRepository;

@Service
@Transactional(readOnly = true)
public class ScheduleService {
	
	private final ScheduleRepository scheduleRepository;
	
	public ScheduleService(ScheduleRepository scheduleRepository) {
		this.scheduleRepository = scheduleRepository;
	}
	
	public ListScheduleResponse list(String q) { 
        List<Schedule> list = (q == null || q.isBlank())
        		? scheduleRepository.findAllByOrderByCreatedAtDesc()
                : scheduleRepository.findByTitleContainingIgnoreCaseOrContentContainingIgnoreCaseOrderByIdDesc(q.trim(), q.trim());
        
//        List<ScheduleResponse> response = list.stream().map(ScheduleResponse::from).toList();
        
        long totalCount = scheduleRepository.count();
        
        return new ListScheduleResponse (list, totalCount);
    }
	
}
