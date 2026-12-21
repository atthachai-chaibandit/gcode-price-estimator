import LogoutButton from "@/src/components/LogoutButton";
import { EstRoot, EstText } from "@/src/style/estimate_style";

export default async function EstimatePage({
  params,
}: PageProps<"/[lang]/estimate">) {
  const { lang } = await params;
  const th = lang === "th";
  return (
    <EstRoot>
      <LogoutButton
        lang={lang}
        label={th ? "ออกจากระบบ" : "Log out"}
        loadingLabel={th ? "กำลังออก..." : "Logging out..."}
      />
      <EstText>Hello World</EstText>
    </EstRoot>
  );
}
