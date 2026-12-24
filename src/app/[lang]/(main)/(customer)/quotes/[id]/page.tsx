import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/src/lib/dictionaries";
import Header from "@/src/components/shared/header";
import QuoteDetailView from "@/src/components/quote-detail/QuoteDetailView";
import { QuotesMain, QuotesRoot } from "@/src/style/quotes_style";

export default async function QuoteDetailPage({
  params,
}: PageProps<"/[lang]/quotes/[id]">) {
  const { lang, id } = await params; // id มาจากชื่อโฟลเดอร์ [id]
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  return (
    <QuotesRoot>
      <div style={{ position: "sticky", top: 0, zIndex: 20 }}>
        <Header
          lang={lang}
          links={[
            { href: "/estimate", label: dict.common.estimate },
            { href: "/quotes", label: dict.common.history },
          ]}
          logoutLabel={dict.common.logout}
          loggingOutLabel={dict.common.loggingOut}
          profileLabel={dict.common.profile}
        />
      </div>
      <QuotesMain>
        <QuoteDetailView lang={lang} id={id} dict={dict} />
      </QuotesMain>
    </QuotesRoot>
  );
}
