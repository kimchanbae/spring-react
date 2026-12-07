package com.api.users.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.api.users.dto.ListUserResponse;
import com.api.users.entity.User;
import com.api.users.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class UserService {
	
	private final UserRepository userRepository;
	
	public ListUserResponse list(String q) { 
        List<User> users = (q == null || q.isBlank())
        		? userRepository.findAllByOrderByCreatedAtDesc()
                : userRepository.findByUserIdContainingIgnoreCaseOrNameContainingIgnoreCaseOrderByCreatedAtDesc(q.trim(), q.trim());
        
        long totalCount = userRepository.count();
        long useCount = userRepository.countByIsUseYn('Y');
        long unsedCount = userRepository.countByIsUseYn('N');
        
        return new ListUserResponse (users, totalCount, useCount, unsedCount);
    }
	
}
