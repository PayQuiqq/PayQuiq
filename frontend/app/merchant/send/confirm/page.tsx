"use client";
import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

type ModalState = "idle" | "processing" | "success";

export default function SendConfirmPage() {
  const params = useSearchParams();
  const recipient = params.get("recipient") || "merchant@store.com";
  const amount = params.get("amount") || "50.00";
  const currency = params.get("currency") || "usdc";
  const [modalState, setModalState] = useState<ModalState>("idle");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setModalState("processing");
  }

  useEffect(() => {
    if (modalState === "processing") {
      const timer = setTimeout(() => {
        setModalState("success");
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [modalState]);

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

      {modalState !== "idle" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-10 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">
                {modalState === "processing" ? "Processing Request" : "Processing Successful!"}
              </h2>
              <button
                type="button"
                className="h-7 w-7 rounded-full border border-slate-200 text-xs text-slate-500 hover:bg-slate-50"
                aria-label="Close"
                onClick={() => setModalState("idle")}
              >
                ×
              </button>
            </div>

            {modalState === "processing" && (
              <>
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
              </>
            )}

            {modalState === "success" && (
              <>
                <p className="mb-6 text-sm text-slate-500">
                  Your payment has been sent successfully.
                </p>
                <div className="mb-6 flex flex-col items-center">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-emerald-500">
                    <svg
                      className="h-6 w-6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div className="text-3xl font-semibold text-slate-900 mb-1">{amount}</div>
                  <div className="text-xs text-slate-500">
                    Sent to {recipient}
                  </div>
                </div>

                <div className="mb-6 rounded-xl bg-slate-50 px-4 py-3 text-xs text-slate-600">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-2">
                    <span>Transaction ID</span>
                    <span className="font-medium text-slate-800">0x742b...9f3e</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-2">
                    <span>Network Fee</span>
                    <span className="font-medium text-slate-800">$0.00</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Status</span>
                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-semibold text-emerald-600">
                      Completed
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  className="mt-2 w-full rounded-full bg-black px-6 py-3 text-sm font-semibold text-white hover:bg-slate-900"
                  onClick={() => setModalState("idle")}
                >
                  Make Another Payment
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
