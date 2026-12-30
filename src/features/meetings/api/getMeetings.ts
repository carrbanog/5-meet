/** 
 * 클라이언트 컴포넌트에서 사용할 모임 찾기 api
 * 첫 렌더링은 서버컴포넌트로 요청하고 그 이후 무한스크롤 시 이 api를 통해 요청
*/

import { api } from "@/lib/api/api";
import type {
  MeetingsResponse,
  MeetingListParams,
} from "@/features/meetings/types/meetings";
import { createMeetingSearchParams } from "./createMeetingSearchParams";

export async function getMeetings(
  params: MeetingListParams,
): Promise<MeetingsResponse> {
  const searchParams = createMeetingSearchParams(params);
  return api.get("/meetings", { searchParams }).json<MeetingsResponse>();
}
