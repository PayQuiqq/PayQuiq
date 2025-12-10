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
  const router = require('next/navigation').useRouter();

  // When scanResult changes, redirect to confirm page
  React.useEffect(() => {
    if (scanResult) {
      router.push(`/merchant/send/confirm?recipient=${encodeURIComponent(scanResult)}`);
    }
  }, [scanResult, router]);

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

