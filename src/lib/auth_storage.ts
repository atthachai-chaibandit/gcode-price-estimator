// เก็บ refresh_token ไว้ใน localStorage เพื่อใช้ตอน logout (อยู่รอดหลังรีเฟรชหน้า)
const KEY = "refresh_token";

export const saveRefreshToken = (token: string) =>
  localStorage.setItem(KEY, token);
export const getRefreshToken = () => localStorage.getItem(KEY);
export const clearRefreshToken = () => localStorage.removeItem(KEY);
