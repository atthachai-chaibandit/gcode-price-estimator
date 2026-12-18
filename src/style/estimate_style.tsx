"use client";

import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { LoginField, LoginButton } from "./login_style";

const DISPLAY_FONT = "var(--font-display), 'Times New Roman', serif";

export { LoginField as EstField, LoginButton as EstButton };

export const EstRoot = styled(Box)({
  position: "relative",
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  padding: "72px 24px 64px",
  color: "#fff",
  backgroundImage: "url(/background/BlueandGreenModern_main.png)",
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundAttachment: "fixed",
  "&::before": {
    content: '""',
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(180deg, rgba(4,24,20,0.45) 0%, rgba(4,24,20,0.7) 100%)",
  },
});

export const EstContent = styled(Box)({
  position: "relative",
  zIndex: 1,
  width: "100%",
  maxWidth: 1080,
});

export const EstTitle = styled(Typography)({
  fontFamily: DISPLAY_FONT,
  fontWeight: 400,
  fontSize: "clamp(2.25rem, 6vw, 4rem)",
  lineHeight: 1.05,
  textTransform: "uppercase",
  textAlign: "center",
});

export const EstSubtitle = styled(Typography)({
  marginTop: 12,
  textAlign: "center",
  fontSize: 17,
  color: "rgba(255,255,255,0.9)",
});

export const EstLayout = styled(Box)(({ theme }) => ({
  marginTop: 40,
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: 24,
  alignItems: "start",
  [theme.breakpoints.down("md")]: { gridTemplateColumns: "1fr" },
}));

export const EstCard = styled(Box)({
  padding: "28px",
  background: "rgba(255,255,255,0.1)",
  backdropFilter: "blur(14px)",
  WebkitBackdropFilter: "blur(14px)",
  border: "1px solid rgba(255,255,255,0.28)",
  boxShadow: "0 20px 60px rgba(0,0,0,0.25)",
  display: "flex",
  flexDirection: "column",
  gap: 20,
});

export const EstCardTitle = styled(Typography)({
  fontSize: 16,
  fontWeight: 600,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
});

export const EstDrop = styled("label", {
  shouldForwardProp: (p) => p !== "active",
})<{ active?: boolean }>(({ active }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: 6,
  minHeight: 160,
  padding: 24,
  textAlign: "center",
  cursor: "pointer",
  fontSize: 16,
  border: `1.5px dashed ${active ? "#fff" : "rgba(255,255,255,0.55)"}`,
  background: active ? "rgba(255,255,255,0.18)" : "rgba(255,255,255,0.06)",
  transition: "background 0.2s, border-color 0.2s",
  "&:hover": { background: "rgba(255,255,255,0.14)", borderColor: "#fff" },
  "& input": { display: "none" },
}));

export const EstGrid2 = styled(Box)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: 16,
  [theme.breakpoints.down("sm")]: { gridTemplateColumns: "1fr" },
}));

export const EstRow = styled(Box, {
  shouldForwardProp: (p) => p !== "strong",
})<{ strong?: boolean }>(({ strong }) => ({
  display: "flex",
  justifyContent: "space-between",
  fontSize: strong ? 20 : 16,
  fontWeight: strong ? 600 : 400,
  paddingTop: strong ? 16 : 0,
  borderTop: strong ? "1px solid rgba(255,255,255,0.4)" : "none",
}));

export const EstTotal = styled(Typography)({
  fontFamily: DISPLAY_FONT,
  fontSize: "clamp(2.5rem, 6vw, 3.5rem)",
  lineHeight: 1,
});

export const EstHint = styled(Typography)({
  fontSize: 14,
  color: "rgba(255,255,255,0.8)",
});
