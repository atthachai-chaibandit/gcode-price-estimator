import { notFound } from "next/navigation";
import { hasLocale } from "@/src/lib/dictionaries";
import EstimateView from "./EstimateView";
import { estimateText } from "./text";

export default async function EstimatePage({
  params,
}: PageProps<"/[lang]/estimate">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <EstimateView t={estimateText[lang]} lang={lang} />;
}
