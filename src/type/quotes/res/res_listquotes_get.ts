export interface ResListquotesGet {
  items: Item[];
}

export interface Item {
  id: string;
  print_job_id: string;
  print_time_sec: number;
  filament_mm: number;
  filament_g: number;
  material_cost: number;
  machine_cost: number;
  electricity_cost: number;
  labor_cost: number;
  margin_percent: number;
  total_price: number;
  currency: string;
  status: string;
  created_at: string;
  vat_amount: number;
  source: string;
}
