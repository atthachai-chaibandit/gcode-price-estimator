"use client";

import type { Dict } from "@/src/lib/dictionaries";
import { useRouter } from "next/navigation";
import { useGetestimatejobQuery } from "@/src/lib/redux/service/estimate-jobs";
import { useGetlistmaterialsQuery } from "@/src/lib/redux/service/materials";
import { useGetmodelQuery } from "@/src/lib/redux/service/models";
import { useListquotesQuery } from "@/src/lib/redux/service/quotes";
import PageTitle from "@/src/components/shared/PageTitle";
import { CalcButton, PriceRow, TotalRow } from "@/src/style/resultpanel_style";
import { ErrorText, UploadCard } from "@/src/style/uploadbox_style";

const money = (n: number) => `฿ ${n.toFixed(2)}`;

export default function QuoteDetailView({
  lang,
  id,
  dict,
}: {
  lang: string;
  id: string;
  dict: Dict;
}) {
  const t = dict.quoteDetail;
  const price = dict.result; // ชื่อรายการราคาใช้ชุดเดียวกับหน้าประเมิน
  const router = useRouter();
  // ดึงใหม่ทุกครั้งที่เปิด จะได้เห็นว่าแจ้งร้านไปแล้ว
  const job = useGetestimatejobQuery(id, { refetchOnMountOrArgChange: true });
  const item = job.data?.item;
  const model = useGetmodelQuery(item?.model_file_id ?? "", { skip: !item });
  const materials = useGetlistmaterialsQuery();
  const quotes = useListquotesQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });
  const quote = quotes.data?.items.find((q) => q.print_job_id === id);
  const material = materials.data?.items.find(
    (m) => m.id === item?.material_id,
  );

  const back = (
    <CalcButton type="button" onClick={() => router.push(`/${lang}/quotes`)}>
      {t.back}
    </CalcButton>
  );

  if (job.isLoading) return <PageTitle title={dict.common.loading} />;
  if (!item)
    return (
      <UploadCard>
        <ErrorText>{t.notFound}</ErrorText>
        {back}
      </UploadCard>
    );

  const rows: [string, string][] = [
    [t.material, material?.name ?? "—"],
    [t.layer, `${item.layer_height_mm} mm`],
    ["Infill", `${item.infill_percent}%`],
    [t.supports, item.supports ? t.yes : t.no],
    [t.quantity, `${item.quantity} ${t.pieces}`],
  ];
  if (quote) {
    const base =
      quote.material_cost + quote.machine_cost + quote.electricity_cost;
    rows.push(
      [price.weight, `${quote.filament_g} g`],
      [
        price.time,
        `${Math.round(quote.print_time_sec / 60)} ${price.minutes}`,
      ],
      [price.materialCost, money(quote.material_cost)],
      [price.machineCost, money(quote.machine_cost)],
      [price.electricity, money(quote.electricity_cost)],
      [
        `${price.margin} (${quote.margin_percent}%)`,
        money((base * quote.margin_percent) / 100),
      ],
      [price.labor, money(quote.labor_cost)],
    );
    if (quote.vat_amount > 0) rows.push([price.vat, money(quote.vat_amount)]);
  }

  // ประเมินไม่ได้และยังไม่ได้แจ้งร้าน จึงให้กดติดต่อร้านได้
  const failed = !quote && item.gcode_status === "failed";

  return (
    <>
      <PageTitle
        title={model.data?.item.original_name ?? "—"}
        subtitle={t.subtitle}
      />
      <UploadCard>
        {rows.map(([label, value]) => (
          <PriceRow key={label}>
            <span>{label}</span>
            <span>{value}</span>
          </PriceRow>
        ))}

        {quote ? (
          <TotalRow>
            <span>{price.total}</span>
            <span>{money(quote.total_price)}</span>
          </TotalRow>
        ) : (
          <ErrorText>
            {item.shop_notified
              ? dict.status.notified
              : failed
                ? dict.status.failed
                : dict.status.pending}
            {item.gcode_error ? ` (${item.gcode_error})` : ""}
          </ErrorText>
        )}
        {failed && !item.shop_notified && (
          <CalcButton
            type="button"
            sx={{ mt: 2, mb: 2 }}
            onClick={() => router.push(`/${lang}/contact-shop?jobId=${id}`)}
          >
            {price.contactShop}
          </CalcButton>
        )}
        {back}
      </UploadCard>
    </>
  );
}
