import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/src/lib/dictionaries";
import LoginFormView from "./LoginForm";

export default async function LoginPage({
  params,
}: PageProps<"/[lang]/login">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  return <LoginFormView dict={dict.login} lang={lang} />;
}
