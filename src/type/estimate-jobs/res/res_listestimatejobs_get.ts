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
  gcode_path: string | null;
  gcode_status: string;
  gcode_error: string | null;
  created_at: string;
  updated_at: string;
  shop_notified?: boolean;
}
