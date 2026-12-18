"use client";

import { useState } from "react";
import Link from "next/link";
import Input from "@/components/ui/Form/input/Input";
import Label from "@/components/ui/Form/label/Label";
import Button from "@/components/ui/Button/Button";
import PasswordInput from "@/components/ui/Form/input/PasswordInput";
import { useForm } from "react-hook-form";
import { checkEmail } from "../api/emailCheck";
import FormFieldMessage from "@/components/ui/Form/FormFieldMessage/FormFieldMessage";
import { signupAction } from "../actions/signupAction";
import { useRouter } from "next/navigation";

interface SignupFormValues {
  name: string;
  email: string;
  password: string;
  passwordConfirm: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SIGNUP_VALIDATION = {
  name: {
    required: "이름을 입력해주세요.",
    validate: (value: string) => {
      const trimmed = value.trim();
      if (!trimmed) return "이름을 입력해주세요.";
      if (trimmed.length > 20) return "이름은 20자 이하로 입력해주세요.";
      return true;
    },
  },
  password: {
    required: "비밀번호를 입력해주세요.",
    validate: (value: string) => {
      if (/\s/.test(value)) return "비밀번호에는 공백을 사용할 수 없습니다.";
      if (value.length < 8) return "비밀번호는 8자 이상 입력해주세요.";
      return true;
    },
  },
};

export default function SignupForm2() {
  const {
    register,
    handleSubmit,
    watch,
    trigger,
    formState: { errors, isSubmitting, isValidating },
  } = useForm<SignupFormValues>({ mode: "onChange" });
  const router = useRouter();

  const isFormFilled =
    Boolean(watch("name")?.trim()) &&
    Boolean(watch("email")?.trim()) &&
    Boolean(watch("password")) &&
    Boolean(watch("passwordConfirm"));

  const [isEmailAvailable, setIsEmailAvailable] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const onSubmit = async (data: SignupFormValues) => {
    setSubmitError(null);

    const result = await signupAction({
      name: data.name.trim(),
      email: data.email.trim(),
      password: data.password,
    });

    if (!result.success) {
      setSubmitError(result.message ?? "회원가입에 실패했습니다.");
      return;
    }
    router.push("/login");
  };
  return (
    <section
      className="
        w-full max-w-85.75 min-h-186.5
        rounded-2xl bg-white
        px-4 py-9
        min-[744px]:max-w-142
        min-[744px]:min-h-189
        min-[744px]:px-10
      "
      aria-labelledby="signup-title"
    >
      <h1
        id="signup-title"
        className="mb-8 text-center text-lg font-bold text-gray-900"
      >
        회원가입
      </h1>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2">
        {/* 이름 */}
        <div className="flex flex-col">
          <Label htmlFor="name" required className="mb-2">
            이름
          </Label>
          <Input
            id="name"
            type="text"
            placeholder="이름을 입력해주세요"
            autoComplete="name"
            isError={!!errors.name}
            {...register("name", SIGNUP_VALIDATION.name)}
          />
          <FormFieldMessage message={errors.name?.message} />
        </div>

        {/* 이메일 */}
        <div className="flex flex-col">
          <Label htmlFor="email" required className="mb-2">
            이메일
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="이메일을 입력해주세요"
            autoComplete="email"
            isError={!!errors.email}
            {...register("email", {
              required: "이메일을 입력해주세요.",
              pattern: {
                value: EMAIL_REGEX,
                message: "올바른 이메일 형식을 입력해주세요.",
              },
              onChange: () => {
                if (isEmailAvailable) setIsEmailAvailable(false);
              },
              validate: async (value) => {
                try {
                  const { available } = await checkEmail({
                    email: value.trim(),
                  });
                  if (!available) {
                    setIsEmailAvailable(false);
                    return "이미 사용 중인 이메일입니다.";
                  }
                  setIsEmailAvailable(true);
                  return true;
                } catch (error) {
                  setIsEmailAvailable(false);
                  return "이메일 중복 확인 중 오류가 발생했습니다.";
                }
              },
            })}
          />
          <FormFieldMessage
            message={
              errors.email?.message ??
              (isEmailAvailable ? "사용 가능한 이메일입니다." : undefined)
            }
            variant={errors.email ? "error" : "success"}
          />
        </div>

        {/* 비밀번호 */}
        <div className="flex flex-col">
          <Label htmlFor="password" required className="mb-2">
            비밀번호
          </Label>
          <PasswordInput
            id="password"
            placeholder="비밀번호를 입력해주세요"
            autoComplete="new-password"
            isError={!!errors.password}
            {...register("password", {
              ...SIGNUP_VALIDATION.password,
              onChange: () => {
                if (watch("passwordConfirm")) {
                  trigger("passwordConfirm");
                }
              },
            })}
          />
          <FormFieldMessage message={errors.password?.message} />
        </div>

        {/* 비밀번호 확인 */}
        <div className="flex flex-col">
          <Label htmlFor="passwordConfirm" required className="mb-2">
            비밀번호 확인
          </Label>
          <PasswordInput
            id="passwordConfirm"
            placeholder="비밀번호를 한 번 더 입력해주세요"
            autoComplete="new-password"
            isError={!!errors.passwordConfirm}
            {...register("passwordConfirm", {
              required: "비밀번호 확인을 입력해주세요.",
              validate: (value) =>
                value === watch("password") || "비밀번호가 일치하지 않습니다.",
            })}
          />
          <FormFieldMessage message={errors.passwordConfirm?.message} />
        </div>

        {submitError && (
          <p className="text-center text-sm text-error-100">{submitError}</p>
        )}

        <Button
          type="submit"
          fullWidth
          className="mt-4"
          isLoading={isSubmitting}
          disabled={isSubmitting || isValidating || !isFormFilled}
        >
          회원가입
        </Button>
      </form>

      <div className="my-8 flex items-center gap-3" aria-hidden="true">
        <div className="h-px flex-1 bg-gray-300" />
        <span className="text-sm text-gray-500">SNS 계정으로 회원가입</span>
        <div className="h-px flex-1 bg-gray-300" />
      </div>

      <p className="mt-8 text-center text-sm text-gray-700">
        이미 회원이신가요?{" "}
        <Link
          href="/login"
          className="font-medium text-primary-500 underline underline-offset-2"
        >
          로그인
        </Link>
      </p>
    </section>
  );
}
