export interface ResSendquotetoshopPost {
  item: LineNotification;
}

export interface LineNotification {
  id: string;
  quote_id: string;
  shop_user_id: string | null;
  line_to: string;
  message: string | null;
  file_link: string | null;
  link_expires_at: string | null;
  status:
    | "pending"
    | "sent"
    | "failed"
    | "downloaded"
    | "reviewed"
    | "responded";
  shop_response: "accepted" | "rejected" | "need_change" | null;
  shop_note: string | null;
  sent_at: string | null;
  downloaded_at: string | null;
  responded_at: string | null;
  created_at: string;
}
