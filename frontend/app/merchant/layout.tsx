import type { Metadata } from "next";
import React from "react";
import { MerchantSidebar } from "./components/MerchantSidebar";

export const metadata: Metadata = {
  title: "Merchant Dashboard | Quik Pay",
  description: "Overview of your Quik Pay merchant wallet",
};

export default function MerchantLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-[calc(100vh-64px)] bg-[#f5f7fb]">
      <MerchantSidebar />
      <main className="flex-1 overflow-y-auto px-6 py-6 md:px-10 md:py-8">
        {children}
      </main>
    </div>
  );
}
