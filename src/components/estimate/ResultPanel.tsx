"use client";

import type { Dict } from "@/src/lib/dictionaries";
import { useState } from "react";
import {
  useCreateestimatejobMutation,
  useLazyGetestimatejobQuery,
} from "@/src/lib/redux/service/estimate-jobs";
import { useCreatequotesMutation } from "@/src/lib/redux/service/quotes";
import type { PrintSettings } from "@/src/type/estimate/print_settings";
import type { Item as Model3D } from "@/src/type/model3D/res/res_uploadmodel3D_post";
import type { Item as Quote } from "@/src/type/quotes/res/res_quotes_post";
import {
  UploadCard,
  UploadTitle,
  ErrorText,
  StatGrid,
  Stat,
  StatLabel,
  StatValue,
} from "@/src/style/uploadbox_style";
import {
  CalcButton,
  HintText,
  QuoteBox,
  PriceRow,
  TotalRow,
  TotalPrice,
  NoteText,
  StaleText,
} from "@/src/style/resultpanel_style";
import { useParams, useRouter } from "next/navigation";

type Props = {
  model: Model3D | null;
  settings: PrintSettings;
  onQuoted?: (quote: Quote) => void;
  t: Dict["result"];
  common: Dict["common"];
};

function readError(err: unknown, fallback: string, offline: string): string {
  const e = err as { status?: number | string; data?: { error?: string } };
  if (e?.data?.error) return e.data.error;
  if (e?.status === "FETCH_ERROR") return offline;
  return fallback;
}

const money = (n: number) =>
  n.toLocaleString("th-TH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

function duration(sec: number, t: Dict["result"]) {
  const h = Math.floor(sec / 3600);
  const m = Math.round((sec % 3600) / 60);
  return h > 0 ? `${h} ${t.hours} ${m} ${t.minutes}` : `${m} ${t.minutes}`;
}

export default function ResultPanel({
  model,
  settings,
  onQuoted,
  t,
  common,
}: Props) {
  const [createJob, jobState] = useCreateestimatejobMutation();
  const [createQuote, quoteState] = useCreatequotesMutation();
  const [result, setResult] = useState<{ quote: Quote; key: string } | null>(
    null,
  );
  const [error, setError] = useState("");

  const [fetchJob] = useLazyGetestimatejobQuery();
  const [failed, setFailed] = useState<{ jobId: string; key: string } | null>(
    null,
  );
  const { lang } = useParams<{ lang: string }>();
  const router = useRouter();

  const busy = jobState.isLoading || quoteState.isLoading;
  const modelOk = model?.validation_status === "valid";
  const settingsOk = settings.printerId !== "" && settings.materialId !== "";
  const canCalc = modelOk && settingsOk && !busy;

  // กุญแจเทียบว่าค่าที่เลือกตอนนี้ ตรงกับที่ใช้คำนวณครั้งล่าสุดหรือไม่
  const key = JSON.stringify([model?.id, settings]);
  const stale = result !== null && result.key !== key;

  async function calculate() {
    if (!model || settings.printerId === "" || settings.materialId === "")
      return;
    setError("");
    setFailed(null);
    let jobId = "";
    try {
      // 1) สร้างงานประเมิน
      const job = await createJob({
        model_file_id: model.id,
        printer_id: settings.printerId,
        material_id: settings.materialId,
        layer_height_mm: settings.layerHeight,
        infill_percent: settings.infill,
        supports: settings.supports,
        quantity: settings.quantity,
        wall_count: settings.wallCount,
        shell_layers: settings.shellLayers,
      }).unwrap();
      jobId = job.item.id;

      // 2) ขอใบเสนอราคา
      const res = await createQuote(jobId).unwrap();
      setResult({ quote: res.item, key });
      onQuoted?.(res.item);
    } catch (err) {
      setResult(null);
      setError(readError(err, t.failed, common.connectError));
      if (!jobId) return;
      const check = await fetchJob(jobId);
      if (check.data?.item.gcode_status === "failed") setFailed({ jobId, key });
    }
  }

  const q = result?.quote;
  const unit = q?.currency === "THB" ? t.baht : q?.currency;
  const base = q ? q.material_cost + q.machine_cost + q.electricity_cost : 0;

  const hint = !model
    ? t.uploadFirst
    : !modelOk
      ? t.badModel
      : !settingsOk
        ? t.chooseFirst
        : "";

  return (
    <UploadCard>
      <UploadTitle>{t.title}</UploadTitle>

      <CalcButton type="button" onClick={calculate} disabled={!canCalc}>
        {busy ? t.calculating : q ? t.recalculate : t.calculate}
      </CalcButton>

      {hint && <HintText>{hint}</HintText>}
      {error && <ErrorText>{error}</ErrorText>}

      {failed?.key === key && (
        <CalcButton
          type="button"
          onClick={() =>
            router.push(`/${lang}/contact-shop?jobId=${failed.jobId}`)
          }
        >
          {t.contactShop}
        </CalcButton>
      )}

      {q && (
        <QuoteBox stale={stale}>
          {stale && <StaleText>{t.stale}</StaleText>}

          <StatGrid>
            <Stat>
              <StatLabel>{t.time}</StatLabel>
              <StatValue>{duration(q.print_time_sec, t)}</StatValue>
            </Stat>
            <Stat>
              <StatLabel>{t.weight}</StatLabel>
              <StatValue>{q.filament_g} g</StatValue>
            </Stat>
          </StatGrid>

          <div style={{ marginTop: 16 }}>
            <PriceRow>
              <span>{t.materialCost}</span>
              <span>{money(q.material_cost)}</span>
            </PriceRow>
            <PriceRow>
              <span>{t.machineCost}</span>
              <span>{money(q.machine_cost)}</span>
            </PriceRow>
            <PriceRow>
              <span>{t.electricity}</span>
              <span>{money(q.electricity_cost)}</span>
            </PriceRow>
            <PriceRow>
              <span>
                {t.margin} ({q.margin_percent}%)
              </span>
              <span>{money((base * q.margin_percent) / 100)}</span>
            </PriceRow>
            <PriceRow>
              <span>{t.labor}</span>
              <span>{money(q.labor_cost)}</span>
            </PriceRow>
            {q.vat_amount > 0 && (
              <PriceRow>
                <span>{t.vat}</span>
                <span>{money(q.vat_amount)}</span>
              </PriceRow>
            )}
          </div>

          <TotalRow>
            <span>{t.total}</span>
            <span>
              <TotalPrice>{money(q.total_price)}</TotalPrice> {unit}
            </span>
          </TotalRow>

          {q.source === "estimate" && <NoteText>{t.estimateNote}</NoteText>}
        </QuoteBox>
      )}
    </UploadCard>
  );
}
