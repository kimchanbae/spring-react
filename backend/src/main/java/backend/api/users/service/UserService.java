package backend.api.users.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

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
	
	public List<UserResponse> list(String q) {
        List<User> users = (q == null || q.isBlank())
                ? userRepository.findAllByOrderByIdDesc()
                : userRepository.findByNameContainingIgnoreCaseOrEmailContainingIgnoreCaseOrderByIdDesc(q.trim(), q.trim());
        return users.stream().map(UserResponse::from).toList();
    }
	
}
