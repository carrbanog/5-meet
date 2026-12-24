"use client";

import Link from "next/link";
import type { AuthState } from "@/features/auth/type";

interface AuthMenuProps {
  authState: AuthState;
  loginHref: string;
  onLogout: () => void;
  isLoggingOut: boolean;
}

export function AuthMenu({
  authState,
  loginHref,
  onLogout,
  isLoggingOut,
}: AuthMenuProps) {
  if (authState.status === "pending") {
    return null;
  }

  if (authState.status === "error") {
    return <span className="text-sm text-red-500">사용자 정보 오류</span>;
  }

  if (authState.status === "authenticated") {
    return (
      <div className="hidden items-center gap-3 min-[744px]:flex">
        <Link
          href="/mypage/meetings"
          className="text-sm font-semibold text-gray-700"
        >
          {authState.user.name}님
        </Link>

        <button
          onClick={onLogout}
          disabled={isLoggingOut}
          type="submit"
          className="text-sm font-medium text-gray-500 transition-colors hover:text-gray-900"
        >
          로그아웃
        </button>
      </div>
    );
  }

  return (
    <Link
      href={loginHref}
      className="inline-flex h-8 items-center justify-center rounded-lg bg-emerald-500 px-4 text-xs font-semibold text-white transition-colors hover:bg-primary-600 md:h-9 md:px-5 md:text-sm"
    >
      로그인
    </Link>
  );
}
