package com.api.schedules.repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.api.schedules.entity.Schedule;
import com.api.users.entity.User;


public interface ScheduleRepository extends JpaRepository<Schedule, Long> {

	@Query("""
        SELECT s FROM Schedule s
        WHERE s.user.id = :userId
        AND s.startDate < :end
        AND s.endDate >= :start
        ORDER BY s.startDate
    """)
    List<Schedule> findCalendarSchedules(
        @Param("userId") Long userId,
        @Param("startDate") LocalDateTime start,
        @Param("endDate") LocalDateTime end
    );
	
	long count();
	long countByUser(User user);
	
	List<Schedule> findByUser(User user);
	List<Schedule> findByUserAndTitleContainingIgnoreCase(User user, String title);
	List<Schedule> findByTitleContainingIgnoreCaseOrContentContainingIgnoreCaseOrderByIdDesc(String title, String content);
	
	List<Schedule> findAllByOrderByIdDesc();
	List<Schedule> findAllByOrderByCreatedAtDesc();
	
	Optional<Schedule> findByIdAndUser(Long id, User user);
	
}
