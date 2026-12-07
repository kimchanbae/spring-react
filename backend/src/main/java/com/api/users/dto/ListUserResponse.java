package com.api.users.dto;

import java.util.List;

import com.api.users.entity.User;

public record ListUserResponse(List<User> users, long totalCount, long useCount, long unsedCount) {

}
