export interface ResListmodelsGet {
  items: Item[];
}

export interface Item {
  id: string;
  user_id: UserID;
  original_name: OriginalName;
  file_ext: FileEXT;
  file_size_bytes: number;
  checksum_sha256: ChecksumSha256;
  validation_status: ValidationStatus;
  validation_message: null;
  size_x_mm: number;
  size_y_mm: number;
  size_z_mm: number;
  volume_cm3: number;
  created_at: string;
  area_cm2: number;
}

export enum ChecksumSha256 {
  A70Ae4Df2526A6Deb24C126Ca3Ddeafa5882E9D8F34Fabf7867B44Cd9D4E8932 = "a70ae4df2526a6deb24c126ca3ddeafa5882e9d8f34fabf7867b44cd9d4e8932",
  The6E06F3C11A377Ff0Ad05927E363853A4F4Dd7Dcc3B37B689B4Da3065661Ad794 = "6e06f3c11a377ff0ad05927e363853a4f4dd7dcc3b37b689b4da3065661ad794",
}

export enum FileEXT {
  Stl = "stl",
}

export enum OriginalName {
  Cube20MmStl = "cube-20mm.stl",
  CubeStl = "cube.stl",
  CylinderD30H30Stl = "cylinder-d30-h30.stl",
}

export enum UserID {
  Baf38C357E42F4000D7Be38D8D638F12 = "baf38c357e42f4000d7be38d8d638f12",
  Ce58B05A99934D4B6C536F7814E4B35D = "ce58b05a99934d4b6c536f7814e4b35d",
}

export enum ValidationStatus {
  Valid = "valid",
}
