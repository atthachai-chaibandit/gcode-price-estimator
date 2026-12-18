"use client";

import { useMemo, useState } from "react";
import {
  EstRoot, EstContent, EstTitle, EstSubtitle, EstLayout,
} from "@/src/style/estimate_style";
import { calcPrice, defaultSettings, type Settings } from "@/src/lib/estimate/calc";
import { parseGcode } from "@/src/lib/estimate/gcode";
import LogoutButton from "@/src/components/LogoutButton";
import UploadCard from "./UploadCard";
import SettingsCard from "./SettingsCard";
import ResultCard from "./ResultCard";
import type { EstimateText } from "./text";

export default function EstimateView({ t, lang }: { t: EstimateText; lang: string }) {
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState("");
  const [grams, setGrams] = useState("");
  const [hours, setHours] = useState("");
  const [settings, setSettings] = useState<Settings>(defaultSettings);

  async function onFile(f: File) {
    setError("");
    setFileName(f.name);
    const info = parseGcode(await f.text());
    if (info.grams !== undefined) setGrams(info.grams.toFixed(1));
    if (info.hours !== undefined) setHours(info.hours.toFixed(2));
    if (info.grams === undefined || info.hours === undefined) setError(t.upload.notFound);
  }

  const result = useMemo(() => {
    const g = Number(grams);
    const h = Number(hours);
    return g > 0 && h > 0 ? calcPrice(g, h, settings) : null;
  }, [grams, hours, settings]);

  return (
    <EstRoot>
      <LogoutButton lang={lang} label={t.logout} loadingLabel={t.loggingOut} />
      <EstContent>
        <EstTitle variant="h1">{t.title}</EstTitle>
        <EstSubtitle>{t.subtitle}</EstSubtitle>
        <EstLayout>
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <UploadCard t={t.upload} fileName={fileName} error={error} onFile={onFile} />
            <SettingsCard t={t.settings} grams={grams} hours={hours}
              settings={settings} onGrams={setGrams} onHours={setHours} onSettings={setSettings} />
          </div>
          <ResultCard t={t.result} r={result} />
        </EstLayout>
      </EstContent>
    </EstRoot>
  );
}
