// แถวในตาราง "ประวัติการประเมิน" (ข้อมูลที่ต่อจาก quotes + estimate-jobs + models + materials แล้ว)
// pending = ยังไม่ได้ราคา, failed = ประเมินไม่ได้ (ยังไม่แจ้งร้าน), notified = แจ้งร้านแล้ว
export type QuoteStatus =
  | "quoted"
  | "generating"
  | "pending"
  | "failed"
  | "notified";

export interface QuoteRow {
  id: string;
  modelName: string;
  quantity: number;
  infill: number;
  material: string;
  layerHeight: number;
  createdAt: string; // ISO
  status: QuoteStatus;
  totalPrice: number | null; // null = ยังไม่มีราคา (กำลังคำนวณ / ประเมินไม่ได้)
}
