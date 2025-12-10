import { FeatureCard } from "./FeatureCard";

const FEATURES = [
  {
    title: "Instant Gasless Payments",
    description:
      "Send and receive crypto payments with zero gas fees. Lightning-fast transactions powered by advanced blockchain technology.",
    iconSrc: "/Buttons.svg",
  },
  {
    title: "QR & Identifier Payments",
    description:
      "Pay using QR codes or simple identifiers like email or social handles. No complex wallet addresses needed.",
    iconSrc: "/Buttons.svg",
  },
  {
    title: "Non-Custodial & Secure",
    description:
      "Your keys, your crypto. We never hold your funds. Bank-grade security with multi-layer encryption.",
    iconSrc: "/Buttons.svg",
  },
  {
    title: "Multi-Currency Support",
    description:
      "Support for major cryptocurrencies and fiat currencies with seamless conversion at competitive rates.",
    iconSrc: "/Buttons.svg",
  },
  {
    title: "Instant Settlements",
    description:
      "Merchants receive instant settlements in their preferred currency. No waiting, no delays.",
    highlighted: true,
    iconSrc: "/Buttons.svg",
  },
  {
    title: "Fiat On/Off Ramps",
    description:
      "Easily move between crypto and fiat. Add funds or cash out with just a few clicks.",
    iconSrc: "/Buttons.svg",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="bg-slate-50 pb-24 pt-20">
      <div className="mx-auto w-full max-w-[1300px] px-6 lg:px-14">
        <div className="mb-10 text-center">
          <h2 className="mb-2 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            Everything You Need for
            <span className="block bg-gradient-to-r from-[#00ffea] via-[#4f46e5] to-[#ff7a00] bg-clip-text text-transparent">
              Seamless Payments
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-sm text-slate-600 md:text-base">
            Powerful features designed to make crypto payments as easy as traditional
            payments.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <FeatureCard
              key={feature.title}
              title={feature.title}
              description={feature.description}
              highlighted={feature.highlighted}
              iconSrc={feature.iconSrc}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
