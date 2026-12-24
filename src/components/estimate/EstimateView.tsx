"use client";

import type { Dict } from "@/src/lib/dictionaries";
import { useState } from "react";
import Box from "@mui/material/Box";
import UploadBox from "./UploadBox";
import SettingsForm from "./SettingsForm";
import ResultPanel from "./ResultPanel";
import {
  DEFAULT_SETTINGS,
  type PrintSettings,
} from "@/src/type/estimate/print_settings";
import type { Item as Model3D } from "@/src/type/model3D/res/res_uploadmodel3D_post";

export default function EstimateView({ dict }: { dict: Dict }) {
  const [model, setModel] = useState<Model3D | null>(null);
  const [settings, setSettings] = useState<PrintSettings>(DEFAULT_SETTINGS);

  return (
    <Box
      sx={{
        display: "grid",
        // จอแคบเรียงบนลงล่าง จอกว้างแบ่งซ้ายขวา
        gridTemplateColumns: { xs: "1fr", md: "minmax(0, 3fr) minmax(0, 2fr)" },
        alignItems: "start",
        gap: 3,
        width: "100%",
      }}
    >
      <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
        <UploadBox onUploaded={setModel} t={dict.upload} common={dict.common} />
        <SettingsForm
          value={settings}
          onChange={setSettings}
          t={dict.settings}
        />
      </Box>

      {/* คอลัมน์ขวา: ค้างอยู่ใต้ header ตอนเลื่อนจอ */}
      <Box
        sx={{
          position: { md: "sticky" },
          top: { md: 88 },
          maxHeight: { md: "calc(100vh - 112px)" },
          overflowY: { md: "auto" },
        }}
      >
        <ResultPanel
          model={model}
          settings={settings}
          t={dict.result}
          common={dict.common}
        />
      </Box>
    </Box>
  );
}
