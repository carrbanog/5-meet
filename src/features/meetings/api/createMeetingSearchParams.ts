import type { MeetingListParams } from "../types/meetings";

// 모임 목록 조회 조건을 API 요청용 쿼리 파라미터로 변환합니다.

export function createMeetingSearchParams({
  size = 20,
  ...params
}: MeetingListParams): URLSearchParams {
  const searchParams = new URLSearchParams();
  searchParams.set("size", String(size));

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      searchParams.set(key, String(value));
    }
  });

  return searchParams;
}
