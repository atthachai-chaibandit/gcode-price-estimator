"use client";

import type { Dict } from "@/src/lib/dictionaries";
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

type Props = {
  jobId: string;
  t: Dict["contactShop"];
  common: Dict["common"];
};

export default function ContactShopView({ jobId, t, common }: Props) {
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
      {t.back}
    </CalcButton>
  );

  const form = {
    name: name ?? user?.name ?? "",
    phone: phone ?? user?.phone ?? "",
    lineId: lineId ?? user?.line_id ?? "",
  };

  async function send() {
    if (!form.name.trim() || !form.phone.trim()) {
      setStatus(t.needContact);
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
      if (res.channel === "console") {
        setStatus(t.noChannel);
        return;
      }
      // ส่งสำเร็จ ไปหน้าประวัติการประเมิน
      router.push(`/${lang}/quotes`);
    } catch (err) {
      const e = err as { status?: number | string; data?: { error?: string } };
      setStatus(
        e.status === 429
          ? t.wait
          : (e.data?.error ??
            (e.status === "FETCH_ERROR" ? common.connectError : t.sendFailed)),
      );
    }
  }

  async function copy() {
    setStatus("");
    try {
      const { url } = await createLink(modelId).unwrap();
      await navigator.clipboard.writeText(
        [
          `${t.name}: ${form.name}`,
          `${t.phone}: ${form.phone}`,
          `${t.lineId}: ${form.lineId}`,
          `${t.model}: ${model.data?.item.original_name ?? ""}`,
          url,
        ].join("\n"),
      );
      setStatus(t.copied);
    } catch {
      setStatus(t.copyFailed);
    }
  }

  if (!jobId || job.isError)
    return (
      <UploadCard>
        <ErrorText>{t.notFound}</ErrorText>
        {backButton}
      </UploadCard>
    );

  return (
    <UploadCard sx={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <UploadTitle>{t.title}</UploadTitle>
      <HintText>
        {t.cannotEstimate.replace(
          "{name}",
          model.data?.item.original_name ?? "",
        )}
        {job.data?.item.gcode_error ? ` (${job.data.item.gcode_error})` : ""}
      </HintText>

      <FormGrid>
        <FullRow>
          <SettingField
            fullWidth
            label={t.name}
            value={form.name}
            onChange={(e) => setName(e.target.value)}
          />
        </FullRow>
        <SettingField
          label={t.phone}
          value={form.phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        <SettingField
          label={t.lineId}
          value={form.lineId}
          onChange={(e) => setLineId(e.target.value)}
        />
      </FormGrid>

      <CalcButton
        type="button"
        onClick={send}
        disabled={!job.data || sendState.isLoading}
      >
        {sendState.isLoading ? t.sending : t.send}
      </CalcButton>

      <CalcButton
        type="button"
        onClick={copy}
        disabled={!modelId || linkState.isLoading}
      >
        {t.copy}
      </CalcButton>
      {status && <HintText>{status}</HintText>}

      {shop && (
        <HintText>
          {t.shop}: {shop.name} · {t.tel} {shop.phone} · LINE {shop.line_id}
        </HintText>
      )}

      {backButton}
    </UploadCard>
  );
}
