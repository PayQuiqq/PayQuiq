"use client";
import { useState } from "react";
import { TabSwitch } from "../components/TabSwitch";
import { SectionCard } from "../components/SectionCard";
import { GradientButton } from "../components/GradientButton";
import { FiMaximize } from "react-icons/fi";

export default function MerchantSendPage() {
  const [tab, setTab] = useState("qr");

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
          <GradientButton>
            <FiMaximize className="mr-2 text-2xl" />
            Open QR Scanner
          </GradientButton>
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

