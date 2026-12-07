package com.api.users.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.api.users.entity.User;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

	long count();
	long countByIsUseYn(char isUseYn);
	
	Optional<User> findByName(String name);
	Optional<User> findByUserId(String userId);
	
	List<User> findAllByOrderByIdDesc();
	List<User> findAllByOrderByCreatedAtDesc(); 
	
	List<User> findByUserIdContainingIgnoreCaseOrNameContainingIgnoreCaseOrderByCreatedAtDesc(String userId, String name);
	
	boolean existsByName(String name);
	
	User save(User user);
	
}
