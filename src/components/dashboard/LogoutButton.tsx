"use client";

import { useRouter } from "next/navigation";
import { useLogoutMutation } from "@/src/lib/redux/service/auth";
import { rootApi } from "@/src/lib/redux/service/a_rootapi";
import { useAppDispatch } from "@/src/lib/redux/hooks";
import { clearRefreshToken, getRefreshToken } from "@/src/lib/auth_storage";
import { LogoutBtn } from "@/src/style/logout_style";
import { setAccessToken } from "../../lib/redux/features/auth/authSlice";

type Props = { lang: string; label: string; loadingLabel: string };

export default function LogoutButton({ lang, label, loadingLabel }: Props) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [logout, { isLoading }] = useLogoutMutation();

  async function onLogout() {
    const refresh_token = getRefreshToken();
    try {
      if (refresh_token) await logout({ refresh_token }).unwrap();
    } catch {
      // เซิร์ฟเวอร์ตอบ error (เช่น token หมดอายุ) ก็ยังออกจากระบบฝั่งเราต่อ
    } finally {
      clearRefreshToken();
      dispatch(setAccessToken(null));
      dispatch(rootApi.util.resetApiState());
      router.replace(`/${lang}/login`);
    }
  }

  return (
    <LogoutBtn type="button" onClick={onLogout} disabled={isLoading}>
      {isLoading ? loadingLabel : label}
    </LogoutBtn>
  );
}
