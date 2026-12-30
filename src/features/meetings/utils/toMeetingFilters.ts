import { toStartOfDay, toEndOfDay } from "./meetingDate";

import type { MeetingFilters, MeetingSearchParams } from "../types/meetings";

// URL 검색 조건을 API 요청용 필터로 변환합니다.
export function toMeetingFilters({
  dateStart,
  dateEnd,
  sort,
  ...params
}: MeetingSearchParams): MeetingFilters {
  return {
    ...params,

    ...(dateStart && {
      dateStart: toStartOfDay(dateStart),
    }),

    ...(dateEnd && {
      dateEnd: toEndOfDay(dateEnd),
    }),

    ...(sort === "urgent" && {
      sortBy: "registrationEnd",
      sortOrder: "asc",
    }),
  };
}
