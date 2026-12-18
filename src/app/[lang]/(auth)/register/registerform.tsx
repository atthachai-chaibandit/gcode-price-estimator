"use client";

import { useState } from "react";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { useRouter } from "next/navigation";
import {
  RegisterRoot,
  RegisterContent,
  RegisterTitle,
  RegisterTagline,
  RegisterDescription,
  RegisterCard,
  RegisterRow,
  RegisterForm,
  RegisterField,
  RegisterButton,
  RegisterMessage,
  RegisterLink,
} from "@/src/style/register_style";
import { useRegisterMutation } from "@/src/lib/redux/service/auth_endpoint";
import { ReqRegisterPost } from "@/src/type/auth_type/req/req_register_post";
import type { Dict } from "@/src/lib/dictionaries";

const EMAIL_ER = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_ER = /^[0-9+\-\s]{9,15}$/;

type Values = ReqRegisterPost & { confirmPassword: string };
type FormErrors = Partial<Record<keyof Values, string>>;
type Props = { dict: Dict["register"]; lang: string };

export default function RegisterFormView({ dict, lang }: Props) {
  const router = useRouter();
  const [registerUser, { isLoading }] = useRegisterMutation();
  const [values, setValues] = useState<Values>({
    name: "",
    phone: "",
    line_id: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const onChange =
    (field: keyof Values) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setValues((prev) => ({ ...prev, [field]: e.target.value }));
      setMessage("");
    };

  async function onSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    const found: FormErrors = {};
    if (!values.name.trim()) found.name = dict.errors.name;
    if (!PHONE_ER.test(values.phone)) found.phone = dict.errors.phone;
    if (!values.line_id.trim()) found.line_id = dict.errors.lineId;
    if (!EMAIL_ER.test(values.email)) found.email = dict.errors.email;
    if (values.password.length < 8) found.password = dict.errors.password;
    if (values.confirmPassword !== values.password)
      found.confirmPassword = dict.errors.confirmPassword;
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const { confirmPassword: _confirm, ...payload } = values;
    void _confirm;
    try {
      await registerUser(payload).unwrap();
      router.push(`/${lang}/login`);
    } catch (err) {
      const er = err as {
        status?: number | string;
        data?: { message?: string; error?: string };
      };
      setMessage(
        er.data?.message ??
          er.data?.error ??
          `${dict.errors.failed} (${er.status ?? "network"})`,
      );
    }
  }

  const passwordAdornment = {
    input: {
      endAdornment: (
        <InputAdornment position="end">
          <IconButton
            aria-label={showPassword ? dict.hidePassword : dict.showPassword}
            onClick={() => setShowPassword((v) => !v)}
            onMouseDown={(e) => e.preventDefault()}
            edge="end"
          >
            {showPassword ? <VisibilityOff /> : <Visibility />}
          </IconButton>
        </InputAdornment>
      ),
    },
  };

  return (
    <RegisterRoot>
      <RegisterContent>
        <RegisterTitle variant="h1">{dict.title}</RegisterTitle>
        <RegisterTagline>
          {dict.tagline.map((w) => (
            <span key={w}>{w}</span>
          ))}
        </RegisterTagline>
        <RegisterDescription>{dict.description}</RegisterDescription>

        <RegisterCard>
          <RegisterForm onSubmit={onSubmit} noValidate>
            <RegisterRow>
              <RegisterField
                label={dict.name}
                value={values.name}
                onChange={onChange("name")}
                error={!!errors.name}
                helperText={errors.name}
                autoComplete="name"
                fullWidth
              />
              <RegisterField
                label={dict.phone}
                type="tel"
                value={values.phone}
                onChange={onChange("phone")}
                error={!!errors.phone}
                helperText={errors.phone}
                autoComplete="tel"
                fullWidth
              />
            </RegisterRow>
            <RegisterField
              label={dict.lineId}
              value={values.line_id}
              onChange={onChange("line_id")}
              error={!!errors.line_id}
              helperText={errors.line_id}
              fullWidth
            />
            <RegisterField
              label={dict.email}
              type="email"
              value={values.email}
              onChange={onChange("email")}
              error={!!errors.email}
              helperText={errors.email}
              autoComplete="email"
              fullWidth
            />
            <RegisterRow>
              <RegisterField
                label={dict.password}
                type={showPassword ? "text" : "password"}
                value={values.password}
                onChange={onChange("password")}
                error={!!errors.password}
                helperText={errors.password}
                autoComplete="new-password"
                slotProps={passwordAdornment}
                fullWidth
              />
              <RegisterField
                label={dict.confirmPassword}
                type={showPassword ? "text" : "password"}
                value={values.confirmPassword}
                onChange={onChange("confirmPassword")}
                error={!!errors.confirmPassword}
                helperText={errors.confirmPassword}
                autoComplete="new-password"
                fullWidth
              />
            </RegisterRow>
            {message && (
              <RegisterMessage role="alert">{message}</RegisterMessage>
            )}
            <RegisterButton type="submit" disabled={isLoading}>
              {isLoading ? dict.loading : dict.submit}
            </RegisterButton>
          </RegisterForm>
        </RegisterCard>

        <RegisterLink href={`/${lang}/login`}>{dict.haveAccount}</RegisterLink>
      </RegisterContent>
    </RegisterRoot>
  );
}
