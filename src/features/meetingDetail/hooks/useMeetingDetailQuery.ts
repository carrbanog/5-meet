// 모임 상세 조회
import { useSuspenseQuery } from "@tanstack/react-query";
import { meetingKeys } from "@/features/meetings/model/meetingKeys";
import { getMeetingDetail } from "../api/meetingDetail.service";

export default function useMeetingDetailQuery(
  meetingId: number,
  isLoggedIn: boolean,
) {
  return useSuspenseQuery({
    queryKey: [...meetingKeys.detail(meetingId), isLoggedIn],
    queryFn: () => getMeetingDetail(meetingId, isLoggedIn),
  });
}
