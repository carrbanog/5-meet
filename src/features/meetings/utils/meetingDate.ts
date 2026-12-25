// 선택한 날짜의 시작 시간을 한국 시간 기준으로 변환합니다.
export function toStartOfDay(date: string) {
  if (!date) return undefined;

  const parsedDate = new Date(`${date}T00:00:00.000+09:00`);

  if (Number.isNaN(parsedDate.getTime())) {
    return undefined;
  }

  return parsedDate.toISOString();
}

// 선택한 날짜의 종료 시간을 한국 시간 기준으로 변환합니다.
export function toEndOfDay(date: string) {
  if (!date) return undefined;

  const parsedDate = new Date(`${date}T23:59:59.999+09:00`);

  if (Number.isNaN(parsedDate.getTime())) {
    return undefined;
  }

  return parsedDate.toISOString();
}