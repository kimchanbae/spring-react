package com.api.users.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.api.users.dto.RefreshToken;

public interface RefreshTokenRepository extends JpaRepository<RefreshToken, Long> {
	
	Optional<RefreshToken> findByTokenHash(String tokenHash);
	
	void deleteByTokenHash(String tokenHash);
	void deleteAllByUserId(Long userId);
	
}
