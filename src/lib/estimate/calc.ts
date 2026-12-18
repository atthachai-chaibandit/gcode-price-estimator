export type Settings = {
  pricePerKg: number; // บาท/กก.
  watt: number; // กำลังไฟเครื่อง
  kwhRate: number; // บาท/หน่วย
  machinePerHour: number; // ค่าเสื่อมเครื่อง บาท/ชม.
  marginPct: number; // กำไร %
};

export const defaultSettings: Settings = {
  pricePerKg: 600,
  watt: 150,
  kwhRate: 4.5,
  machinePerHour: 10,
  marginPct: 30,
};

export function calcPrice(grams: number, hours: number, s: Settings) {
  const material = (grams / 1000) * s.pricePerKg;
  const electricity = (s.watt / 1000) * hours * s.kwhRate;
  const machine = hours * s.machinePerHour;
  const cost = material + electricity + machine;
  const profit = (cost * s.marginPct) / 100;
  return { material, electricity, machine, cost, profit, total: cost + profit };
}
