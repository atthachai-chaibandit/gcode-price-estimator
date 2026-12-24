// backend ออก token ชุดใหม่ เพราะชุดเดิมถูกยกเลิกทุกเครื่อง
export interface ResChangepasswordPost {
  token_type: string;
  access_token: string;
  access_expires_at: string;
  refresh_token: string;
  refresh_expires_at: string;
}
