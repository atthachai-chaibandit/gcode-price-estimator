"use client";

import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Link from "next/link";

export const HeaderBar = styled("header")({
  position: "sticky",
  top: 0,
  zIndex: 20,
  width: "100%",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 16,
  padding: "12px 24px",
  color: "#fff",
  background: "rgba(4, 24, 20, 0.55)",
  backdropFilter: "blur(10px)",
  borderBottom: "1px solid rgba(255,255,255,0.25)",
});

export const Brand = styled(Link)({
  fontFamily: "var(--font-display), 'Times New Roman', serif",
  fontSize: 22,
  color: "#fff",
  textDecoration: "none",
  whiteSpace: "nowrap",
  "&:focus-visible": { outline: "2px solid #fff", outlineOffset: 3 },
});

export const Nav = styled("nav")({
  display: "flex",
  alignItems: "center",
  gap: 4,
  flex: 1,
  marginLeft: 16,
  overflowX: "auto",
});

export const NavLink = styled(Link, {
  shouldForwardProp: (p) => p !== "active",
})<{ active?: boolean }>(({ active }) => ({
  padding: "8px 14px",
  color: "#fff",
  fontSize: 14,
  fontWeight: 600,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  textDecoration: "none",
  whiteSpace: "nowrap",
  borderBottom: active ? "2px solid #fff" : "2px solid transparent",
  opacity: active ? 1 : 0.75,
  transition: "opacity 0.2s, border-color 0.2s",
  "&:hover": { opacity: 1 },
  "&:focus-visible": { outline: "2px solid #fff", outlineOffset: 2 },
}));

export const Actions = styled(Box)({
  display: "flex",
  alignItems: "center",
  gap: 8,
});

export const LangLink = styled(Link, {
  shouldForwardProp: (p) => p !== "active",
})<{ active?: boolean }>(({ active }) => ({
  padding: "6px 10px",
  color: "#fff",
  fontSize: 13,
  fontWeight: 700,
  letterSpacing: "0.1em",
  textDecoration: "none",
  border: "1px solid rgba(255,255,255,0.7)",
  background: active ? "#fff" : "transparent",
  ...(active ? { color: "#14326e" } : {}),
  "&:hover": { background: "#fff", color: "#14326e" },
  "&:focus-visible": { outline: "2px solid #fff", outlineOffset: 2 },
}));

export const HeaderLogoutBtn = styled(Button)({
  padding: "6px 16px",
  borderRadius: 0,
  color: "#fff",
  fontSize: 13,
  fontWeight: 600,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  background: "rgba(255,255,255,0.12)",
  border: "1px solid rgba(255,255,255,0.7)",
  transition: "background 0.25s, color 0.25s",
  "&:hover": { background: "#fff", color: "#14326e" },
  "&.Mui-disabled": { color: "rgba(255,255,255,0.5)" },
});
