"use client";

import type { Dict } from "@/src/lib/dictionaries";
import { useRouter } from "next/navigation";
import type { QuoteRow } from "@/src/type/quotes/quote_row";
import StatusBadge from "@/src/components/quotes/StatusBadge";
import {
  Dash,
  EmptyText,
  FileName,
  Meta,
  Table,
  TableCard,
  Td,
  Th,
  Tr,
} from "@/src/style/quotes_style";

type Props = {
  rows: QuoteRow[];
  lang: string;
  statusLabels: Dict["status"];
  labels: {
    model: string;
    material: string;
    date: string;
    status: string;
    price: string;
    empty: string;
    pieces: string; // เช่น "ชิ้น"
  };
};

function formatDate(iso: string, lang: string) {
  return new Intl.DateTimeFormat(
    lang === "th" ? "th-TH-u-ca-gregory" : "en-GB",
    { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Bangkok" },
  ).format(new Date(iso));
}

export default function QuoteTable({
  rows,
  lang,
  labels,
  statusLabels,
}: Props) {
  const router = useRouter();
  const open = (id: string) => router.push(`/${lang}/quotes/${id}`);

  return (
    <TableCard>
      <Table>
        <thead>
          <tr>
            <Th>{labels.model}</Th>
            <Th hideSm>{labels.material}</Th>
            <Th hideSm>{labels.date}</Th>
            <Th>{labels.status}</Th>
            <Th num>{labels.price}</Th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <Tr
              key={r.id}
              tabIndex={0}
              onClick={() => open(r.id)}
              onKeyDown={(e) => e.key === "Enter" && open(r.id)}
            >
              <Td>
                <FileName>{r.modelName}</FileName>
                <Meta>
                  {r.quantity} {labels.pieces} · infill {r.infill}%
                </Meta>
              </Td>
              <Td hideSm>
                {r.material} · {r.layerHeight} mm
              </Td>
              <Td hideSm>{formatDate(r.createdAt, lang)}</Td>
              <Td>
                <StatusBadge status={r.status} labels={statusLabels} />
              </Td>
              <Td num>
                {r.totalPrice == null ? (
                  <Dash>—</Dash>
                ) : (
                  `฿ ${r.totalPrice.toFixed(2)}`
                )}
              </Td>
            </Tr>
          ))}
        </tbody>
      </Table>
      {rows.length === 0 && <EmptyText>{labels.empty}</EmptyText>}
    </TableCard>
  );
}
