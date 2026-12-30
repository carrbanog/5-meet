import { CATEGORY_CHIPS, REGION_OPTIONS } from "../constants/filters";
import type { MeetingSearchParams } from "../types/meetings";

// 유효한 카테고리인지 확인
function isValidCategory(value: string) {
  return CATEGORY_CHIPS.some(
    (category) => category !== "전체" && category === value,
  );
}

// 유효한 지역인지 확인
function isValidRegion(value: string) {
  return REGION_OPTIONS.some(
    (region) => region.value !== "all" && region.value === value,
  );
}

// YYYY-MM-DD 형식과 실제 존재하는 날짜인지 검증
function isValidDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00Z`);

  if (Number.isNaN(date.getTime())) {
    return false;
  }

  return date.toISOString().slice(0, 10) === value;
}

// 검색어 앞뒤 공백을 제거하고 빈 문자열은 제외합니다.
function parseKeyword(value: string | null) {
  return value?.trim() || undefined;
}

// 지원하는 정렬 조건만 반환합니다.
function parseSort(value: string | null) {
  return value === "urgent" ? "urgent" : undefined;
}

// URL에서 검색 조건을 추출하고 유효한 값만 반환
export function parseMeetingSearchParams(
  searchParams: Pick<URLSearchParams, "get">,
): MeetingSearchParams {
  const keyword = parseKeyword(searchParams.get("keyword"));
  const type = searchParams.get("type");
  const region = searchParams.get("region");
  const dateStart = searchParams.get("dateStart");
  const dateEnd = searchParams.get("dateEnd");
  const sort = parseSort(searchParams.get("sort"));

  const filters: MeetingSearchParams = {};

  // 검색어 및 카테고리, 지역 검증
  if (keyword) filters.keyword = keyword;
  if (type && isValidCategory(type)) filters.type = type;
  if (region && isValidRegion(region)) filters.region = region;

  // 날짜 유효성 검증
  if (dateStart && isValidDate(dateStart)) {
    filters.dateStart = dateStart;
  }

  if (dateEnd && isValidDate(dateEnd)) {
    filters.dateEnd = dateEnd;
  }
  // 시작일이 종료일보다 늦으면 날짜 조건을 모두 제외합니다.
  if (
    filters.dateStart &&
    filters.dateEnd &&
    filters.dateStart > filters.dateEnd
  ) {
    delete filters.dateStart;
    delete filters.dateEnd;
  }

  if (sort) filters.sort = sort;

  return filters;
}
