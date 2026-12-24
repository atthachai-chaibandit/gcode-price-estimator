"use client";

import type { Dict } from "@/src/lib/dictionaries";
import type { QuoteStatus } from "@/src/type/quotes/quote_row";
import { Badge } from "@/src/style/quotes_style";

export default function StatusBadge({
  status,
  labels,
}: {
  status: QuoteStatus;
  labels: Dict["status"];
}) {
  return <Badge status={status}>{labels[status]}</Badge>;
}
