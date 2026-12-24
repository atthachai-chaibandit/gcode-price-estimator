"use client";

import type { Dict } from "@/src/lib/dictionaries";
import { useRef, useState } from "react";
import Pagination from "@mui/material/Pagination";
import { useListestimatejobsQuery } from "@/src/lib/redux/service/estimate-jobs";
import { useGetlistmaterialsQuery } from "@/src/lib/redux/service/materials";
import { useListmodelsQuery } from "@/src/lib/redux/service/models";
import { useListquotesQuery } from "@/src/lib/redux/service/quotes";
import type { QuoteRow, QuoteStatus } from "@/src/type/quotes/quote_row";
import { EmptyText } from "@/src/style/quotes_style";
import PageTitle from "@/src/components/shared/PageTitle";
import StatusFilter from "@/src/components/quotes/StatusFilter";
import QuoteTable from "@/src/components/quotes/QuoteTable";

const PAGE_SIZE = 12;

type Filter = "all" | "quoted" | "failed" | "notified";

// backend ส่งเวลาเป็น UTC แบบ "YYYY-MM-DD HH:MM:SS" ต้องเติม Z ให้ JS อ่านถูก
const toIso = (s: string) => (s.includes("T") ? s : `${s.replace(" ", "T")}Z`);

// ดึงใหม่ทุกครั้งที่เปิดหน้า จะได้เห็นรายการที่เพิ่งส่ง
const FRESH = { refetchOnMountOrArgChange: true };

// ต่อข้อมูล 4 เส้นเป็นแถวในตาราง (ยึดงานประเมินเป็นหลัก เพราะงานที่ประเมินไม่ได้ไม่มีใบเสนอราคา)
function useHistoryRows() {
  const jobs = useListestimatejobsQuery(undefined, FRESH);
  const quotes = useListquotesQuery(undefined, FRESH);
  const models = useListmodelsQuery(undefined, FRESH);
  const materials = useGetlistmaterialsQuery();
  const all = [jobs, quotes, models, materials];

  const rows: QuoteRow[] = (jobs.data?.items ?? []).map((job) => {
    // quotes เรียงใหม่สุดก่อน จึงได้ใบล่าสุดของงาน
    const quote = quotes.data?.items.find((q) => q.print_job_id === job.id);
    const status: QuoteStatus = quote
      ? "quoted"
      : job.shop_notified
        ? "notified"
        : job.gcode_status === "failed"
          ? "failed"
          : job.gcode_status === "generating"
            ? "generating"
            : "pending";
    return {
      id: job.id,
      modelName:
        models.data?.items.find((m) => m.id === job.model_file_id)
          ?.original_name ?? "—",
      quantity: job.quantity,
      infill: job.infill_percent,
      material:
        materials.data?.items.find((m) => m.id === job.material_id)?.name ?? "—",
      layerHeight: job.layer_height_mm,
      createdAt: toIso(job.created_at),
      status,
      totalPrice: quote?.total_price ?? null,
    };
  });

  return {
    rows,
    isLoading: all.some((q) => q.isLoading),
    isError: all.some((q) => q.isError),
  };
}

type Props = {
  lang: string;
  t: Dict["quotes"];
  status: Dict["status"];
  loadingText: string;
};

export default function QuotesView({ lang, t, status, loadingText }: Props) {
  const [filter, setFilter] = useState<Filter>("all");

  const history = useHistoryRows();
  const [page, setPage] = useState(1);
  const listTop = useRef<HTMLDivElement>(null);

  const rows =
    filter === "all"
      ? history.rows
      : history.rows.filter((r) => r.status === filter);

  const pageCount = Math.ceil(rows.length / PAGE_SIZE);
  // กันค้างอยู่หน้าที่ไม่มีแล้ว เมื่อจำนวนรายการลดลง
  const current = Math.min(page, Math.max(pageCount, 1));
  const pageRows = rows.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  return (
    <>
      <PageTitle title={t.title} subtitle={t.subtitle} />
      <StatusFilter<Filter>
        value={filter}
        onChange={(value) => {
          setFilter(value);
          setPage(1);
        }}
        options={[
          { value: "all", label: t.all },
          { value: "quoted", label: status.quoted },
          { value: "failed", label: status.failed },
          { value: "notified", label: status.notified },
        ]}
      />
      {history.isError ? (
        <EmptyText>{t.error}</EmptyText>
      ) : history.isLoading ? (
        <EmptyText>{loadingText}</EmptyText>
      ) : (
        <>
          {/* จุดที่เลื่อนกลับมาเมื่อเปลี่ยนหน้า เว้นที่ให้ header ที่ค้างด้านบน */}
          <div ref={listTop} style={{ scrollMarginTop: 96 }}>
            <QuoteTable
              rows={pageRows}
              lang={lang}
              labels={t}
              statusLabels={status}
            />
          </div>
          {pageCount > 1 && (
            <Pagination
              count={pageCount}
              page={current}
              onChange={(_, value) => {
                setPage(value);
                listTop.current?.scrollIntoView({ behavior: "smooth" });
              }}
              shape="rounded"
              sx={{
                alignSelf: "center",
                display: "flex",
                justifyContent: "center",
                mt: 2,
                "& .MuiPaginationItem-root": {
                  color: "#fff",
                  borderColor: "rgba(255,255,255,0.5)",
                },
                "& .MuiPaginationItem-root.Mui-selected": {
                  background: "#fff",
                  color: "#14326e",
                },
                "& .MuiPaginationItem-root.Mui-selected:hover": {
                  background: "#fff",
                },
              }}
            />
          )}
        </>
      )}
    </>
  );
}
