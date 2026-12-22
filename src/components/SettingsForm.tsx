"use client";

import MenuItem from "@mui/material/MenuItem";

import { useGetlistmaterialsQuery } from "@/src/lib/redux/service/materials";

import {
  UploadCard,
  UploadTitle,
  ErrorText,
} from "@/src/style/uploadbox_style";
import {
  FormGrid,
  FullRow,
  SettingField,
  CheckRow,
} from "@/src/style/settingsform_style";
import { PrintSettings } from "../type/estimeate/print_settings";
import { useGetlistprintersQuery } from "../lib/redux/service/printers";

const LAYERS = [0.1, 0.15, 0.2, 0.28];

type Props = {
  value: PrintSettings;
  onChange: (next: PrintSettings) => void;
};

const clamp = (n: number, min: number, max: number) =>
  Math.min(max, Math.max(min, Number.isFinite(n) ? n : min));

export default function SettingsForm({ value, onChange }: Props) {
  const printersQ = useGetlistprintersQuery();
  const materialsQ = useGetlistmaterialsQuery();

  const printers = printersQ.data?.items ?? [];
  const materials = materialsQ.data?.items ?? [];
  const printer = printers.find((p) => p.id === value.printerId);

  const set = (patch: Partial<PrintSettings>) =>
    onChange({ ...value, ...patch });

  if (printersQ.isLoading || materialsQ.isLoading)
    return <UploadCard>กำลังโหลดตัวเลือก…</UploadCard>;

  if (printersQ.isError || materialsQ.isError)
    return (
      <UploadCard>
        <ErrorText>โหลดรายการเครื่องพิมพ์/วัสดุไม่สำเร็จ</ErrorText>
      </UploadCard>
    );

  return (
    <UploadCard>
      <UploadTitle>2. ตั้งค่าการพิมพ์</UploadTitle>

      <FormGrid>
        <SettingField
          select
          label="เครื่องพิมพ์"
          value={value.printerId}
          onChange={(e) => set({ printerId: Number(e.target.value) })}
          helperText={
            printer
              ? `พื้นที่พิมพ์ ${printer.build_x_mm}×${printer.build_y_mm}×${printer.build_z_mm} mm`
              : printers.length === 0
                ? "ยังไม่มีเครื่องพิมพ์ในระบบ"
                : " "
          }
        >
          {printers.map((p) => (
            <MenuItem key={p.id} value={p.id}>
              {p.name}
            </MenuItem>
          ))}
        </SettingField>

        <SettingField
          select
          label="วัสดุ"
          value={value.materialId}
          onChange={(e) => set({ materialId: Number(e.target.value) })}
          helperText={
            materials.find((m) => m.id === value.materialId)
              ? `${materials.find((m) => m.id === value.materialId)!.price_per_kg} บาท/กก.`
              : " "
          }
        >
          {materials.map((m) => (
            <MenuItem key={m.id} value={m.id}>
              {m.name}
              {m.color ? ` (${m.color})` : ""}
            </MenuItem>
          ))}
        </SettingField>

        <SettingField
          select
          label="ความหนาชั้น (mm)"
          value={value.layerHeight}
          onChange={(e) => set({ layerHeight: Number(e.target.value) })}
        >
          {LAYERS.map((h) => (
            <MenuItem key={h} value={h}>
              {h}
            </MenuItem>
          ))}
        </SettingField>

        <SettingField
          type="number"
          label="Infill (%)"
          value={value.infill}
          onChange={(e) =>
            set({ infill: clamp(Math.round(Number(e.target.value)), 0, 100) })
          }
          slotProps={{ htmlInput: { min: 0, max: 100 } }}
        />

        <SettingField
          type="number"
          label="จำนวน (ชิ้น)"
          value={value.quantity}
          onChange={(e) =>
            set({
              quantity: clamp(Math.round(Number(e.target.value)), 1, 1000),
            })
          }
          slotProps={{ htmlInput: { min: 1, max: 1000 } }}
        />

        <FullRow>
          <CheckRow>
            <input
              type="checkbox"
              checked={value.supports}
              onChange={(e) => set({ supports: e.target.checked })}
            />
            ใช้ support (ตัวค้ำยัน)
          </CheckRow>
        </FullRow>
      </FormGrid>
    </UploadCard>
  );
}
