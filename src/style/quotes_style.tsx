"use client";

import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";

export const QuotesRoot = styled(Box)({
  position: "relative",
  minHeight: "100vh",
  color: "#fff",
  backgroundImage: "url(/background/BlueandGreenModern_main.png)",
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  backgroundAttachment: "fixed",
  "&::before": {
    content: '""',
    position: "fixed",
    inset: 0,
    background: "rgba(4, 24, 20, 0.5)",
    pointerEvents: "none",
  },
});

export const QuotesMain = styled("main")({
  position: "relative",
  zIndex: 1,
  maxWidth: 920,
  margin: "0 auto",
  padding: "32px 24px 64px",
});

export const TitleText = styled("h1")({
  margin: 0,
  fontFamily: "var(--font-display), 'Times New Roman', serif",
  fontWeight: 400,
  fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
});

export const SubText = styled("p")({
  margin: "6px 0 24px",
  fontSize: 15,
  color: "rgba(255,255,255,0.7)",
});

export const FilterBar = styled("div")({
  display: "flex",
  flexWrap: "wrap",
  gap: 8,
  marginBottom: 16,
});

export const FilterChip = styled("button", {
  shouldForwardProp: (p) => p !== "active",
})<{ active?: boolean }>(({ active }) => ({
  padding: "6px 14px",
  fontSize: 13,
  fontFamily: "inherit",
  cursor: "pointer",
  color: active ? "#14326e" : "#fff",
  fontWeight: active ? 700 : 400,
  background: active ? "#fff" : "transparent",
  border: "1px solid rgba(255,255,255,0.28)",
  "&:focus-visible": { outline: "2px solid #fff", outlineOffset: 2 },
}));

export const TableCard = styled("div")({
  padding: "8px 8px 0",
  background: "rgba(4, 24, 20, 0.55)",
  backdropFilter: "blur(8px)",
  border: "1px solid rgba(255,255,255,0.28)",
  overflowX: "auto",
});

export const Table = styled("table")({
  width: "100%",
  borderCollapse: "collapse",
});

export const Th = styled("th", {
  shouldForwardProp: (p) => p !== "num" && p !== "hideSm",
})<{ num?: boolean; hideSm?: boolean }>(({ num, hideSm }) => ({
  padding: "10px 12px",
  fontSize: 12,
  fontWeight: 600,
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  textAlign: num ? "right" : "left",
  color: "rgba(255,255,255,0.7)",
  borderBottom: "1px solid rgba(255,255,255,0.28)",
  "@media (max-width: 640px)": hideSm ? { display: "none" } : {},
}));

export const Tr = styled("tr")({
  cursor: "pointer",
  "&:hover td": { background: "rgba(255,255,255,0.07)" },
  "&:focus-visible": { outline: "2px solid #fff", outlineOffset: -2 },
});

export const Td = styled("td", {
  shouldForwardProp: (p) => p !== "num" && p !== "hideSm",
})<{ num?: boolean; hideSm?: boolean }>(({ num, hideSm }) => ({
  padding: "14px 12px",
  fontSize: 15,
  textAlign: num ? "right" : "left",
  fontVariantNumeric: num ? "tabular-nums" : "normal",
  borderBottom: "1px solid rgba(255,255,255,0.12)",
  "@media (max-width: 640px)": hideSm ? { display: "none" } : {},
}));

export const FileName = styled("div")({ fontWeight: 600 });
export const Meta = styled("div")({
  marginTop: 2,
  fontSize: 12,
  color: "rgba(255,255,255,0.7)",
});
export const Dash = styled("span")({ color: "rgba(255,255,255,0.7)" });

export const EmptyText = styled("p")({
  margin: 0,
  padding: "32px 0",
  textAlign: "center",
  color: "rgba(255,255,255,0.7)",
});

const BADGE: Record<string, { color: string; border: string }> = {
  quoted: { color: "#cfe3ff", border: "#7fb2ff" },
  generating: { color: "#d9d4ff", border: "#9a8cff" },
  failed: { color: "#ffd2a8", border: "#ff9f5a" },
  notified: { color: "#c9f5d0", border: "#5fd37a" },
  pending: { color: "#e0e0e0", border: "#a0a0a0" },
};

export const Badge = styled("span", {
  shouldForwardProp: (p) => p !== "status",
})<{ status: string }>(({ status }) => ({
  display: "inline-block",
  padding: "3px 10px",
  fontSize: 12,
  fontWeight: 700,
  letterSpacing: "0.08em",
  whiteSpace: "nowrap",
  color: BADGE[status]?.color ?? "#fff",
  border: `1px solid ${BADGE[status]?.border ?? "#fff"}`,
}));
