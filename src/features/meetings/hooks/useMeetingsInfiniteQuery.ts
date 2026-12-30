"use client";

import { useInfiniteQuery } from "@tanstack/react-query";

import { getMeetings } from "@/features/meetings/api/getMeetings";
import type { MeetingFilters } from "@/features/meetings/types/meetings";
import { meetingKeys } from "@/features/meetings/model/meetingKeys";
export function useMeetingsInfiniteQuery(filters: MeetingFilters = {}) {
  return useInfiniteQuery({
    queryKey: meetingKeys.infinite(filters),

    initialPageParam: null as string | null,

    queryFn: ({ pageParam }) =>
      getMeetings({
        ...filters,
        cursor: pageParam ?? undefined,
        size: 20,
      }),

    getNextPageParam: (lastPage) => {
      if (!lastPage.hasMore) {
        return undefined;
      }

      return lastPage.nextCursor ?? undefined;
    },
  });
}
