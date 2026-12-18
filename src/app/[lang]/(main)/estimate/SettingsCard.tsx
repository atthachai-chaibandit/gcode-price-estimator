"use client";

import { EstCard, EstCardTitle, EstField, EstGrid2 } from "@/src/style/estimate_style";
import type { Settings } from "@/src/lib/estimate/calc";

type Props = {
  t: Record<string, string>;
  grams: string;
  hours: string;
  settings: Settings;
  onGrams: (v: string) => void;
  onHours: (v: string) => void;
  onSettings: (s: Settings) => void;
};

export default function SettingsCard({
  t, grams, hours, settings, onGrams, onHours, onSettings,
}: Props) {
  const num = (k: keyof Settings) => ({
    type: "number",
    value: settings[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
      onSettings({ ...settings, [k]: Math.max(0, Number(e.target.value)) }),
    slotProps: { htmlInput: { min: 0, step: "any" } },
    fullWidth: true,
  });
  return (
    <EstCard>
      <EstCardTitle>{t.title}</EstCardTitle>
      <EstGrid2>
        <EstField label={t.grams} type="number" value={grams}
          onChange={(e) => onGrams(e.target.value)}
          slotProps={{ htmlInput: { min: 0, step: "any" } }} fullWidth />
        <EstField label={t.hours} type="number" value={hours}
          onChange={(e) => onHours(e.target.value)}
          slotProps={{ htmlInput: { min: 0, step: "any" } }} fullWidth />
        <EstField label={t.pricePerKg} {...num("pricePerKg")} />
        <EstField label={t.watt} {...num("watt")} />
        <EstField label={t.kwhRate} {...num("kwhRate")} />
        <EstField label={t.machinePerHour} {...num("machinePerHour")} />
        <EstField label={t.marginPct} {...num("marginPct")} />
      </EstGrid2>
    </EstCard>
  );
}
