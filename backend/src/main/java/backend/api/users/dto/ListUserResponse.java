package backend.api.users.dto;

import java.util.List;

public record ListUserResponse(List<UserResponse> userList, long totalCount, long useCount, long unsedCount) {

}
