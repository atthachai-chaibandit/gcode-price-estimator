import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/src/lib/dictionaries";
import Header from "@/src/components/shared/header";
import EstimateView from "@/src/components/estimate/EstimateView";
import { EstRoot } from "@/src/style/estimate_style";

export default async function EstimatePage({
  params,
}: PageProps<"/[lang]/estimate">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  return (
    <EstRoot>
      <div style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 20 }}>
        <Header
          lang={lang}
          links={[
            { href: "/estimate", label: dict.common.estimate },
            { href: "/quotes", label: dict.common.quotes },
          ]}
          logoutLabel={dict.common.logout}
          loggingOutLabel={dict.common.loggingOut}
          profileLabel={dict.common.profile}
        />
      </div>
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          maxWidth: 1100,
          padding: "88px 24px 24px",
        }}
      >
        <EstimateView dict={dict} />
      </div>
    </EstRoot>
  );
}
