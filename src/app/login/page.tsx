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
} from "@/src/style/login_style";
import { useLoginMutation } from "@/src/lid/redux/service/auth_endpoint";
import { ReqLoginPost } from "@/src/type/auth_type/req/req_login_post";
import { useRouter } from "next/navigation";

const EMAIL_ER = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
type FormErrors = Partial<ReqLoginPost>;

export default function LoginPage() {
  const router = useRouter();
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
    if (!EMAIL_ER.test(values.email)) found.email = "กรุณากรอกอีเมลให้ถูกต้อง";
    if (values.password.length < 8)
      found.password = "รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร";
    setErrors(found);
    if (found.email || found.password) return;
    try {
      await loginuser(values).unwrap();
      router.push("/dashbord");
    } catch (err) {
      const er = err as {
        status?: number | string;
        data?: { message?: string; error?: string };
      };
      setMessage(
        er.data?.message ??
          er.data?.error ??
          (er.status === 401
            ? "อีเมลหรือรหัสผ่านไม่ถูกต้อง"
            : `เข้าสู่ระบบไม่สำเร็จ (${er.status ?? "ติดต่อเซิร์ฟเวอร์ไม่ได้"})`),
      );
    }
  }

  return (
    <LoginRoot>
      <LoginContent>
        <LoginTitle variant="h1">GCode Price</LoginTitle>
        <LoginTagline>
          <span>Upload</span>
          <span>Slice</span>
          <span>Price</span>
          <span>Print</span>
        </LoginTagline>

        <LoginDescription>
          Upload your 3D model and get an instant price estimate from G-code
        </LoginDescription>

        <LoginForm onSubmit={onsubmiLogin}>
          <LoginField
            label="Email"
            type="text"
            variant="outlined"
            value={values.email}
            onChange={onChange("email")}
            error={!!errors.email}
            helperText={errors.email}
            fullWidth
          />
          <LoginField
            label="Password"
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
                      aria-label={showPassword ? "ซ่อนรหัสผ่าน" : "แสดงรหัสผ่าน"}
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
            {isLoading ? "Loading..." : "Enter"}
          </LoginButton>
        </LoginForm>
      </LoginContent>
    </LoginRoot>
  );
}
