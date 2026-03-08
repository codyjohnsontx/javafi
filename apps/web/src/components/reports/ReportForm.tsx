import { useState, type FormEvent } from "react";

import type { CreateSpeedReportInput } from "../../lib/contracts.js";

type ReportFormProps = {
  shopName?: string;
  isPending: boolean;
  errorMessage?: string;
  onSubmit: (input: CreateSpeedReportInput) => Promise<void>;
};

export const ReportForm = ({ shopName, isPending, errorMessage, onSubmit }: ReportFormProps) => {
  const [downloadMbps, setDownloadMbps] = useState("120");
  const [uploadMbps, setUploadMbps] = useState("24");
  const [pingMs, setPingMs] = useState("16");
  const [note, setNote] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    await onSubmit({
      downloadMbps: Number(downloadMbps),
      uploadMbps: Number(uploadMbps),
      pingMs: Number(pingMs),
      note: note.trim() || undefined,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[1.75rem] border border-[var(--border)] bg-white/76 p-6 shadow-[0_12px_36px_rgba(29,39,51,0.05)] sm:p-7"
    >
      <div className="flex flex-col gap-2">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">Submit a speed report</p>
        <h1 className="font-display text-4xl tracking-tight">
          {shopName ? `How was the WiFi at ${shopName}?` : "Share the connection quality"}
        </h1>
        <p className="max-w-2xl text-[var(--muted)]">
          Add your latest result and leave a short, useful note for the next worker.
        </p>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-3">
        <label className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-[var(--ink)]">Download Mbps</span>
          <input
            type="number"
            min="1"
            step="0.1"
            required
            value={downloadMbps}
            onChange={(event) => setDownloadMbps(event.target.value)}
            className="rounded-2xl border border-[var(--border)] bg-[var(--panel)] px-4 py-3 outline-none transition focus:border-[var(--accent)]"
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-[var(--ink)]">Upload Mbps</span>
          <input
            type="number"
            min="1"
            step="0.1"
            required
            value={uploadMbps}
            onChange={(event) => setUploadMbps(event.target.value)}
            className="rounded-2xl border border-[var(--border)] bg-[var(--panel)] px-4 py-3 outline-none transition focus:border-[var(--accent)]"
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-[var(--ink)]">Ping ms</span>
          <input
            type="number"
            min="1"
            step="1"
            required
            value={pingMs}
            onChange={(event) => setPingMs(event.target.value)}
            className="rounded-2xl border border-[var(--border)] bg-[var(--panel)] px-4 py-3 outline-none transition focus:border-[var(--accent)]"
          />
        </label>
      </div>

      <label className="mt-5 flex flex-col gap-2">
        <span className="text-sm font-semibold text-[var(--ink)]">Short note</span>
        <textarea
          rows={5}
          maxLength={280}
          value={note}
          onChange={(event) => setNote(event.target.value)}
          placeholder="Examples: good for Zoom, busy at lunch, stable on VPN, loud room but excellent upload."
          className="rounded-[1.25rem] border border-[var(--border)] bg-[var(--panel)] px-4 py-3 outline-none transition focus:border-[var(--accent)]"
        />
      </label>

      {errorMessage ? (
        <p className="mt-4 rounded-2xl bg-[rgba(188,112,120,0.14)] px-4 py-3 text-sm font-medium text-[rgb(117,63,71)]">{errorMessage}</p>
      ) : null}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-[var(--muted)]">Anonymous for now. Keep it honest and recent.</p>
        <button
          type="submit"
          disabled={isPending}
          className="rounded-full bg-[var(--accent)] px-6 py-3 font-semibold text-white transition hover:bg-[var(--ink)] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? "Submitting..." : "Submit report"}
        </button>
      </div>
    </form>
  );
};
