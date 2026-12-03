"use client";

import { useRef, useState, type FormEvent } from "react";
import QRCode from "qrcode";

function normalizeUrl(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  const withScheme = /^[a-z][a-z\d+.-]*:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
  try {
    const url = new URL(withScheme);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    if (!url.hostname.includes(".") && url.hostname !== "localhost") return null;
    return url.toString();
  } catch {
    return null;
  }
}

export default function QrGenerator() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [generated, setGenerated] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const normalized = normalizeUrl(url);
    if (!normalized) {
      setError("請輸入有效的網址，例如 https://example.com");
      setGenerated(null);
      return;
    }
    if (!canvasRef.current) return;
    try {
      await QRCode.toCanvas(canvasRef.current, normalized, {
        width: 512,
        margin: 2,
        color: { dark: "#000000", light: "#ffffff" },
      });
      // qrcode sets a fixed inline width/height that would override the responsive classes
      canvasRef.current.style.removeProperty("width");
      canvasRef.current.style.removeProperty("height");
      setError("");
      setGenerated(normalized);
    } catch {
      setError("產生 QR Code 失敗，網址可能太長");
      setGenerated(null);
    }
  }

  function handleDownload() {
    const canvas = canvasRef.current;
    if (!canvas || !generated) return;
    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/jpeg", 0.95);
    link.download = "qrcode.jpg";
    link.click();
  }

  return (
    <div className="flex w-full flex-col items-center gap-6">
      <form onSubmit={handleSubmit} className="flex w-full flex-col gap-3 sm:flex-row">
        <input
          type="text"
          inputMode="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://example.com"
          aria-label="網站網址"
          className="h-12 flex-1 rounded-lg border border-zinc-300 bg-white px-4 text-base text-black outline-none focus:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:focus:border-zinc-300"
        />
        <button
          type="submit"
          className="h-12 rounded-lg bg-zinc-900 px-6 font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-black dark:hover:bg-zinc-300"
        >
          產生
        </button>
      </form>

      {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}

      <canvas
        ref={canvasRef}
        className={`aspect-square h-auto w-full max-w-64 rounded-lg border border-zinc-200 dark:border-zinc-800 ${generated ? "" : "hidden"}`}
      />

      {generated && (
        <>
          <p className="max-w-full break-all text-center text-sm text-zinc-600 dark:text-zinc-400">
            {generated}
          </p>
          <button
            type="button"
            onClick={handleDownload}
            className="h-12 rounded-lg border border-zinc-300 px-6 font-medium transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900"
          >
            下載 JPG
          </button>
        </>
      )}
    </div>
  );
}
