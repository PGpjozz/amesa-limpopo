"use client";

import { useState } from "react";
import { Input, Label } from "@/components/ui/input";

export function FileUploadField({
  name,
  label,
  accept,
  folder,
  defaultValue = "",
}: {
  name: string;
  label: string;
  accept?: string;
  folder?: string;
  defaultValue?: string;
}) {
  const [url, setUrl] = useState(defaultValue);
  const [fileName, setFileName] = useState("");
  const [fileType, setFileType] = useState("");
  const [status, setStatus] = useState("");

  async function onChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setStatus("Uploading...");
    const formData = new FormData();
    formData.append("file", file);
    if (folder) formData.append("folder", folder);

    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      setUrl(data.url);
      setFileName(file.name);
      setFileType(file.type);
      setStatus("Uploaded");
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Upload failed");
    }
  }

  return (
    <div className="space-y-2">
      <Label htmlFor={`${name}-file`}>{label}</Label>
      <Input id={`${name}-file`} type="file" accept={accept} onChange={onChange} />
      <div>
        <Label htmlFor={name}>URL</Label>
        <Input
          id={name}
          name={name}
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://... or upload above"
        />
      </div>
      <input type="hidden" name="fileName" value={fileName} />
      <input type="hidden" name="fileType" value={fileType} />
      {status ? <p className="text-xs text-amesa-muted">{status}</p> : null}
    </div>
  );
}
