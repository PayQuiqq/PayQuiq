import Link from "next/link";

function getCurrentYear() {
  return new Date().getFullYear();
}

export function Footer() {
  const year = getCurrentYear();

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto w-full max-w-[1200px] px-6 py-10 lg:px-12">
        <div className="grid gap-10 md:grid-cols-[2fr_repeat(3,1fr)]">
          <div>
            <div className="mb-3 text-lg font-semibold text-slate-900">Quik Pay</div>
            <p className="text-sm text-slate-600">
              Instant, gasless crypto payments for everyone. Fast, secure, and
              reliable.
            </p>
          </div>

          <div className="space-y-2 text-sm text-slate-600">
            <div className="font-semibold text-slate-900">Product</div>
            <Link href="#features" className="block hover:text-slate-900">
              Features
            </Link>
            <Link href="#how-it-works" className="block hover:text-slate-900">
              How It Works
            </Link>
            <span className="block text-slate-400">Pricing</span>
            <span className="block text-slate-400">Security</span>
          </div>

          <div className="space-y-2 text-sm text-slate-600">
            <div className="font-semibold text-slate-900">Company</div>
            <span className="block text-slate-400">About Us</span>
            <span className="block text-slate-400">Careers</span>
            <span className="block text-slate-400">Blog</span>
            <span className="block text-slate-400">Security</span>
          </div>

          <div className="space-y-2 text-sm text-slate-600">
            <div className="font-semibold text-slate-900">Support</div>
            <span className="block text-slate-400">Help Support</span>
            <span className="block text-slate-400">Contact Us</span>
            <span className="block text-slate-400">Terms of Service</span>
            <span className="block text-slate-400">Privacy Policy</span>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200 bg-white py-4">
        <p className="mx-auto max-w-[1200px] px-6 text-center text-xs text-slate-500">
          © {year} Quik Pay. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
