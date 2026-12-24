import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/src/lib/dictionaries";
import ContactShopView from "@/src/components/contact-shop/ContactShopView";
import Header from "@/src/components/shared/header";
import { QuotesMain, QuotesRoot } from "@/src/style/quotes_style";

export default async function ContactShopPage({
  params,
  searchParams,
}: PageProps<"/[lang]/contact-shop">) {
  const { lang } = await params;
  const { jobId } = await searchParams;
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
        <ContactShopView
          jobId={typeof jobId === "string" ? jobId : ""}
          t={dict.contactShop}
          common={dict.common}
        />
      </QuotesMain>
    </QuotesRoot>
  );
}
