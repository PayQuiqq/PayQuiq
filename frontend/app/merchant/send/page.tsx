"use client";
import { useState } from "react";
import { TabSwitch } from "../components/TabSwitch";
import { SectionCard } from "../components/SectionCard";
import { GradientButton } from "../components/GradientButton";
import { Scanner } from "@yudiel/react-qr-scanner";
import { FiMaximize } from "react-icons/fi";

export default function MerchantSendPage() {
  const [tab, setTab] = useState("qr");
  const [scanResult, setScanResult] = useState<string | null>(null);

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
            {scanResult && (
              <>
                <div className="mb-6 flex items-center rounded-lg border border-emerald-300 bg-emerald-50 px-4 py-3 text-emerald-700">
                  <svg className="mr-2 h-5 w-5 text-emerald-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                  QR Code Scanned Successfully
                </div>
                <form className="space-y-4">
                  <div>
                    <label className="mb-1 block text-sm font-medium text-slate-700">Recipient</label>
                    <input type="text" className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-base" value={scanResult} readOnly />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-medium text-slate-700">Amount</label>
                    <input type="number" className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-base" defaultValue="50.00" min="0" step="0.01" />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-medium text-slate-700">Currency</label>
                    <select className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-base">
                      <option value="usdc">USDC</option>
                      <option value="usdt">USDT</option>
                      <option value="lisk">LISK</option>
                    </select>
                  </div>
                  <button type="submit" className="mt-4 w-full rounded-2xl bg-gradient-to-r from-[#c800ff] to-[#2d0036] px-6 py-3 text-lg font-semibold text-white shadow-lg transition-transform hover:scale-[1.02] flex items-center justify-center gap-2">
                    Confirm Payment
                    <svg className="ml-2 h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                  </button>
                </form>
              </>
            )}
          </div>
        </SectionCard>
      )}
      {tab === "identifier" && (
        <SectionCard>
          <h2 className="mb-1 text-lg font-semibold text-slate-900">Enter Identifier</h2>
          <p className="mb-6 text-sm text-slate-500">
            Enter the merchant&apos;s unique identifier to send payment
          </p>
          <input
            type="text"
            placeholder="Merchant Identifier"
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-base focus:border-[#ff00b8] focus:outline-none"
          />
          <GradientButton className="mt-6">Continue</GradientButton>
        </SectionCard>
      )}
    </div>
  );
}

