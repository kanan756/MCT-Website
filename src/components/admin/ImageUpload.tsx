"use client";

import React, { useState } from "react";
import { Upload, X, Loader2 } from "lucide-react";

interface ImageUploadProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  helper?: string;
}

export default function ImageUpload({
  label,
  value,
  onChange,
  helper,
}: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Upload failed");
      }

      onChange(data.url);
    } catch (err: any) {
      setError(err.message || "Failed to upload image to Google Drive");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 font-['Montserrat',sans-serif]">
        {label}
      </label>

      {/* Preview if image URL exists */}
      {value && (
        <div className="relative group w-full h-44 rounded-none overflow-hidden border border-slate-200 bg-slate-50 mb-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={value}
            alt={label}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={() => onChange("")}
            className="absolute top-2 right-2 p-1.5 rounded-none bg-[#f0624a] text-white hover:bg-[#d94d36] transition shadow-md opacity-90 group-hover:opacity-100 cursor-pointer"
            title="Remove image"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://... or upload to Google Drive"
          className="flex-1 bg-white border border-slate-300 rounded-none px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#3482b9] placeholder-slate-400 font-mono"
        />

        <label className="relative cursor-pointer inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-none bg-[#3482b9] hover:bg-[#1f6595] text-white text-xs font-bold uppercase tracking-wider shadow-sm transition whitespace-nowrap font-['Montserrat',sans-serif]">
          {uploading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Uploading...</span>
            </>
          ) : (
            <>
              <Upload className="w-4 h-4" />
              <span>Upload to Drive</span>
            </>
          )}
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
            disabled={uploading}
          />
        </label>
      </div>

      {helper && <p className="text-[11px] text-slate-500">{helper}</p>}
      {error && <p className="text-[11px] text-[#f0624a] font-semibold">{error}</p>}
    </div>
  );
}
