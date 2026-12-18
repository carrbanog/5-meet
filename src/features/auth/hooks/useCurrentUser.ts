"use client";

import { useQuery } from "@tanstack/react-query";
// 사용자 정보를 조회하는 커스텀 훅

import { authKeys } from "../model/authKeys";
import { getCurrentUserClient } from "../api/getCurrentUserClient";

export const CURRENT_USER_QUERY_KEY = authKeys.me();

interface UseCurrentUserOptions {
  enabled?: boolean;
}

export function useCurrentUser({ enabled = true }: UseCurrentUserOptions = {}) {
  return useQuery({
    queryKey: authKeys.me(),
    queryFn: getCurrentUserClient,
    enabled,
    staleTime: 1000 * 60 * 5, //5분간 최신 데이터로 유지
    retry: false,
    refetchOnWindowFocus: false,
  });
}
