import { cookies } from "next/headers";
import GNBAuthClient from "./GNBAuthClient";
import { getCurrentUser } from "@/features/auth/api/getCurrentUser";
import {
  QueryClient,
  dehydrate,
  HydrationBoundary,
} from "@tanstack/react-query";
import { authKeys } from "@/features/auth/model/authKeys";

export default async function GNBAuth() {
  const cookieStore = await cookies();

  const hasAccessToken = cookieStore.has("accessToken");
  const hasRefreshToken = cookieStore.has("refreshToken");

  const user = hasAccessToken ? await getCurrentUser() : null;
  if (!user) {
    return <GNBAuthClient hasSession={hasRefreshToken} />;
  }

  const queryClient = new QueryClient();

  queryClient.setQueryData(authKeys.me(), user);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <GNBAuthClient hasSession={true} />
    </HydrationBoundary>
  );
}
