package backend.api.users.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import backend.api.users.dto.ListUserResponse;
import backend.api.users.dto.User;
import backend.api.users.dto.UserResponse;
import backend.api.users.repository.UserRepository;

@Service
@Transactional(readOnly = true)
public class UserService {
	
	private final UserRepository userRepository;
	
	public UserService(UserRepository userRepository) {
		this.userRepository = userRepository;
	}
	
	public ListUserResponse list(String q) { 
        List<User> users = (q == null || q.isBlank())
        		? userRepository.findAllByOrderByCreatedAtDesc()
                : userRepository.findByNameContainingIgnoreCaseOrEmailContainingIgnoreCaseOrderByIdDesc(q.trim(), q.trim());
        
        List<UserResponse> userList = users.stream().map(UserResponse::from).toList();
        
        long totalCount = userRepository.count();
        long useCount = userRepository.countByIsUseYn('Y');
        long unsedCount = userRepository.countByIsUseYn('N');
        
        return new ListUserResponse (userList, totalCount, useCount, unsedCount);
    }
	
}
