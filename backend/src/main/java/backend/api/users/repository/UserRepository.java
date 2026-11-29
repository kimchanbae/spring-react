package backend.api.users.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import backend.api.users.dto.User;

public interface UserRepository extends JpaRepository<User, Long> {

	List<User> findAllByOrderByIdDesc();
	
	List<User> findByNameContainingIgnoreCaseOrEmailContainingIgnoreCaseOrderByIdDesc(String name, String email);
	
}
