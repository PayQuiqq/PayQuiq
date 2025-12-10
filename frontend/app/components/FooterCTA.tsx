import { Button } from "./Button";

export function FooterCTA() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#7b00ff] via-[#b000ff] to-[#00d4ff] py-20 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.2),_transparent_55%)]" />
      <div className="relative mx-auto flex max-w-[1100px] flex-col items-center px-4 text-center">
        <h2 className="mb-3 text-3xl font-bold tracking-tight md:text-4xl">
          Ready to Experience the Future?
        </h2>
        <p className="mb-8 max-w-2xl text-sm text-white/80 md:text-base">
          Join thousands of users already enjoying gasless, instant crypto payments.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center">
          <Button className="min-w-[160px]">Connect Wallet</Button>
          <Button
            variant="secondary"
            className="min-w-[185px] border-white bg-transparent text-white hover:bg-white/10"
          >
            Become a Merchant
          </Button>
        </div>
      </div>
    </section>
  );
}
