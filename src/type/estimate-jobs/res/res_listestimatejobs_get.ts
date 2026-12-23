export interface ResListestimatejobsGet {
  items: Item[];
}

export interface Item {
  id: string;
  model_file_id: string;
  printer_id: number;
  material_id: number;
  layer_height_mm: number;
  infill_percent: number;
  supports: boolean;
  quantity: number;
  gcode_path: null;
  gcode_status: GcodeStatus;
  gcode_error: null;
  created_at: string;
  updated_at: string;
}

export enum GcodeStatus {
  Pending = "pending",
}
