export type PrintSettings = {
  printerId: number | ""; // "" = ยังไม่ได้เลือก
  materialId: number | "";
  layerHeight: number;
  infill: number;
  supports: boolean;
  quantity: number;
};

export const DEFAULT_SETTINGS: PrintSettings = {
  printerId: "",
  materialId: "",
  layerHeight: 0.2,
  infill: 20,
  supports: false,
  quantity: 1,
};
