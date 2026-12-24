export interface ResListmodelsGet {
  items: Item[];
}

export interface Item {
  id: string;
  user_id: string;
  original_name: string;
  file_ext: string;
  file_size_bytes: number;
  checksum_sha256: string;
  validation_status: string;
  validation_message: string | null;
  size_x_mm: number;
  size_y_mm: number;
  size_z_mm: number;
  volume_cm3: number;
  created_at: string;
  area_cm2: number;
}
