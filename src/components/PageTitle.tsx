"use client";

import { SubText, TitleText } from "@/src/style/quotes_style";

export default function PageTitle({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div>
      <TitleText>{title}</TitleText>
      {subtitle && <SubText>{subtitle}</SubText>}
    </div>
  );
}
