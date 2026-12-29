/**
 * 서버 컴포넌트에서 모임 목록을 조회하는 API입니다.
 * 최초 페이지 접속 및 새로고침 시 사용합니다.
 * 이후 필터 변경 및 무한스크롤은 클라이언트에서 처리합니다.
 */

import "server-only";

import { createMeetingSearchParams } from "./createMeetingSearchParams";
import { serverFetch } from "@/lib/api/serverFetch";
import { cookies } from "next/headers";

import type { MeetingsResponse, MeetingListParams } from "../types/meetings";

export async function getMeetingsServer(
  params: MeetingListParams = {},
): Promise<MeetingsResponse> {
  const searchParams = createMeetingSearchParams(params);
  const cookieStore = await cookies();
  const hasAccessToken = cookieStore.has("accessToken");
  const hasRefreshToken = cookieStore.has("refreshToken");

  const endpoint = `/meetings?${searchParams.toString()}`;

  // 기본 목록만 캐싱하기 위해 구분(캐싱 범위는 추가 고민)
  const isDefaultList =
    searchParams.size === 1 && searchParams.get("size") === "20";
    

  if (hasAccessToken || hasRefreshToken) {
    return serverFetch<MeetingsResponse>(endpoint, {
      auth: true,
      cache: "no-store",
    });
  }

  // 필터링이 적용되지 않으면 캐싱을 적용
  // 필터링이 적용된 상태에서 새로고침을 하면 필터링한 데이터도 캐싱할 수 있음
  if (isDefaultList) {
    return serverFetch<MeetingsResponse>(endpoint, {
      next: { revalidate: 60 },
    });
  }
  return serverFetch<MeetingsResponse>(endpoint, {
    cache: "no-store",
  });
}
