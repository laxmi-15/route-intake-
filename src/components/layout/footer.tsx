import { Scale, ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-black py-16 text-xs text-muted">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-5">
          {/* Brand */}
          <div className="md:col-span-2">
            <a href="#top" className="flex items-center gap-2.5">
              <span className="relative flex h-7 w-7 items-center justify-center rounded-lg bg-accent-gradient">
                <span className="h-2.5 w-2.5 rounded-sm bg-background" />
              </span>
              <span className="text-base font-semibold tracking-tight text-white">Route</span>
            </a>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-muted">
              Every legal inquiry reaches the right attorney. AI-powered client intake, conflict checking, and automatic calendar scheduling for modern law firms.
            </p>
            <div className="mt-6 flex items-center gap-2 text-[11px] text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              All Systems Operational — SOC2 Type II Certified
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="font-semibold text-white uppercase tracking-wider text-[11px] mb-4">Platform</h4>
            <ul className="space-y-2.5">
              <li><a href="#workflow" className="hover:text-white transition-colors">Autonomous Workflow</a></li>
              <li><a href="#book-demo" className="hover:text-white transition-colors">AI Intake Sandbox</a></li>
              <li><a href="#dashboard" className="hover:text-white transition-colors">Command Dashboard</a></li>
              <li><a href="#features" className="hover:text-white transition-colors">Ethics Conflict Matrix</a></li>
              <li><a href="#calculator" className="hover:text-white transition-colors">ROI Calculator</a></li>
            </ul>
          </div>

          {/* Integrations */}
          <div>
            <h4 className="font-semibold text-white uppercase tracking-wider text-[11px] mb-4">Integrations</h4>
            <ul className="space-y-2.5">
              <li><a href="#integrations" className="hover:text-white transition-colors">Clio Sync</a></li>
              <li><a href="#integrations" className="hover:text-white transition-colors">MyCase API</a></li>
              <li><a href="#integrations" className="hover:text-white transition-colors">LawPay Payments</a></li>
              <li><a href="#integrations" className="hover:text-white transition-colors">Salesforce Legal</a></li>
              <li><a href="#integrations" className="hover:text-white transition-colors">Outlook 365</a></li>
            </ul>
          </div>

          {/* Legal & Security */}
          <div>
            <h4 className="font-semibold text-white uppercase tracking-wider text-[11px] mb-4">Security & Legal</h4>
            <ul className="space-y-2.5">
              <li><a href="#faq" className="hover:text-white transition-colors">SOC2 Type II Policy</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">HIPAA Compliance</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">Attorney Privilege</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col sm:flex-row items-center justify-between border-t border-white/5 pt-8 text-[11px] text-muted-dark">
          <p>© {new Date().getFullYear()} Route Legal AI Technologies Inc. All rights reserved.</p>
          <p className="mt-2 sm:mt-0">Designed for high-performance law firms worldwide.</p>
        </div>
      </div>
    </footer>
  );
}
