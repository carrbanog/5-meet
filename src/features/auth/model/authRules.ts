// 회원가입, 로그인에서 사용할 규칙
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const authRules = {
  email: {
    required: "이메일을 입력해주세요.",
    pattern: {
      value: EMAIL_REGEX,
      message: "올바른 이메일 형식을 입력해주세요.",
    },
  },

  password: {
    required: "비밀번호를 입력해주세요.",
  },
};

export const loginRules = {
  ...authRules
}

export const signupRules = {
  ...authRules,
  password: {
    ...authRules.password,
    minLength: {
      value: 8,
      message: "비밀번호는 8자 이상 입력해주세요",
    }
  }
}