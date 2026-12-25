"use client";

import { useInfiniteQuery } from "@tanstack/react-query";

import { getMeetings } from "@/features/meetings/api/getMeetings";
import type { MeetingFilters } from "@/features/meetings/types/meetings";

export function useMeetingsInfiniteQuery(
  keyword?: string,
  filters: MeetingFilters = {},
) {
  return useInfiniteQuery({
    queryKey: ["meetings", "infinite", keyword ?? "", filters],

    initialPageParam: null as string | null,

    queryFn: ({ pageParam }) =>
      getMeetings({
        keyword,
        cursor: pageParam ?? undefined,
        size: 20,
        ...filters,
      }),

    getNextPageParam: (lastPage) => {
      if (!lastPage.hasMore) {
        return undefined;
      }

      return lastPage.nextCursor ?? undefined;
    },
  });
}
