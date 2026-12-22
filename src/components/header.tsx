"use client";

import { usePathname, useRouter } from "next/navigation";
import { useLogoutMutation } from "@/src/lib/redux/service/auth";
import { rootApi } from "@/src/lib/redux/service/a_rootapi";
import { useAppDispatch } from "@/src/lib/redux/hooks";
import { clearRefreshToken, getRefreshToken } from "@/src/lib/auth_storage";
import { setAccessToken } from "@/src/lib/redux/features/auth/authSlice";
import {
  Actions,
  Brand,
  HeaderBar,
  HeaderLogoutBtn,
  LangLink,
  Nav,
  NavLink,
} from "@/src/style/header_style";

export type HeaderLink = {
  /** path หลัง /{lang} เช่น "/estimate" */
  href: string;
  label: string;
};

type Props = {
  lang: string;
  links?: HeaderLink[];
  logoutLabel: string;
  loggingOutLabel: string;
  brand?: string;
};

const LANGS = ["th", "en"] as const;

export default function Header({
  lang,
  links = [],
  logoutLabel,
  loggingOutLabel,
  brand = "GCode Price",
}: Props) {
  const router = useRouter();
  const pathname = usePathname(); // เช่น /th/estimate
  const dispatch = useAppDispatch();
  const [logout, { isLoading }] = useLogoutMutation();

  // path หลัง /{lang} ใช้สลับภาษาแล้วอยู่หน้าเดิม
  const rest = pathname.replace(/^\/[^/]+/, "") || "";

  async function onLogout() {
    const refresh_token = getRefreshToken();
    try {
      if (refresh_token) await logout({ refresh_token }).unwrap();
    } catch {
      // เซิร์ฟเวอร์ตอบ error ก็ยังออกจากระบบฝั่งเราต่อ
    } finally {
      clearRefreshToken();
      dispatch(setAccessToken(null));
      dispatch(rootApi.util.resetApiState());
      router.replace(`/${lang}/login`);
    }
  }

  return (
    <HeaderBar>
      <Brand href={`/${lang}${links[0]?.href ?? ""}`}>{brand}</Brand>

      <Nav aria-label="main">
        {links.map((l) => {
          const full = `/${lang}${l.href}`;
          const active = pathname === full || pathname.startsWith(`${full}/`);
          return (
            <NavLink
              key={l.href}
              href={full}
              active={active}
              aria-current={active ? "page" : undefined}
            >
              {l.label}
            </NavLink>
          );
        })}
      </Nav>

      <Actions>
        {LANGS.map((code) => (
          <LangLink
            key={code}
            href={`/${code}${rest}`}
            active={code === lang}
            aria-current={code === lang ? "true" : undefined}
            hrefLang={code}
          >
            {code.toUpperCase()}
          </LangLink>
        ))}
        <HeaderLogoutBtn type="button" onClick={onLogout} disabled={isLoading}>
          {isLoading ? loggingOutLabel : logoutLabel}
        </HeaderLogoutBtn>
      </Actions>
    </HeaderBar>
  );
}
