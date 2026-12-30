// 모임 관련 TanStack Query Key를 관리
import type {
  GetMeetingsParams,
  PaginationParmas,
} from "@/features/meetingDetail/types/meetingDetail";

import type { MeetingFilters } from "../types/meetings";

// 모임 관련 React Query Key를 관리합니다.
export const meetingKeys = {
  all: ["meetings"] as const,

  // 모임 상세 정보
  detail: (meetingId: number) =>
    [...meetingKeys.all, "detail", meetingId] as const,

  // 모임 참여자 목록
  participants: (meetingId: number, params?: PaginationParmas) =>
    [...meetingKeys.detail(meetingId), "participants", params] as const,

  // 추천 모임
  recommended: (meetingId: number) =>
    [...meetingKeys.detail(meetingId), "recommended"] as const,

  // 일반 모임 목록
  list: (params: GetMeetingsParams) =>
    [...meetingKeys.all, "list", params] as const,

  // 인기 모임 목록
  popular: (size?: number) => [...meetingKeys.all, "popular", size] as const,

  // 무한스크롤 모임 목록 전체
  infiniteLists: () => [...meetingKeys.all, "infinite"] as const,

  // 검색 및 필터 조건별 무한스크롤 모임 목록
  infinite: (filters: MeetingFilters = {}) =>
    [...meetingKeys.infiniteLists(), filters] as const,
};
