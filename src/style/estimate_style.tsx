"use client";

import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";

export const EstRoot = styled(Box)({
  position: "relative",
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#fff",
  backgroundImage: "url(/background/BlueandGreenModern_main.png)",
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  "&::before": {
    content: '""',
    position: "absolute",
    inset: 0,
    background: "rgba(4, 24, 20, 0.5)",
  },
});

export const EstText = styled("h1")({
  position: "relative",
  zIndex: 1,
  fontFamily: "var(--font-display), 'Times New Roman', serif",
  fontWeight: 400,
  fontSize: "clamp(2.5rem, 8vw, 5rem)",
});
