"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { logoutAction } from "@/features/auth/logout/actions/logoutAction";
import { authKeys } from "@/features/auth/model/authKeys";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function useLogout() {
  const queryClient = useQueryClient();
  const router = useRouter();

  const { mutate, isPending } = useMutation({
    mutationFn: logoutAction,
    retry: false,

    onSuccess: async () => {
      await queryClient.cancelQueries({
        queryKey: authKeys.me(),
        exact: true,
      });

      queryClient.setQueryData(authKeys.me(), null);

      router.replace("/meetings");
    },

    onError: () => {
      toast.error("로그아웃에 실패했습니다. 다시 시도해 주세요.");
    },
  });
  return {
    logout: () => mutate(),
    isLoggingOut: isPending,
  };
}
