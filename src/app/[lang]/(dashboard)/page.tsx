import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/src/lib/dictionaries";
import LogoutButton from "@/src/components/dashboard/LogoutButton";
import {
  DashRoot,
  DashContent,
  DashTitle,
  DashSubtitle,
  DashGrid,
  DashCard,
  DashCardNumber,
  DashCardTitle,
  DashCardText,
  DashButton,
} from "@/src/style/dashboard_style";

export default async function DashboardPage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const c = dict.dashboard;
  return (
    <DashRoot>
      <LogoutButton
        lang={lang}
        label={dict.common.logout}
        loadingLabel={dict.common.loggingOut}
      />
      <DashContent>
        <DashTitle variant="h1">{c.title}</DashTitle>
        <DashSubtitle>{c.subtitle}</DashSubtitle>
        <DashGrid>
          {c.steps.map((s, i) => (
            <DashCard key={s.t}>
              <DashCardNumber>{String(i + 1).padStart(2, "0")}</DashCardNumber>
              <DashCardTitle>{s.t}</DashCardTitle>
              <DashCardText>{s.d}</DashCardText>
            </DashCard>
          ))}
        </DashGrid>
        <DashButton href={`/${lang}/estimate`}>{c.cta}</DashButton>
      </DashContent>
    </DashRoot>
  );
}
