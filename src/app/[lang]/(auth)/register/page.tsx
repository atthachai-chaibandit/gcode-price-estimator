import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/src/lib/dictionaries";
import RegisterFormView from "./registerform";

export default async function RegisterPage({
  params,
}: PageProps<"/[lang]/register">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  return <RegisterFormView dict={dict.register} lang={lang} />;
}
