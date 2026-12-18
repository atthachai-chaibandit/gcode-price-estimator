"use client";

import { styled, keyframes } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Link from "next/link";
import {
  LoginRoot,
  LoginContent,
  LoginTitle,
  LoginForm,
} from "./login_style";

export {
  LoginTagline as RegisterTagline,
  LoginDescription as RegisterDescription,
  LoginField as RegisterField,
  LoginButton as RegisterButton,
  LoginMessage as RegisterMessage,
} from "./login_style";

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
`;

export const RegisterRoot = styled(LoginRoot)({
  backgroundImage: "url(/background/Lifestyle_Website_about.png)",
  "&::before": {
    content: '""',
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(180deg, rgba(8,24,64,0.35) 0%, rgba(8,24,64,0.55) 100%)",
  },
});

// กว้างกว่าหน้า login เพื่อให้จัดช่องเป็น 2 คอลัมน์ได้
export const RegisterContent = styled(LoginContent)({
  maxWidth: 640,
  animation: `${fadeUp} 0.6s ease-out both`,
});

export const RegisterTitle = styled(LoginTitle)({
  fontSize: "clamp(2.5rem, 8vw, 4.25rem)",
});

// การ์ดกระจกครอบฟอร์ม
export const RegisterCard = styled(Box)(({ theme }) => ({
  width: "100%",
  marginTop: 32,
  padding: "32px 32px 28px",
  background: "rgba(255,255,255,0.08)",
  backdropFilter: "blur(14px)",
  WebkitBackdropFilter: "blur(14px)",
  border: "1px solid rgba(255,255,255,0.25)",
  boxShadow: "0 20px 60px rgba(0,0,0,0.25)",
  [theme.breakpoints.down("sm")]: { padding: "24px 18px 20px" },
}));

export const RegisterForm = styled(LoginForm)({
  marginTop: 0,
  gap: 20,
});

// แถว 2 คอลัมน์ ลดเป็น 1 คอลัมน์บนจอแคบ
export const RegisterRow = styled(Box)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: 20,
  [theme.breakpoints.down("sm")]: { gridTemplateColumns: "1fr" },
}));

export const RegisterLink = styled(Link)({
  marginTop: 24,
  fontSize: 15,
  color: "rgba(255,255,255,0.85)",
  textDecoration: "underline",
  textUnderlineOffset: 4,
  "&:hover": { color: "#fff" },
});
