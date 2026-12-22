"use client";

import type { QuoteStatus } from "@/src/type/quotes/quote_row";
import { Badge } from "@/src/style/quotes_style";

const LABELS: Record<"th" | "en", Record<QuoteStatus, string>> = {
  th: { quoted: "ประเมินแล้ว", generating: "กำลังคำนวณ", failed: "แจ้งร้านแล้ว" },
  en: { quoted: "Estimated", generating: "Calculating", failed: "Shop notified" },
};

export default function StatusBadge({
  status,
  lang,
}: {
  status: QuoteStatus;
  lang: string;
}) {
  const l = lang === "th" ? "th" : "en";
  return <Badge status={status}>{LABELS[l][status]}</Badge>;
}
