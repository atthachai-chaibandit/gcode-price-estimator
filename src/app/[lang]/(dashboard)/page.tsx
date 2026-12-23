import { notFound } from "next/navigation";
import { hasLocale } from "@/src/lib/dictionaries";
import LogoutButton from "@/src/components/LogoutButton";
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

const content = {
  th: {
    title: "G-code Price Estimator",
    subtitle: "ประเมินราคางานพิมพ์ 3 มิติจากไฟล์ G-code ได้ในไม่กี่วินาที",
    cta: "เริ่มประเมินราคา",
    logout: "ออกจากระบบ",
    loggingOut: "กำลังออก...",
    steps: [
      {
        t: "อัปโหลดไฟล์",
        d: "นำเข้าไฟล์ G-code จากโปรแกรม Slicer ที่คุณใช้งาน",
      },
      {
        t: "วิเคราะห์งาน",
        d: "คำนวณเวลาพิมพ์ ปริมาณเส้นพลาสติก และพลังงานที่ใช้",
      },
      {
        t: "ได้ราคาทันที",
        d: "สรุปต้นทุนและราคาเสนอขายอย่างโปร่งใส ตรวจสอบได้",
      },
    ],
  },
  en: {
    title: "G-code Price Estimator",
    subtitle: "Estimate your 3D printing cost from a G-code file in seconds.",
    cta: "Start estimating",
    logout: "Log out",
    loggingOut: "Logging out...",
    steps: [
      {
        t: "Upload file",
        d: "Import G-code exported from your favourite slicer.",
      },
      {
        t: "Analyse job",
        d: "Calculate print time, filament usage and energy cost.",
      },
      {
        t: "Get a price",
        d: "See a clear cost breakdown and a ready-to-quote price.",
      },
    ],
  },
} as const;

export default async function DashboardPage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = content[lang];
  return (
    <DashRoot>
      <LogoutButton lang={lang} label={c.logout} loadingLabel={c.loggingOut} />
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
