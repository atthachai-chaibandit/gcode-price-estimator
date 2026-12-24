export type PrintSettings = {
  printerId: number | ""; // "" = ยังไม่ได้เลือก
  materialId: number | "";
  layerHeight: number;
  infill: number;
  supports: boolean;
  quantity: number;
  wallCount: number;
  shellLayers: number;
};

export const DEFAULT_SETTINGS: PrintSettings = {
  printerId: "",
  materialId: "",
  layerHeight: 0.2,
  infill: 20,
  supports: false,
  quantity: 1,
  wallCount: 3,
  shellLayers: 3,
};
