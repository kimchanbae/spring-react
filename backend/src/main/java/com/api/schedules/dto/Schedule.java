package com.api.schedules.dto;

import java.time.LocalDateTime;

import com.api.users.entity.User;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;


@Entity
@Table(name = "schedules")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Schedule {
	@Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

	@ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
	private User user;
	
    @Column(nullable = false, length = 200)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String content;

    @Column(nullable = false, length = 50)
    private String category;
    
    @Column(length = 20)
    private String color;
    
	@Column(nullable = false)
	private LocalDateTime start_date;
	
	@Column(nullable = false)
	private LocalDateTime end_date;
   
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(nullable = false)
    private LocalDateTime updatedAt;

    
    @PrePersist
    void onCreate() {
        createdAt = updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    void onUpdate() {
        updatedAt = LocalDateTime.now();
    }


    @Builder
    public Schedule(String title, String content, String category, String color,  LocalDateTime start_date, LocalDateTime end_date) {
        this.title = title;
        this.content = content;
        this.category = category;
        this.color = color;
        this.start_date = start_date;
        this.end_date = end_date;
    }

    public void update(String title, String content, String category, String color, LocalDateTime start_date, LocalDateTime end_date) {
    	this.title = title;
        this.content = content;
        this.category = category;
        this.color = color;
        this.start_date = start_date;
        this.end_date = end_date;
    }
    
}
