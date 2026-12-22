export interface ResListPrintersGet {
  items: Item[];
}

export interface Item {
  id: number;
  name: string;
  model: string;
  build_x_mm: number;
  build_y_mm: number;
  build_z_mm: number;
  nozzle_mm: number;
  power_watt: number;
  machine_rate_per_hr: number;
  is_active: boolean;
  created_at: string;
}
