"use client";

import { AuthState } from "@/features/auth/type";
import { AuthMenu } from "./AuthMenu";
import { MobileMenu } from "./MobileMenu";
import { useCurrentUser } from "@/features/auth/hooks/useCurrentUser";
import { useLoginHref } from "@/features/auth/hooks/useLoginHref";
import { useLogout } from "@/features/auth/logout/hooks/useLogout";

interface GNBAuthClientProps {
  hasSession: boolean;
}

export default function GNBAuthClient({ hasSession }: GNBAuthClientProps) {
  const {
    data: user,
    isPending,
    isError,
  } = useCurrentUser({ enabled: hasSession });

  const { logout, isLoggingOut } = useLogout();

  const loginHref = useLoginHref();

  let authState: AuthState;

  if (!hasSession) {
    authState = { status: "unauthenticated" };
  } else if (user) {
    authState = { status: "authenticated", user };
  } else if (isError) {
    authState = { status: "error" };
  } else if (isPending) {
    authState = { status: "pending" };
  } else {
    authState = { status: "unauthenticated" };
  }
  return (
    <>
      {/* 사용자 정보 */}
      <AuthMenu
        authState={authState}
        loginHref={loginHref}
        onLogout={logout}
        isLoggingOut={isLoggingOut}
      />
      <MobileMenu
        authState={authState}
        loginHref={loginHref}
        onLogout={logout}
        isLoggingOut={isLoggingOut}
      />
    </>
  );
}
