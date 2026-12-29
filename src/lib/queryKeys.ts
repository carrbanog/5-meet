
// meetingsKey를 feature로 위치 수정

export const reviewKeys = {
  all: ["reviews"] as const,

  list: (meetingId: number) =>
    [...reviewKeys.all, "meeting", meetingId] as const,
};
