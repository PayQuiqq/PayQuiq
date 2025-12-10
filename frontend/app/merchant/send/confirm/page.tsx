"use client";
import React, { useState } from "react";
import { useSearchParams } from "next/navigation";

export default function SendConfirmPage() {
  const params = useSearchParams();
  const recipient = params.get("recipient") || "merchant@store.com";
  const amount = params.get("amount") || "50.00";
  const currency = params.get("currency") || "usdc";
  const [isProcessing, setIsProcessing] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsProcessing(true);
  }

  return (
    <div className="relative mx-auto max-w-6xl py-8">
      <h1 className="mb-1 text-3xl font-bold text-slate-900">Send Payment</h1>
      <p className="mb-6 text-base text-slate-600">
        Send crypto payments using QR codes or identifier
      </p>
      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <div className="mb-6 flex items-center rounded-lg border border-emerald-300 bg-emerald-50 px-4 py-3 text-emerald-700">
          <svg className="mr-2 h-5 w-5 text-emerald-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
          QR Code Scanned Successfully
        </div>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Recipient</label>
            <input
              type="text"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-base"
              value={recipient}
              readOnly
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Amount</label>
            <input
              type="number"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-base"
              defaultValue={amount}
              min="0"
              step="0.01"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Currency</label>
            <select
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-base"
              defaultValue={currency}
            >
              <option value="usdc">USDC</option>
              <option value="usdt">USDT</option>
              <option value="lisk">LISK</option>
            </select>
          </div>
          <button
            type="submit"
            className="mt-4 w-full rounded-2xl bg-gradient-to-r from-[#c800ff] to-[#2d0036] px-6 py-3 text-lg font-semibold text-white shadow-lg transition-transform hover:scale-[1.02] flex items-center justify-center gap-2"
          >
            Confirm Payment
            <svg
              className="ml-2 h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </form>
      </div>

      {isProcessing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-10 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">
                Processing Request
              </h2>
              <button
                type="button"
                className="h-7 w-7 rounded-full border border-slate-200 text-xs text-slate-500 hover:bg-slate-50"
                aria-label="Close"
                onClick={() => setIsProcessing(false)}
              >
                ×
              </button>
            </div>
            <p className="mb-8 text-sm text-slate-500">
              Please wait while we process your transaction.
            </p>
            <div className="mb-6 flex flex-col items-center justify-center">
              <div className="relative h-16 w-16">
                <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-[#c800ff] border-l-[#c800ff] animate-spin" />
                <div className="absolute inset-3 rounded-full bg-white" />
              </div>
              <p className="mt-4 text-xs text-slate-500">
                Processing transaction...
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
