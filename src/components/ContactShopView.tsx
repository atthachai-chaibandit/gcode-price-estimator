"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useSendcontactMutation } from "@/src/lib/redux/service/contact";
import { useGetestimatejobQuery } from "@/src/lib/redux/service/estimate-jobs";
import {
  useCreatesharelinkMutation,
  useGetmodelQuery,
} from "@/src/lib/redux/service/models";
import { useGetshopcontactQuery } from "@/src/lib/redux/service/shop";
import { useGetuserQuery } from "@/src/lib/redux/service/user";
import {
  ErrorText,
  UploadCard,
  UploadTitle,
} from "@/src/style/uploadbox_style";
import {
  FormGrid,
  FullRow,
  SettingField,
} from "@/src/style/settingsform_style";
import { CalcButton, HintText } from "@/src/style/resultpanel_style";

export default function ContactShopView({ jobId }: { jobId: string }) {
  const job = useGetestimatejobQuery(jobId, { skip: !jobId });
  const modelId = job.data?.item.model_file_id ?? "";
  const model = useGetmodelQuery(modelId, { skip: !modelId });
  const user = useGetuserQuery().data?.user;
  const shop = useGetshopcontactQuery().data?.item;
  const [createLink, linkState] = useCreatesharelinkMutation();

  // null = ผู้ใช้ยังไม่ได้พิมพ์ ให้แสดงค่าจากบัญชี
  const [name, setName] = useState<string | null>(null);
  const [phone, setPhone] = useState<string | null>(null);
  const [lineId, setLineId] = useState<string | null>(null);
  const [status, setStatus] = useState("");
  const [sendContact, sendState] = useSendcontactMutation();
  const { lang } = useParams<{ lang: string }>();
  const router = useRouter();

  const backButton = (
    <CalcButton type="button" onClick={() => router.push(`/${lang}/estimate`)}>
      กลับไปหน้าประเมินราคา
    </CalcButton>
  );

  const form = {
    name: name ?? user?.name ?? "",
    phone: phone ?? user?.phone ?? "",
    lineId: lineId ?? user?.line_id ?? "",
  };

  async function send() {
    if (!form.name.trim() || !form.phone.trim()) {
      setStatus("กรุณากรอกชื่อและเบอร์โทร");
      return;
    }
    setStatus("");
    try {
      const res = await sendContact({
        print_job_id: jobId,
        name: form.name.trim(),
        phone: form.phone.trim(),
        line_id: form.lineId.trim() || undefined,
      }).unwrap();
      setStatus(
        res.channel === "console"
          ? "ยังไม่ได้ตั้งค่าช่องทางแจ้งเตือน"
          : "ส่งข้อมูลให้ร้านแล้ว ร้านจะติดต่อกลับ",
      );
    } catch (err) {
      const e = err as { status?: number | string; data?: { error?: string } };
      setStatus(
        e.status === 429
          ? "ส่งไปแล้ว กรุณารอ 1 นาที"
          : (e.data?.error ?? "ส่งไม่สำเร็จ"),
      );
    }
  }

  async function copy() {
    setStatus("");
    try {
      const { url } = await createLink(modelId).unwrap();
      await navigator.clipboard.writeText(
        [
          `ชื่อ: ${form.name}`,
          `เบอร์โทร: ${form.phone}`,
          `LINE ID: ${form.lineId}`,
          `โมเดล: ${model.data?.item.original_name ?? ""}`,
          url,
        ].join("\n"),
      );
      setStatus("คัดลอกแล้ว ส่งข้อความนี้ให้ร้านได้เลย");
    } catch {
      setStatus("คัดลอกไม่สำเร็จ");
    }
  }

  if (!jobId || job.isError)
    return (
      <UploadCard>
        <ErrorText>ไม่พบงานประเมินนี้</ErrorText>
        {backButton}
      </UploadCard>
    );

  return (
    <UploadCard>
      <UploadTitle>ติดต่อทางร้าน</UploadTitle>
      <HintText>
        ระบบประเมินราคาโมเดล {model.data?.item.original_name} ไม่ได้
        {job.data?.item.gcode_error ? ` (${job.data.item.gcode_error})` : ""}
      </HintText>

      <FormGrid>
        <FullRow>
          <SettingField
            fullWidth
            label="ชื่อ"
            value={form.name}
            onChange={(e) => setName(e.target.value)}
          />
        </FullRow>
        <SettingField
          label="เบอร์โทร"
          value={form.phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        <SettingField
          label="LINE ID"
          value={form.lineId}
          onChange={(e) => setLineId(e.target.value)}
        />
      </FormGrid>

      <CalcButton
        type="button"
        onClick={send}
        disabled={!job.data || sendState.isLoading}
      >
        {sendState.isLoading ? "กำลังส่ง…" : "ส่งให้ร้าน"}
      </CalcButton>

      <CalcButton
        type="button"
        onClick={copy}
        disabled={!modelId || linkState.isLoading}
      >
        คัดลอกข้อมูลและลิงก์โมเดล
      </CalcButton>
      {status && <HintText>{status}</HintText>}

      {shop && (
        <HintText>
          ร้าน: {shop.name} · โทร {shop.phone} · LINE {shop.line_id}
        </HintText>
      )}

      {backButton}
    </UploadCard>
  );
}
