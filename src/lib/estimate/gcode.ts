export type GcodeInfo = { grams: number; hours: number };

const FILAMENT_DIAMETER_MM = 1.75;
const DENSITY_G_CM3 = 1.24; // PLA

function metersToGrams(m: number) {
  const r = FILAMENT_DIAMETER_MM / 2;
  const mm3 = Math.PI * r * r * m * 1000;
  return (mm3 / 1000) * DENSITY_G_CM3;
}

// รองรับคอมเมนต์หัวไฟล์ของ Cura และ PrusaSlicer/OrcaSlicer
export function parseGcode(text: string): Partial<GcodeInfo> {
  const head = text.slice(0, 20000) + "\n" + text.slice(-20000);
  const out: Partial<GcodeInfo> = {};

  const curaTime = head.match(/^;TIME:(\d+)/m);
  const slicerTime = head.match(
    /^;\s*estimated printing time[^=]*=\s*(?:(\d+)d\s*)?(?:(\d+)h\s*)?(?:(\d+)m\s*)?(?:(\d+)s)?/im,
  );
  if (curaTime) out.hours = Number(curaTime[1]) / 3600;
  else if (slicerTime) {
    const [, d = 0, h = 0, m = 0, s = 0] = slicerTime;
    out.hours = Number(d) * 24 + Number(h) + Number(m) / 60 + Number(s) / 3600;
  }

  const grams = head.match(/^;\s*(?:total )?filament used \[g\]\s*=\s*([\d.]+)/im);
  const meters = head.match(/^;Filament used:\s*([\d.]+)m/im);
  if (grams) out.grams = Number(grams[1]);
  else if (meters) out.grams = metersToGrams(Number(meters[1]));

  return out;
}
