"use client";

import { useState } from "react";
import UploadBox from "./UploadBox";
import SettingsForm from "./SettingsForm";
import ResultPanel from "./ResultPanel";
import {
  DEFAULT_SETTINGS,
  type PrintSettings,
} from "@/src/type/estimeate/print_settings";
import type { Item as Model3D } from "@/src/type/model3D/res/res_uploadmodel3D_post";

export default function EstimateView() {
  const [model, setModel] = useState<Model3D | null>(null);
  const [settings, setSettings] = useState<PrintSettings>(DEFAULT_SETTINGS);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 24,
        width: "100%",
      }}
    >
      <UploadBox onUploaded={setModel} />
      <SettingsForm value={settings} onChange={setSettings} />
      <ResultPanel model={model} settings={settings} />
    </div>
  );
}
