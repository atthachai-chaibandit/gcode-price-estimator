"use client";

import { useState } from "react";
import { MOCK_QUOTES } from "@/src/lib/mock_quotes";
import PageTitle from "@/src/components/PageTitle";
import StatusFilter from "@/src/components/StatusFilter";
import QuoteTable from "@/src/components/QuoteTable";

type Filter = "all" | "quoted" | "failed";

const TEXT = {
  th: {
    title: "ประวัติการประเมิน",
    subtitle: "ผลประเมินราคาทั้งหมดของคุณ กดที่แถวเพื่อดูรายละเอียด",
    all: "ทั้งหมด",
    quoted: "ประเมินแล้ว",
    failed: "ประเมินไม่ได้ (แจ้งร้านแล้ว)",
    model: "โมเดล",
    material: "วัสดุ / ความหนาชั้น",
    date: "วันที่",
    status: "สถานะ",
    price: "ราคา",
    empty: "ไม่มีรายการในสถานะนี้",
    pieces: "ชิ้น",
  },
  en: {
    title: "Estimate history",
    subtitle: "All your price estimates. Click a row for details.",
    all: "All",
    quoted: "Estimated",
    failed: "Could not estimate (shop notified)",
    model: "Model",
    material: "Material / Layer",
    date: "Date",
    status: "Status",
    price: "Price",
    empty: "No items with this status",
    pieces: "pcs",
  },
} as const;

export default function QuotesView({ lang }: { lang: string }) {
  const t = TEXT[lang === "th" ? "th" : "en"];
  const [filter, setFilter] = useState<Filter>("all");

  const rows =
    filter === "all" ? MOCK_QUOTES : MOCK_QUOTES.filter((r) => r.status === filter);

  return (
    <>
      <PageTitle title={t.title} subtitle={t.subtitle} />
      <StatusFilter<Filter>
        value={filter}
        onChange={setFilter}
        options={[
          { value: "all", label: t.all },
          { value: "quoted", label: t.quoted },
          { value: "failed", label: t.failed },
        ]}
      />
      <QuoteTable rows={rows} lang={lang} labels={t} />
    </>
  );
}
