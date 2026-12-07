package com.config;

import java.io.IOException;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import com.jwt.JwtProvider;

import io.jsonwebtoken.JwtException;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor
public class JwtAuthenticationFilter extends OncePerRequestFilter {

	private final JwtProvider jwtProvider;
	private final UserDetailsService userDetailsService;

	@Override
	protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
			throws ServletException, IOException {

		String authHeader = request.getHeader("Authorization");

		// Authorization 헤더 확인
		if (authHeader == null || !authHeader.startsWith("Bearer ")) {
			filterChain.doFilter(request, response);
			return;
		}

		String token = authHeader.substring(7);

		try {
			// JWT 검증
			if (!jwtProvider.isAccessToken(token)) {
				SecurityContextHolder.clearContext();
				response.sendError(HttpServletResponse.SC_UNAUTHORIZED, "invalid Access Token");
				return;
			}

			// JWT에서 사용자 ID 추출
			String userId = jwtProvider.getUserId(token);
			
			// 사용자 정보 조회
			UserDetails userDetails = userDetailsService.loadUserByUsername(userId);

			System.out.println("userId = " + userId);

			System.out.println("authorities = " + userDetails.getAuthorities());

			// 인증 객체 생성
			UsernamePasswordAuthenticationToken authentication = new UsernamePasswordAuthenticationToken(userDetails,
					null, userDetails.getAuthorities());

			authentication.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
			
			// Spring Security에 인증 정보 저장
			SecurityContextHolder.getContext().setAuthentication(authentication);
			
			// 인증 확인
			Authentication currentAuthentication = SecurityContextHolder.getContext().getAuthentication();
			
			if (currentAuthentication != null && currentAuthentication.isAuthenticated()) {
			    System.out.println("인증된 사용자입니다.");
			    System.out.println(currentAuthentication.getName());
			} else {
			    System.out.println("인증되지 않은 사용자입니다.");
			}
			
		} catch (JwtException | AuthenticationException e) {
			SecurityContextHolder.clearContext();
			
			response.sendError(HttpServletResponse.SC_UNAUTHORIZED, "Authentication Failed");
			return;
		}

		filterChain.doFilter(request, response);
	}

}
