import Header from "@/src/components/header";
import QuotesView from "@/src/components/QuotesView";
import { QuotesMain, QuotesRoot } from "@/src/style/quotes_style";

export default async function QuotesPage({
  params,
}: PageProps<"/[lang]/quotes">) {
  const { lang } = await params;
  const th = lang === "th";
  return (
    <QuotesRoot>
      <div style={{ position: "sticky", top: 0, zIndex: 20 }}>
        <Header
          lang={lang}
          links={[
            { href: "/estimate", label: th ? "ประเมินราคา" : "Estimate" },
            { href: "/quotes", label: th ? "ประวัติการประเมิน" : "History" },
          ]}
          logoutLabel={th ? "ออกจากระบบ" : "Log out"}
          loggingOutLabel={th ? "กำลังออก..." : "Logging out..."}
        />
      </div>
      <QuotesMain>
        <QuotesView lang={lang} />
      </QuotesMain>
    </QuotesRoot>
  );
}
