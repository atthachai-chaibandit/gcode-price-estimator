import Header from "@/src/components/header";
import EstimateView from "@/src/components/EstimateView";
import { EstRoot } from "@/src/style/estimate_style";

export default async function EstimatePage({
  params,
}: PageProps<"/[lang]/estimate">) {
  const { lang } = await params;
  const th = lang === "th";
  return (
    <EstRoot>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, zIndex: 20 }}>
        <Header
          lang={lang}
          links={[
            { href: "/estimate", label: th ? "ประเมินราคา" : "Estimate" },
            { href: "/quotes", label: th ? "ใบเสนอราคา" : "Quotes" },
          ]}
          logoutLabel={th ? "ออกจากระบบ" : "Log out"}
          loggingOutLabel={th ? "กำลังออก..." : "Logging out..."}
        />
      </div>
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          maxWidth: 720,
          padding: "88px 24px 24px",
        }}
      >
        <EstimateView />
      </div>
    </EstRoot>
  );
}
