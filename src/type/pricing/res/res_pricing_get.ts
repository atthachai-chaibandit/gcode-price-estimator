export interface ResPricingGet {
  settings: Settings;
}

export interface Settings {
  electricity_per_kwh: number;
  failure_rate_pct: number;
  labor_fee_per_job: number;
  margin_pct: number;
  vat_pct: number;
  currency: string;
}
