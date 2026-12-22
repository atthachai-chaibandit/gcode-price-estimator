"use client";

import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";

export const FormGrid = styled(Box)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: 16,
  [theme.breakpoints.down("sm")]: { gridTemplateColumns: "1fr" },
}));

export const FullRow = styled(Box)({ gridColumn: "1 / -1" });

// ช่องกรอก/เลือก สไตล์เดียวกับหน้า login
export const SettingField = styled(TextField)({
  "& .MuiOutlinedInput-root": {
    color: "#fff",
    fontSize: 16,
    borderRadius: 0,
    background: "rgba(255,255,255,0.08)",
    "& fieldset": { borderColor: "rgba(255,255,255,0.45)" },
    "&:hover fieldset": { borderColor: "#fff" },
    "&.Mui-focused fieldset": { borderColor: "#fff", borderWidth: 1 },
  },
  "& .MuiInputLabel-root": {
    color: "rgba(255,255,255,0.8)",
    fontSize: 14,
    letterSpacing: "0.06em",
  },
  "& .MuiInputLabel-root.Mui-focused": { color: "#fff" },
  "& .MuiSelect-icon": { color: "rgba(255,255,255,0.8)" },
  "& .MuiFormHelperText-root": {
    color: "rgba(255,255,255,0.7)",
    marginLeft: 2,
  },
});

export const CheckRow = styled("label")({
  display: "flex",
  alignItems: "center",
  gap: 10,
  fontSize: 16,
  cursor: "pointer",
  "& input": { width: 18, height: 18, accentColor: "#fff" },
});
