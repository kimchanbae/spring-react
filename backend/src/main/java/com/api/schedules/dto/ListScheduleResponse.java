package com.api.schedules.dto;

import java.util.List;

public record ListScheduleResponse(List<Schedule> list, long totalCount) {

}
