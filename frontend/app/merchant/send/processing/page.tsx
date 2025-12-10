"use client";

export default function ProcessingPage() {
  return (
    <div className="flex min-h-[calc(100vh-64px)] items-center justify-center bg-black/40 px-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-2xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">
            Processing Request
          </h2>
          <button
            type="button"
            className="h-7 w-7 rounded-full border border-slate-200 text-xs text-slate-500 hover:bg-slate-50"
            aria-label="Close"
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
  );
}
