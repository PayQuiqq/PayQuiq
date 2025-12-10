import { Badge } from "./Badge";
import { Button } from "./Button";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#7b00ff] via-[#b000ff] to-[#00d4ff] pb-24 pt-20 text-white md:pb-28 md:pt-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.18),_transparent_55%)]" />
      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-4 text-center">
        <Badge className="mb-6">
          <span className="text-xs font-medium">Zero Gas Fees · Instant Settlements</span>
        </Badge>

        <h1 className="mb-4 max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
          The Future of
          <span className="block bg-gradient-to-r from-[#00ffea] via-[#fffb00] to-[#ff7a00] bg-clip-text text-transparent">
            Crypto Payments
          </span>
        </h1>

        <p className="mb-8 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">
          Send and receive crypto payments instantly with zero gas fees. Simple,
          secure, and accessible for everyone.
        </p>

        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center">
          <Button className="min-w-[160px]">Connect Wallet</Button>
          <Button
            variant="secondary"
            className="min-w-[190px] border-white bg-transparent text-white hover:bg-white/10"
          >
            <span className="mr-1">Sign Up as Merchant</span>
            <span aria-hidden>→</span>
          </Button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-white/80">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span>Non-Custodial</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
            <span>Zero Fees</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
            <span>Instant</span>
          </div>
        </div>
      </div>
    </section>
  );
}
