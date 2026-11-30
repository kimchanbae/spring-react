package backend.api.users.dto;

import java.time.LocalDateTime;

public record UserResponse(Long id, String name, String email, String phone, char isUseYn, LocalDateTime createdAt,
		LocalDateTime updatedAt) {

	public static UserResponse from(User m) {
		return new UserResponse(m.getId(), m.getName(), m.getEmail(), m.getPhone(), m.getIsUseYn(), m.getCreatedAt(), m.getUpdatedAt());
	}
	
}
