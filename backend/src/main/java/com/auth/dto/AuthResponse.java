package com.auth.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class AuthResponse {
	
	private String accessToken;
	private String userId;
	private String name;
	private String role;
	
}
