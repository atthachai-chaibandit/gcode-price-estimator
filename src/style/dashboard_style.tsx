"use client";

import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Link from "next/link";

const DISPLAY_FONT = "var(--font-display), 'Times New Roman', serif";

export const DashRoot = styled(Box)({
  position: "relative",
  minHeight: "100vh",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  padding: "96px 24px 64px",
  color: "#fff",
  backgroundImage: "url(/background/Blue_and_Green_Modern_dashboard.png)",
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  backgroundAttachment: "fixed",
  "&::before": {
    content: '""',
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(180deg, rgba(8,24,64,0.35) 0%, rgba(8,24,64,0.6) 100%)",
  },
});

export const DashContent = styled(Box)({
  position: "relative",
  zIndex: 1,
  width: "100%",
  maxWidth: 1080,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  textAlign: "center",
});

export const DashTitle = styled(Typography)({
  fontFamily: DISPLAY_FONT,
  fontWeight: 400,
  fontSize: "clamp(2.75rem, 8vw, 5.5rem)",
  lineHeight: 1.05,
  letterSpacing: "-0.02em",
  textTransform: "uppercase",
  textShadow: "0 4px 30px rgba(0,0,0,0.3)",
});

export const DashSubtitle = styled(Typography)({
  marginTop: 24,
  maxWidth: 560,
  fontSize: 18,
  lineHeight: 1.6,
  color: "rgba(255,255,255,0.92)",
});

export const DashGrid = styled(Box)(({ theme }) => ({
  width: "100%",
  marginTop: 64,
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: 24,
  textAlign: "left",
  [theme.breakpoints.down("md")]: { gridTemplateColumns: "1fr" },
}));

export const DashCard = styled(Box)({
  padding: "28px 28px 32px",
  background: "rgba(255,255,255,0.1)",
  backdropFilter: "blur(14px)",
  WebkitBackdropFilter: "blur(14px)",
  border: "1px solid rgba(255,255,255,0.28)",
  boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
  transition: "transform 0.25s, background 0.25s",
  "&:hover": {
    transform: "translateY(-4px)",
    background: "rgba(255,255,255,0.16)",
  },
});

export const DashCardNumber = styled(Typography)({
  fontFamily: DISPLAY_FONT,
  fontSize: 40,
  lineHeight: 1,
  color: "rgba(255,255,255,0.75)",
});

export const DashCardTitle = styled(Typography)({
  marginTop: 16,
  fontSize: 18,
  fontWeight: 600,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
});

export const DashCardText = styled(Typography)({
  marginTop: 8,
  fontSize: 16,
  lineHeight: 1.6,
  color: "rgba(255,255,255,0.88)",
});

export const DashButton = styled(Link)({
  marginTop: 48,
  padding: "14px 40px",
  color: "#fff",
  fontSize: 16,
  fontWeight: 600,
  letterSpacing: "0.2em",
  textTransform: "uppercase",
  textDecoration: "none",
  background: "rgba(255,255,255,0.12)",
  backdropFilter: "blur(6px)",
  border: "1px solid rgba(255,255,255,0.7)",
  transition: "background 0.25s, color 0.25s",
  "&:hover": { background: "#fff", color: "#14326e" },
});
