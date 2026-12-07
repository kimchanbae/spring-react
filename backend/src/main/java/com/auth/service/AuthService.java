package com.auth.service;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.api.users.entity.User;
import com.api.users.repository.UserRepository;
import com.auth.dto.AuthResponse;
import com.auth.dto.LoginRequest;
import com.auth.dto.SignupRequest;
import com.jwt.JwtProvider;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuthService {

	private final AuthenticationManager authenticationManager;
	private final JwtProvider jwtProvider;
	private final UserRepository userRepository;
	private final PasswordEncoder passwordEncoder;

	
	public AuthResponse login(LoginRequest request) {
		Authentication authentication = authenticationManager
				.authenticate((new UsernamePasswordAuthenticationToken(request.getUserId(), request.getPassword())));
		
		/* 사용자 조회 */
		User user = userRepository.findByUserId(request.getUserId()).orElseThrow();
		
		/* jwt 토큰생성 */
		String accessToken = jwtProvider.createAccessToken(user.getUserId());
		
		return new AuthResponse(accessToken, user.getUserId(), user.getName(), user.getRole().name());
	}
	
	public void signup(SignupRequest request) {
		// 중복 아이디 확인
		if(userRepository.findByUserId(request.getUserId()).isPresent()) {
			throw new IllegalArgumentException("이미 존재하는 아이디입니다.");
		}
		
		// 비밀번호 암호화 및 사용자 생성
		User user = User.builder().userId(request.getUserId()).password(passwordEncoder.encode(request.getPassword())).
				name(request.getName()).build();
				
		userRepository.save(user);
	}

}
