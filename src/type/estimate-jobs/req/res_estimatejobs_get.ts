export interface ResEstimatejobsGet {
  item: Item;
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
  gcode_path: string;
  gcode_status: string;
  gcode_error: null;
  created_at: string;
  updated_at: string;
}
