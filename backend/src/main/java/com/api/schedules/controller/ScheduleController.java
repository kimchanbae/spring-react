package com.api.schedules.controller;

import java.util.HashMap;
import java.util.Map;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.api.schedules.dto.ListScheduleResponse;
import com.api.schedules.service.ScheduleService;

@RestController
@RequestMapping("/api/schedules")
public class ScheduleController {
	
	private final ScheduleService scheduleService;
	
	public ScheduleController(ScheduleService scheduleservice) {
		this.scheduleService = scheduleservice;
	}
	
	/* 목록 조회 */
	@GetMapping
	public ListScheduleResponse list(@RequestParam(required = false) String q) {
		ListScheduleResponse list = scheduleService.list(q);
		return list;
	}
	
	/* 단건 조회 */
	@GetMapping("/{id}")
	public Map<String, Object> postList(@RequestBody Map paramMap) {
		Map<String, Object> map = new HashMap<>(); 
		
		return map;
	}
	
	/* 등록 */
	@PostMapping
	public Map<String, Object> save(@RequestBody Map paramMap) {
		Map<String, Object> resMap = new HashMap<>();
		
		try {
			
		} catch (Exception e) {
			// TODO: handle exception
			resMap.put("message", e.getMessage());
		}
		
		return resMap;
	}
	
	/* 수정 */
	@PutMapping("/{id}")
	public Map<String, Object> getView(@RequestParam Map paramMap) {
		Map<String, Object> map = new HashMap<>(); 
		
		return map;
	}
	
	/* 삭제 */
	@DeleteMapping("/{id}")
	public Map<String, Object> postView(@RequestBody Map paramMap) {
		Map<String, Object> map = new HashMap<>(); 
		
		return map;
	}
	
}
