"use client";

import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Link from "next/link";

const DISPLAY_FONT = "var(--font-display), 'Times New Roman', serif";

export const LoginRoot = styled(Box)({
  position: "relative",
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "48px 24px",
  color: "#fff",
  backgroundImage: "url(/background/Lifestyle_Website_login.png)",
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  "&::before": {
    content: '""',
    position: "absolute",
    inset: 0,
    background: "rgba(8, 24, 64, 0.25)",
  },
});

export const LoginContent = styled(Box)({
  position: "relative",
  zIndex: 1,
  width: "100%",
  maxWidth: 500,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  textAlign: "center",
});

export const LoginTitle = styled(Typography)(({ theme }) => ({
  fontFamily: DISPLAY_FONT,
  fontWeight: 400,
  fontSize: "clamp(3rem, 10vw, 5.5rem)",
  lineHeight: 1,
  letterSpacing: "-0.02em",
  textTransform: "uppercase",
  [theme.breakpoints.down("sm")]: { letterSpacing: "-0.01em" },
}));

// "STORIES   WOVEN   IN   GRAIN" กระจายเต็มความกว้างเท่าชื่อ
export const LoginTagline = styled(Box)({
  width: "100%",
  display: "flex",
  justifyContent: "space-between",
  marginTop: 8,
  fontSize: 15,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
});

export const LoginDescription = styled(Typography)({
  marginTop: 48,
  fontSize: 17,
  lineHeight: 1.5,
  maxWidth: 400,
});

export const LoginForm = styled("form")({
  width: "100%",
  marginTop: 32,
  display: "flex",
  flexDirection: "column",
  gap: 16,
});

export const LoginField = styled(TextField)({
  textAlign: "left",
  "& .MuiOutlinedInput-root": {
    color: "#fff",
    fontSize: 17,
    borderRadius: 0,
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(6px)",
    transition: "background 0.2s",
    "& fieldset": { borderColor: "rgba(255,255,255,0.45)" },
    "&:hover": { background: "rgba(255,255,255,0.14)" },
    "&:hover fieldset": { borderColor: "#fff" },
    "&.Mui-focused": { background: "rgba(255,255,255,0.18)" },
    "&.Mui-focused fieldset": { borderColor: "#fff", borderWidth: 1 },
    "&.Mui-error fieldset": { borderColor: "#ffb4b4" },
  },
  "& .MuiInputLabel-root": {
    color: "rgba(255,255,255,0.8)",
    fontSize: 15,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
  },
  "& .MuiInputLabel-root.Mui-focused": { color: "#fff" },
  "& .MuiInputLabel-root.Mui-error": { color: "#ffb4b4" },
  "& .MuiFormHelperText-root": {
    marginLeft: 2,
    color: "#ffd6d6",
    fontSize: 14,
  },
  // กัน Chrome autofill เปลี่ยนพื้นเป็นสีขาว/เหลือง
  "& input:-webkit-autofill": {
    WebkitBoxShadow: "0 0 0 100px rgba(20, 50, 110, 0.9) inset",
    WebkitTextFillColor: "#fff",
    caretColor: "#fff",
  },
  "& .MuiIconButton-root": { color: "rgba(255,255,255,0.8)" },
});

export const LoginButton = styled(Button)({
  alignSelf: "stretch",
  marginTop: 16,
  padding: "12px 24px",
  borderRadius: 0,
  color: "#fff",
  fontSize: 16,
  fontWeight: 600,
  letterSpacing: "0.2em",
  textTransform: "uppercase",
  background: "rgba(255,255,255,0.12)",
  backdropFilter: "blur(6px)",
  border: "1px solid rgba(255,255,255,0.7)",
  transition: "background 0.25s, color 0.25s, letter-spacing 0.25s",
  "&:hover": {
    background: "#fff",
    color: "#14326e",
    letterSpacing: "0.26em",
  },
  "&:active": { background: "rgba(255,255,255,0.85)" },
  "&:focus-visible": { outline: "2px solid #fff", outlineOffset: 3 },
  "&.Mui-disabled": {
    color: "rgba(255,255,255,0.5)",
    borderColor: "rgba(255,255,255,0.3)",
    background: "rgba(255,255,255,0.05)",
  },
});

export const LoginMessage = styled(Typography)({
  fontSize: 15,
  color: "#ffd6d6",
});

// กล่องครอบลิงก์หลายอัน: gap = ระยะห่างระหว่างลิงก์
export const LoginLinks = styled(Box)({
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  columnGap: 24,
  rowGap: 8,
});

export const LoginLink = styled(Link)({
  marginTop: 24,
  fontSize: 15,
  color: "rgba(255,255,255,0.85)",
  textDecoration: "underline",
  textUnderlineOffset: 4,
  "&:hover": { color: "#fff" },
});
