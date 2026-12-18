"use client";

import { EstCard, EstCardTitle, EstRow, EstTotal, EstHint } from "@/src/style/estimate_style";

type Props = {
  t: Record<string, string>;
  r: { material: number; electricity: number; machine: number; cost: number; profit: number; total: number } | null;
};

const baht = (n: number) =>
  n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function ResultCard({ t, r }: Props) {
  return (
    <EstCard>
      <EstCardTitle>{t.title}</EstCardTitle>
      {!r ? (
        <EstHint>{t.empty}</EstHint>
      ) : (
        <>
          <EstRow><span>{t.material}</span><span>{baht(r.material)}</span></EstRow>
          <EstRow><span>{t.electricity}</span><span>{baht(r.electricity)}</span></EstRow>
          <EstRow><span>{t.machine}</span><span>{baht(r.machine)}</span></EstRow>
          <EstRow strong><span>{t.cost}</span><span>{baht(r.cost)}</span></EstRow>
          <EstRow><span>{t.profit}</span><span>{baht(r.profit)}</span></EstRow>
          <div>
            <EstHint>{t.total}</EstHint>
            <EstTotal>฿ {baht(r.total)}</EstTotal>
          </div>
        </>
      )}
    </EstCard>
  );
}
