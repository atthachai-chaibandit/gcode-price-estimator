"use client";

import { useState } from "react";
import { EstCard, EstCardTitle, EstDrop, EstHint } from "@/src/style/estimate_style";

type Props = {
  t: { title: string; drop: string; hint: string };
  fileName: string;
  error: string;
  onFile: (f: File) => void;
};

export default function UploadCard({ t, fileName, error, onFile }: Props) {
  const [over, setOver] = useState(false);
  return (
    <EstCard>
      <EstCardTitle>{t.title}</EstCardTitle>
      <EstDrop
        active={over}
        onDragOver={(e) => {
          e.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          const f = e.dataTransfer.files[0];
          if (f) onFile(f);
        }}
      >
        <input
          type="file"
          accept=".gcode,.gco,.g,.txt"
          onChange={(e) => e.target.files?.[0] && onFile(e.target.files[0])}
        />
        <strong>{fileName || t.drop}</strong>
        <EstHint>{t.hint}</EstHint>
      </EstDrop>
      {error && <EstHint sx={{ color: "#ffd6d6" }}>{error}</EstHint>}
    </EstCard>
  );
}
