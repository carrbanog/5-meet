/**
 * 로그인 후 현재 페이지로 돌아올 수 있도록 로그인 URL을 생성합니다.
 * 기존 검색 조건을 유지하고, 유효하지 않은 경로와 로그인 페이지로의 반복 이동을 방지합니다.
 */

"use client";

import { usePathname, useSearchParams } from "next/navigation";

import { getSafeRedirect } from "@/lib/utils/getSafeRedirect";

const DEFAULT_REDIRECT = "/meetings";

export function useLoginHref() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // 현재 경로와 검색 조건 유지
  const query = searchParams.toString();
  const currentUrl = query ? `${pathname}?${query}` : pathname;

  let destination: string;

  if (pathname === "/login") {
    // 로그인 화면에서는 기존 목적지 유지
    destination = getSafeRedirect(
      searchParams.get("redirect"),
      DEFAULT_REDIRECT,
    );
  } else if (pathname === "/") {
    // 루트 페이지에서는 기본 목적지 사용
    destination = DEFAULT_REDIRECT;
  } else {
    destination = currentUrl;
  }

  // 로그인 페이지로 반복 이동하는 것을 방지
  const redirect =
    new URL(destination, "https://redirect.local").pathname === "/login"
      ? DEFAULT_REDIRECT
      : destination;

  return `/login?${new URLSearchParams({ redirect }).toString()}`;
}
