import ContactShopView from "@/src/components/ContactShopView";
import Header from "@/src/components/header";
import { QuotesMain, QuotesRoot } from "@/src/style/quotes_style";

export default async function ContactShopPage({
  params,
  searchParams,
}: PageProps<"/[lang]/contact-shop">) {
  const { lang } = await params;
  const { jobId } = await searchParams;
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
        <ContactShopView jobId={typeof jobId === "string" ? jobId : ""} />
      </QuotesMain>
    </QuotesRoot>
  );
}
