package com.api.schedules.repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.api.schedules.dto.ScheduleCountResponse;
import com.api.schedules.entity.Schedule;
import com.api.users.entity.User;


public interface ScheduleRepository extends JpaRepository<Schedule, Long> {

	@Query("""
        SELECT s FROM Schedule s
        WHERE s.user.id = :userId
        AND s.startDate < :endDate
        AND s.endDate >= :startDate
        ORDER BY s.startDate
    """)
    List<Schedule> findCalendarSchedules(
        @Param("userId") Long userId,
        @Param("startDate") LocalDateTime startDate,
        @Param("endDate") LocalDateTime endDate
    );
	
	long count();
	long countByUser(User user);
	
	List<Schedule> findByUser(User user);
	List<Schedule> findByUserOrderByStartDateDesc(User user);
	List<Schedule> findByUserAndTitleContainingIgnoreCase(User user, String title);
	List<Schedule> findByTitleContainingIgnoreCaseOrContentContainingIgnoreCaseOrderByIdDesc(String title, String content);
	
	List<Schedule> findAllByOrderByIdDesc();
	List<Schedule> findAllByOrderByCreatedAtDesc();
	
	Optional<Schedule> findByIdAndUser(Long id, User user);
	
	
	@Query("""
	        SELECT 	YEAR(s.startDate) AS year,
			    	MONTH(s.startDate) AS month,
			    	COUNT(s) AS count
	        FROM Schedule s
	        WHERE s.user.id = :userId
	        AND s.startDate >= :startDate
	        AND s.endDate < :endDate
	        GROUP BY YEAR(s.startDate), MONTH(s.startDate)
	        ORDER BY YEAR(s.startDate), MONTH(s.startDate)
	    """)
    List<ScheduleCountResponse> findMonthCount(
        @Param("userId") Long userId,
        @Param("startDate") LocalDateTime startDate,
        @Param("endDate") LocalDateTime endDate
    );
	
	@Query("""
	        SELECT 	s.status AS status,
			    	COUNT(s) AS count
	        FROM Schedule s
	        WHERE s.user.id = :userId
	        AND s.startDate >= :startDate
	        AND s.endDate < :endDate
	        GROUP BY s.status
	    """)
	List<ScheduleCountResponse> findStatusCount(
        @Param("userId") Long userId,
        @Param("startDate") LocalDateTime startDate,
        @Param("endDate") LocalDateTime endDate
    );
	
}
