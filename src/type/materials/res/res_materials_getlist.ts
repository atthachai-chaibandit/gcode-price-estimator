export interface ResMaterialsGetList {
  items: Item[];
}

export interface Item {
  build_x_mm: any;
  id: number;
  name: string;
  color: string;
  density_g_cm3: number;
  diameter_mm: number;
  price_per_kg: number;
  is_active: boolean;
}
