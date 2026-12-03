import QrGenerator from "./QrGenerator";

export default function Home() {
  return (
    <div className="flex flex-1 items-center justify-center bg-zinc-50 px-4 py-16 font-sans dark:bg-black">
      <main className="flex w-full max-w-xl flex-col items-center gap-8 rounded-2xl bg-white p-8 shadow-sm dark:bg-zinc-950 sm:p-12">
        <div className="flex flex-col items-center gap-2 text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
            QR Code 產生器
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400">
            輸入網站網址，產生 QR Code 並下載成 JPG 檔
          </p>
        </div>
        <QrGenerator />
      </main>
    </div>
  );
}
