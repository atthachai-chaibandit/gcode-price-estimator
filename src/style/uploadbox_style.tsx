"use client";

import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

const DISPLAY_FONT = "var(--font-display), 'Times New Roman', serif";

// การ์ดกระจกฝ้า ให้เข้ากับหน้า login
export const UploadCard = styled(Box)({
  width: "100%",
  padding: 24,
  color: "#fff",
  background: "rgba(255,255,255,0.08)",
  backdropFilter: "blur(10px)",
  border: "1px solid rgba(255,255,255,0.35)",
});

export const UploadTitle = styled(Typography)({
  fontFamily: DISPLAY_FONT,
  fontWeight: 400,
  fontSize: 28,
  letterSpacing: "0.02em",
  textTransform: "uppercase",
  marginBottom: 16,
});

// กล่องลากไฟล์มาวาง / คลิกเพื่อเลือก
export const DropZone = styled(Box, {
  shouldForwardProp: (prop) => prop !== "dragging" && prop !== "busy",
})<{ dragging?: boolean; busy?: boolean }>(({ dragging, busy }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: 8,
  minHeight: 180,
  padding: 24,
  textAlign: "center",
  cursor: busy ? "progress" : "pointer",
  border: `2px dashed ${dragging ? "#fff" : "rgba(255,255,255,0.5)"}`,
  background: dragging ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.06)",
  transition: "background 0.2s, border-color 0.2s",
  opacity: busy ? 0.7 : 1,
  "&:hover": { background: "rgba(255,255,255,0.14)", borderColor: "#fff" },
  "&:focus-visible": { outline: "2px solid #fff", outlineOffset: 3 },
}));

export const DropHint = styled(Typography)({
  fontSize: 17,
  letterSpacing: "0.04em",
});

export const DropSub = styled(Typography)({
  fontSize: 14,
  color: "rgba(255,255,255,0.7)",
});

export const HiddenInput = styled("input")({ display: "none" });

export const ErrorText = styled(Typography)({
  marginTop: 12,
  fontSize: 15,
  color: "#ffd6d6",
});

// ผลหลังอัปโหลด
export const ResultBox = styled(Box)({
  marginTop: 20,
  paddingTop: 16,
  borderTop: "1px solid rgba(255,255,255,0.25)",
});

export const FileName = styled(Typography)({
  fontSize: 17,
  fontWeight: 600,
  wordBreak: "break-all",
});

export const StatGrid = styled(Box)({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
  gap: 12,
  marginTop: 12,
});

export const Stat = styled(Box)({
  padding: "10px 12px",
  background: "rgba(255,255,255,0.08)",
  border: "1px solid rgba(255,255,255,0.2)",
});

export const StatLabel = styled(Typography)({
  fontSize: 12,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: "rgba(255,255,255,0.7)",
});

export const StatValue = styled(Typography)({ fontSize: 18 });

export const StatusBadge = styled("span", {
  shouldForwardProp: (prop) => prop !== "ok",
})<{ ok: boolean }>(({ ok }) => ({
  display: "inline-block",
  marginTop: 12,
  padding: "4px 12px",
  fontSize: 13,
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  color: ok ? "#c8ffd9" : "#ffd6d6",
  border: `1px solid ${ok ? "#7ee0a0" : "#ff9a9a"}`,
  background: ok ? "rgba(60,180,100,0.2)" : "rgba(220,70,70,0.2)",
}));
