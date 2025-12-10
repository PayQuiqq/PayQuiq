export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-[#FBF4FF] py-20">
      <div className="mx-auto w-full max-w-[1300px] px-6 lg:px-12">
        <div className="mb-8 text-center">
          <h2 className="mb-2 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            How It Works
          </h2>
          <p className="mx-auto max-w-2xl text-sm text-slate-600 md:text-base">
            Get started in minutes with our simple three-step process for customers and merchants.
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-2">
          {/* For Customers */}
          <div className="rounded-[10px] bg-white px-10 py-8 shadow-sm">
            <h3 className="mb-4 text-lg font-semibold text-[#7b00ff]">
              For Customers
            </h3>
            <ul className="space-y-3.5 text-sm text-slate-700 md:text-[15px]">
              <li className="flex items-start gap-3">
                <span className="mt-1 flex h-5 w-5 items-center justify-center rounded-full border border-[#b000ff] text-[10px] text-[#b000ff]">
                  ✓
                </span>
                <span>Send money to anyone, anywhere.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-4 w-4 rounded-full border border-[#b000ff] text-[10px] leading-4 text-[#b000ff]">
                  ✓
                </span>
                <span>Pay merchants with QR codes.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-4 w-4 rounded-full border border-[#b000ff] text-[10px] leading-4 text-[#b000ff]">
                  ✓
                </span>
                <span>Zero transaction fees.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-4 w-4 rounded-full border border-[#b000ff] text-[10px] leading-4 text-[#b000ff]">
                  ✓
                </span>
                <span>Instant confirmations.</span>
              </li>
            </ul>
          </div>

          {/* For Merchants */}
          <div className="rounded-[10px] bg-white p-8 shadow-sm">
            <h3 className="mb-4 text-lg font-semibold text-[#7b00ff]">
              For Merchants
            </h3>
            <ul className="space-y-3 text-sm text-slate-700 md:text-[15px]">
              <li className="flex items-start gap-3">
                <span className="mt-1 h-4 w-4 rounded-full border border-[#b000ff] text-[10px] leading-4 text-[#b000ff]">
                  ✓
                </span>
                <span>Accept crypto payments easily.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-4 w-4 rounded-full border border-[#b000ff] text-[10px] leading-4 text-[#b000ff]">
                  ✓
                </span>
                <span>Instant settlements.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-4 w-4 rounded-full border border-[#b000ff] text-[10px] leading-4 text-[#b000ff]">
                  ✓
                </span>
                <span>No chargebacks.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-4 w-4 rounded-full border border-[#b000ff] text-[10px] leading-4 text-[#b000ff]">
                  ✓
                </span>
                <span>Global customer reach.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
