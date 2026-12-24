"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import AccountCircleOutlined from "@mui/icons-material/AccountCircleOutlined";
import { useGetuserQuery } from "@/src/lib/redux/service/user";
import { useLogoutMutation } from "@/src/lib/redux/service/auth";
import { rootApi } from "@/src/lib/redux/service/a_rootapi";
import { useAppDispatch } from "@/src/lib/redux/hooks";
import { clearRefreshToken, getRefreshToken } from "@/src/lib/auth_storage";
import { setAccessToken } from "@/src/lib/redux/features/auth/authSlice";
import {
  Actions,
  Brand,
  HeaderBar,
  LangLink,
  Nav,
  NavLink,
  HeaderLogoutBtn,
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
  profileLabel: string;
  brand?: string;
};

const LANGS = ["th", "en"] as const;

export default function Header({
  lang,
  links = [],
  logoutLabel,
  loggingOutLabel,
  profileLabel,
  brand = "GCode Price",
}: Props) {
  const router = useRouter();
  const pathname = usePathname(); // เช่น /th/estimate
  const dispatch = useAppDispatch();
  const [logout, { isLoading }] = useLogoutMutation();
  const user = useGetuserQuery().data?.user;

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
        <Button
          component={Link}
          href={`/${lang}/profile`}
          aria-label={profileLabel}
          startIcon={<AccountCircleOutlined />}
          sx={{
            color: "#fff",
            textTransform: "none",
            minWidth: 0,
            "& .MuiButton-startIcon": { mr: { xs: 0, sm: 1 } },
          }}
        >
          {/* จอเล็กเหลือแค่ไอคอน ชื่อยาวตัดด้วย ... */}
          <Box
            component="span"
            sx={{
              display: { xs: "none", sm: "block" },
              maxWidth: 140,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {user?.name ?? profileLabel}
          </Box>
        </Button>
        <HeaderLogoutBtn onClick={onLogout} disabled={isLoading}>
          {isLoading ? loggingOutLabel : logoutLabel}
        </HeaderLogoutBtn>
      </Actions>
    </HeaderBar>
  );
}
