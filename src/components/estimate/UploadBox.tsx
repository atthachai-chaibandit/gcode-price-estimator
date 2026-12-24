"use client";
import ModelViewer from "./ModelViewer";
import type { Dict } from "@/src/lib/dictionaries";
import { useRef, useState } from "react";
import { useUploadModelMutation } from "@/src/lib/redux/service/models";
import type { Item as Model3D } from "@/src/type/model3D/res/res_uploadmodel3D_post";
import {
  UploadCard,
  UploadTitle,
  DropZone,
  DropHint,
  DropSub,
  HiddenInput,
  ErrorText,
  ResultBox,
  FileName,
  StatGrid,
  Stat,
  StatLabel,
  StatValue,
  StatusBadge,
} from "@/src/style/uploadbox_style";

const ALLOWED = ["stl", "obj", "3mf"];
const MAX_MB = 100;

type Props = {
  onUploaded?: (model: Model3D) => void;
  t: Dict["upload"];
  common: Dict["common"];
};

function readError(err: unknown, fallback: string, offline: string): string {
  const e = err as { status?: number | string; data?: { error?: string } };
  if (e?.data?.error) return e.data.error;
  if (e?.status === "FETCH_ERROR") return offline;
  return fallback;
}

export default function UploadBox({ onUploaded, t, common }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");
  const [model, setModel] = useState<Model3D | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [uploadModel, { isLoading }] = useUploadModelMutation();

  async function handleFile(file: File) {
    setError("");
    const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
    if (!ALLOWED.includes(ext)) {
      setError(t.wrongType.replace("{types}", `.${ALLOWED.join(" .")}`));
      return;
    }
    if (file.size > MAX_MB * 1024 * 1024) {
      setError(t.tooLarge.replace("{max}", String(MAX_MB)));
      return;
    }
    try {
      const res = await uploadModel(file).unwrap();
      setModel(res.item);
      setFile(file);
      onUploaded?.(res.item);
    } catch (err) {
      setModel(null);
      setError(readError(err, t.failed, common.connectError));
    }
  }

  function onPick(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
    e.target.value = ""; // ให้เลือกไฟล์เดิมซ้ำได้
  }

  function onDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && !isLoading) handleFile(file);
  }

  const open = () => !isLoading && inputRef.current?.click();
  const valid = model?.validation_status === "valid";

  return (
    <UploadCard>
      <UploadTitle>{t.title}</UploadTitle>

      <DropZone
        dragging={dragging}
        busy={isLoading}
        role="button"
        tabIndex={0}
        onClick={open}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && open()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
      >
        <DropHint>{isLoading ? t.uploading : t.drop}</DropHint>
        <DropSub>{t.supported.replace("{max}", String(MAX_MB))}</DropSub>
      </DropZone>

      <HiddenInput
        ref={inputRef}
        type="file"
        accept=".stl,.obj,.3mf"
        onChange={onPick}
      />

      {error && <ErrorText>{error}</ErrorText>}

      {model && (
        <ResultBox>
          <FileName>{model.original_name}</FileName>
          {file && <ModelViewer file={file} errorText={t.previewFailed} />}
          <StatusBadge ok={valid}>{valid ? t.valid : t.invalid}</StatusBadge>
          {!valid && model.validation_message && (
            <ErrorText>{model.validation_message}</ErrorText>
          )}
          {model.size_x_mm != null && (
            <StatGrid>
              <Stat>
                <StatLabel>{t.size}</StatLabel>
                <StatValue>
                  {model.size_x_mm} × {model.size_y_mm} × {model.size_z_mm}
                </StatValue>
              </Stat>
              <Stat>
                <StatLabel>{t.volume}</StatLabel>
                <StatValue>{model.volume_cm3} cm³</StatValue>
              </Stat>
              <Stat>
                <StatLabel>{t.fileSize}</StatLabel>
                <StatValue>
                  {(model.file_size_bytes / 1024 / 1024).toFixed(2)} MB
                </StatValue>
              </Stat>
            </StatGrid>
          )}
        </ResultBox>
      )}
    </UploadCard>
  );
}
