"use client";

import { styled } from "@mui/material/styles";
import Button from "@mui/material/Button";

export const LogoutBtn = styled(Button)({
  position: "fixed",
  top: 20,
  right: 24,
  zIndex: 10,
  padding: "8px 20px",
  borderRadius: 0,
  color: "#fff",
  fontSize: 14,
  fontWeight: 600,
  letterSpacing: "0.16em",
  textTransform: "uppercase",
  background: "rgba(255,255,255,0.12)",
  backdropFilter: "blur(6px)",
  border: "1px solid rgba(255,255,255,0.7)",
  transition: "background 0.25s, color 0.25s",
  "&:hover": { background: "#fff", color: "#14326e" },
  "&.Mui-disabled": { color: "rgba(255,255,255,0.5)" },
});
