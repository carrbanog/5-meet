import { api } from "@/lib/api/api";
import type { EmailCheckRequest, EmailCheckResponse } from "@/features/auth/type";

export const checkEmail = async (data: EmailCheckRequest) => {
  const response = await api
    .post("/auth/email-check", { json: data })
    .json<EmailCheckResponse>();
    console.log("이메일 중복 체크", response)
  return response;
};
