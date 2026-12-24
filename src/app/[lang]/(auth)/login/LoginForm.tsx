"use client";

import { useState } from "react";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import {
  LoginRoot,
  LoginContent,
  LoginTitle,
  LoginTagline,
  LoginDescription,
  LoginForm,
  LoginField,
  LoginButton,
  LoginMessage,
  LoginLink,
} from "@/src/style/login_style";
import { useLoginMutation } from "@/src/lib/redux/service/auth";
import { ReqLoginPost } from "@/src/type/auth_type/req/req_login_post";
import { useRouter } from "next/navigation";
import { saveRefreshToken } from "@/src/lib/auth_storage";
import type { Dict } from "@/src/lib/dictionaries";
import { useAppDispatch } from "@/src/lib/redux/hooks";
import { setAccessToken } from "@/src/lib/redux/features/auth/authSlice";

const EMAIL_ER = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
type FormErrors = Partial<ReqLoginPost>;
type Props = { dict: Dict["login"]; lang: string };

export default function LoginFormView({ dict, lang }: Props) {
  const router = useRouter();
  const dispath = useAppDispatch();
  const [loginuser, { isLoading }] = useLoginMutation();
  const [errors, setErrors] = useState<FormErrors>({});
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const onChange =
    (field: keyof ReqLoginPost) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setValues((prev) => ({ ...prev, [field]: e.target.value }));
      setMessage("");
    };

  const [values, setValues] = useState<ReqLoginPost>({
    email: "",
    password: "",
  });

  async function onsubmiLogin(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    const found: FormErrors = {};
    if (!EMAIL_ER.test(values.email)) found.email = dict.errors.email;
    if (values.password.length < 8) found.password = dict.errors.password;
    setErrors(found);
    if (found.email || found.password) return;
    try {
      const res = await loginuser(values).unwrap();
      console.log(
        "[login] 200 OK:",
        res.user.email,
        "| access หมดอายุ",
        res.access_expires_at,
      );
      dispath(setAccessToken(res.access_token));
      saveRefreshToken(res.refresh_token);
      // ครั้งแรกไป dashboard ครั้งต่อไปไป estimate
      router.push(res.first_login ? `/${lang}` : `/${lang}/estimate`);
    } catch (err) {
      console.error("[login] error:", err);
      const er = err as {
        status?: number | string;
        data?: { message?: string; error?: string };
      };
      setMessage(
        er.data?.message ??
          er.data?.error ??
          (er.status === 401
            ? dict.errors.invalid
            : `${dict.errors.failed} (${er.status ?? "network"})`),
      );
    }
  }

  return (
    <LoginRoot>
      <LoginContent>
        <LoginTitle variant="h1">{dict.title}</LoginTitle>
        <LoginTagline>
          {dict.tagline.map((w) => (
            <span key={w}>{w}</span>
          ))}
        </LoginTagline>

        <LoginDescription>{dict.description}</LoginDescription>

        <LoginForm onSubmit={onsubmiLogin}>
          <LoginField
            label={dict.email}
            type="text"
            variant="outlined"
            value={values.email}
            onChange={onChange("email")}
            error={!!errors.email}
            helperText={errors.email}
            fullWidth
          />
          <LoginField
            label={dict.password}
            type={showPassword ? "text" : "password"}
            variant="outlined"
            value={values.password}
            onChange={onChange("password")}
            error={!!errors.password}
            helperText={errors.password}
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label={
                        showPassword ? dict.hidePassword : dict.showPassword
                      }
                      onClick={() => setShowPassword((v) => !v)}
                      onMouseDown={(e) => e.preventDefault()}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
            fullWidth
          />
          {message && <LoginMessage role="alert">{message}</LoginMessage>}
          <LoginButton type="submit" disabled={isLoading}>
            {isLoading ? dict.loading : dict.enter}
          </LoginButton>
        </LoginForm>
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          <LoginLink href={`/${lang}/register`}>{dict.noAccount}</LoginLink>
          <LoginLink href={`/${lang}/register`}>
            {dict.forgot_password}
          </LoginLink>
        </div>
      </LoginContent>
    </LoginRoot>
  );
}
