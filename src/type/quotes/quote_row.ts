// แถวในตาราง "ประวัติการประเมิน" (ข้อมูลที่ต่อจาก quotes + estimate-jobs + models + materials แล้ว)
export type QuoteStatus = "quoted" | "generating" | "failed";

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
