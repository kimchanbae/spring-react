package com.api.users.service;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.api.users.entity.User;
import com.api.users.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CustomUserDetailsService implements UserDetailsService {

	private final UserRepository userRepository;

	@Override
	public UserDetails loadUserByUsername(String userId) {
		User user = userRepository.findByUserId(userId)
				.orElseThrow(() -> new UsernameNotFoundException("사용자를 찾을 수 없습니다."));

		// 계정 사용 여부 확인
		if (user.getIsUseYn() != 'Y') {
			throw new UsernameNotFoundException("사용할 수 없는 계정입니다.");
		}

		// 관리자 및 일반 사용자 권한 구분
//		String role = user.getRole().equals("ADMIN") ? "ROLE_ADMIN" : "ROLE_USER";
//
//		return org.springframework.security.core.userdetails.User.withUsername(user.getUserId())
//				.password(user.getPassword()).authorities(role).build();
		
		return user;
	}

}
