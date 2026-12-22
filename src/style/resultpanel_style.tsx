"use client";

import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

// ปุ่มคำนวณ สไตล์เดียวกับปุ่มหน้า login
export const CalcButton = styled(Button)({
  alignSelf: "stretch",
  width: "100%",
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
  transition: "background 0.25s, color 0.25s",
  "&:hover": { background: "#fff", color: "#14326e" },
  "&:focus-visible": { outline: "2px solid #fff", outlineOffset: 3 },
  "&.Mui-disabled": {
    color: "rgba(255,255,255,0.5)",
    borderColor: "rgba(255,255,255,0.3)",
    background: "rgba(255,255,255,0.05)",
  },
});

export const HintText = styled(Typography)({
  marginTop: 10,
  fontSize: 14,
  color: "rgba(255,255,255,0.7)",
});

// ผลลัพธ์ ถ้าค่าที่เลือกเปลี่ยนไปแล้ว (stale) ให้จางลง
export const QuoteBox = styled(Box, {
  shouldForwardProp: (prop) => prop !== "stale",
})<{ stale?: boolean }>(({ stale }) => ({
  marginTop: 20,
  paddingTop: 16,
  borderTop: "1px solid rgba(255,255,255,0.25)",
  opacity: stale ? 0.45 : 1,
  transition: "opacity 0.2s",
}));

export const PriceRow = styled(Box)({
  display: "flex",
  justifyContent: "space-between",
  gap: 16,
  padding: "6px 0",
  fontSize: 16,
  borderBottom: "1px solid rgba(255,255,255,0.12)",
});

export const TotalRow = styled(Box)({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "baseline",
  gap: 16,
  marginTop: 14,
  fontSize: 18,
  letterSpacing: "0.06em",
  textTransform: "uppercase",
});

export const TotalPrice = styled("span")({
  fontFamily: "var(--font-display), 'Times New Roman', serif",
  fontSize: 40,
  lineHeight: 1,
});

export const NoteText = styled(Typography)({
  marginTop: 12,
  fontSize: 13,
  color: "rgba(255,255,255,0.65)",
});

export const StaleText = styled(Typography)({
  marginBottom: 12,
  fontSize: 14,
  color: "#ffe9a8",
});
