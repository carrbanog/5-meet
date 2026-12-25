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
