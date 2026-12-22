// ข้อมูลตัวอย่างสำหรับหน้า /quotes (static) — ลบไฟล์นี้เมื่อต่อ API จริง
import type { QuoteRow } from "@/src/type/quotes/quote_row";

export const MOCK_QUOTES: QuoteRow[] = [
  { id: "f451a82e", modelName: "cube-20mm.stl", quantity: 1, infill: 20, material: "PLA", layerHeight: 0.2, createdAt: "2026-12-22T06:40:00Z", status: "quoted", totalPrice: 44.78 },
  { id: "a02b7c11", modelName: "gear-set.stl", quantity: 1, infill: 20, material: "PLA", layerHeight: 0.2, createdAt: "2026-12-22T06:10:00Z", status: "generating", totalPrice: null },
  { id: "b7e91d03", modelName: "cylinder-d30-h30.stl", quantity: 2, infill: 15, material: "PLA", layerHeight: 0.2, createdAt: "2026-12-21T09:20:00Z", status: "quoted", totalPrice: 96.1 },
  { id: "9c31d0aa", modelName: "big-vase.3mf", quantity: 1, infill: 10, material: "PLA", layerHeight: 0.15, createdAt: "2026-12-20T07:05:00Z", status: "failed", totalPrice: null },
  { id: "c4d8e5f2", modelName: "phone-stand.stl", quantity: 1, infill: 20, material: "PETG", layerHeight: 0.28, createdAt: "2026-12-19T03:30:00Z", status: "quoted", totalPrice: 182.5 },
];
