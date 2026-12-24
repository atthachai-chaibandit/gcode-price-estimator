export interface ReqEstimatejobsPost {
  model_file_id: string; // UUID → string
  printer_id: number; // ← แก้
  material_id: number; // ← แก้
  layer_height_mm: number;
  infill_percent: number;
  supports: boolean;
  quantity: number;
  wall_count?: number;
  shell_layers?: number;
}
