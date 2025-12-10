"use client";
import React, { useState } from "react";
import { TabSwitch } from "../components/TabSwitch";
import { SectionCard } from "../components/SectionCard";
import { GradientButton } from "../components/GradientButton";
import { Scanner } from "@yudiel/react-qr-scanner";
import { FiMaximize } from "react-icons/fi";

export default function MerchantSendPage() {
  const [tab, setTab] = useState("qr");
  const [scanResult, setScanResult] = useState<string | null>(null);
  const [identifier, setIdentifier] = useState("");
  const [identifierAmount, setIdentifierAmount] = useState("");
  const [identifierCurrency, setIdentifierCurrency] = useState("usdc");
  const [identifierMode, setIdentifierMode] = useState<"crypto" | "fiat">("crypto");
  const [fiatAccountName, setFiatAccountName] = useState("");
  const [fiatAccountNumber, setFiatAccountNumber] = useState("");
  const [fiatAmount, setFiatAmount] = useState("");
  const [fiatDescription, setFiatDescription] = useState("");
  const router = require("next/navigation").useRouter();

  // When scanResult changes, redirect to confirm page
  React.useEffect(() => {
    if (scanResult) {
      router.push(`/merchant/send/confirm?recipient=${encodeURIComponent(scanResult)}`);
    }
  }, [scanResult, router]);

  function handleIdentifierSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const recipient = identifier || "merchant@store.com";
    const amount = identifierAmount || "0.00";
    const currency = identifierCurrency;

    router.push(
      `/merchant/send/confirm?recipient=${encodeURIComponent(
        recipient,
      )}&amount=${encodeURIComponent(amount)}&currency=${encodeURIComponent(
        currency,
      )}`,
    );
  }

  return (
    <div className="mx-auto max-w-6xl py-8">
      <h1 className="mb-1 text-3xl font-bold text-slate-900">Send Payment</h1>
      <p className="mb-6 text-base text-slate-600">
        Send crypto payments using QR codes or identifier
      </p>

      <div className="mb-6 flex w-full gap-3">
        <TabSwitch
          tabs={[
            { label: "QR Code", value: "qr" },
            { label: "Identifier", value: "identifier" },
          ]}
          value={tab}
          onChange={setTab}
        />
      </div>

      {tab === "qr" && (
        <SectionCard>
          <button
            type="button"
            className="mb-4 hidden md:inline-flex rounded bg-slate-200 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-300"
            onClick={() => setScanResult("merchant@store.com")}
          >
            Test Scan (desktop)
          </button>
          <h2 className="mb-1 text-lg font-semibold text-slate-900">Scan QR Code</h2>
          <p className="mb-6 text-sm text-slate-500">
            Scan a merchant&apos;s QR code to initiate payment
          </p>
          <div className="flex flex-col items-center justify-center">
            <div className="w-full sm:max-w-xs md:max-w-md lg:max-w-lg aspect-square overflow-hidden rounded-2xl bg-black flex items-center justify-center mx-auto">
              <Scanner
                onScan={(detectedCodes) => {
                  if (detectedCodes && detectedCodes.length > 0) {
                    setScanResult(detectedCodes[0]?.rawValue || null);
                  }
                }}
                onError={(error) => setScanResult((error as Error)?.message || String(error))}
                styles={{
                  container: { width: "100%", aspectRatio: "1/1", background: "#000" },
                  video: { width: "100%", aspectRatio: "1/1" },
                }}
              />
            </div>
          </div>
        </SectionCard>
      )}
      {tab === "identifier" && (
        <SectionCard>
          <h2 className="mb-1 text-lg font-semibold text-slate-900">
            Pay by Identifier
          </h2>
          <p className="mb-6 text-sm text-slate-500">
            Send payment using email, username, or social handle
          </p>
          {/* Crypto / Fiat toggle */}
          <div className="mb-6 inline-flex rounded-full border border-slate-200 bg-slate-50 p-1 text-xs font-medium">
            <button
              type="button"
              onClick={() => setIdentifierMode("crypto")}
              className={`rounded-full px-4 py-1.5 ${
                identifierMode === "crypto"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              Crypto
            </button>
            <button
              type="button"
              onClick={() => setIdentifierMode("fiat")}
              className={`rounded-full px-4 py-1.5 ${
                identifierMode === "fiat"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              Fiat
            </button>
          </div>

          {identifierMode === "crypto" && (
            <form className="space-y-4" onSubmit={handleIdentifierSubmit}>
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Recipient Identifier
                </label>
                <input
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="email@example.com or @username"
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-[#ff00b8] focus:outline-none"
                />
                <p className="mt-1 text-[11px] text-slate-500">
                  Enter email, Quik Pay username, or social handle
                </p>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Amount
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={identifierAmount}
                  onChange={(e) => setIdentifierAmount(e.target.value)}
                  placeholder="0.00"
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-[#ff00b8] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Currency
                </label>
                <select
                  value={identifierCurrency}
                  onChange={(e) => setIdentifierCurrency(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-[#ff00b8] focus:outline-none"
                >
                  <option value="usdc">USDC</option>
                  <option value="usdt">USDT</option>
                  <option value="lisk">LISK</option>
                </select>
              </div>

              <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 text-xs text-slate-600">
                <div>
                  <div className="flex items-center justify-between">
                    <span>Network Fee</span>
                    <span className="ml-2 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-600">
                      FREE
                    </span>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <span>Estimated Time</span>
                    <span className="text-xs font-medium text-slate-800">
                      Instant
                    </span>
                  </div>
                </div>
              </div>

              <GradientButton type="submit" className="mt-4">
                Send Payment
              </GradientButton>
            </form>
          )}

          {identifierMode === "fiat" && (
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                // For now, still reuse confirm page for fiat, using account name as recipient
                const recipient = fiatAccountName || "John Doe";
                const amount = fiatAmount || "0.00";
                const currency = "fiat";

                router.push(
                  `/merchant/send/confirm?recipient=${encodeURIComponent(
                    recipient,
                  )}&amount=${encodeURIComponent(amount)}&currency=${encodeURIComponent(
                    currency,
                  )}`,
                );
              }}
            >
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Account Name
                </label>
                <input
                  type="text"
                  value={fiatAccountName}
                  onChange={(e) => setFiatAccountName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-[#ff00b8] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Account Number
                </label>
                <input
                  type="text"
                  value={fiatAccountNumber}
                  onChange={(e) => setFiatAccountNumber(e.target.value)}
                  placeholder="0001234567"
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-[#ff00b8] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Amount
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={fiatAmount}
                  onChange={(e) => setFiatAmount(e.target.value)}
                  placeholder="0.00"
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-[#ff00b8] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={fiatDescription}
                  onChange={(e) => setFiatDescription(e.target.value)}
                  placeholder="Add a note for this payment (optional)"
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-[#ff00b8] focus:outline-none"
                />
              </div>

              <GradientButton type="submit" className="mt-4">
                Send Payment
              </GradientButton>
            </form>
          )}
        </SectionCard>
      )}
    </div>
  );
}

