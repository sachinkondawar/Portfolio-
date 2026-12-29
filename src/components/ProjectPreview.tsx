import React from 'react';
import {
  CreditCard,
  MapPin,
  MessageSquare,
  Navigation,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';

export const ProjectPreview: React.FC<{ type: ProjectItem['previewType'] }> = ({ type }) => {
  if (type === 'rentlyfy') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d0d] p-4 sm:p-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#FF6B35]/20 blur-2xl"
        />
        {/* Browser Chrome */}
        <div className="relative flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          </div>
          <span className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-[#A1A1AA]">
            rentlyfy / marketplace
          </span>
          <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-400">
            HMAC Verified
          </span>
        </div>

        {/* Mock Rental Cards + Realtime Chat */}
        <div className="relative my-4 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-white/10 bg-[#151515] p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="rounded bg-[#FF6B35]/15 px-1.5 py-0.5 font-mono text-[9px] text-[#FF6B35]">
                AVAILABLE
              </span>
              <span className="font-mono text-[10px] text-white/70">Dynamic Rate</span>
            </div>
            <div className="h-12 rounded-lg bg-gradient-to-br from-[#FF6B35]/25 via-[#1f1f1f] to-[#A855F7]/20" />
            <div className="mt-2.5 text-xs font-semibold text-white">Studio Gear &amp; Kit</div>
            <div className="mt-0.5 flex items-center gap-1 text-[10px] text-[#A1A1AA]">
              <MapPin className="h-3 w-3 text-[#FF6B35]" />
              <span>Maps Discovery</span>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#151515] p-3">
            <div>
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-white">
                <MessageSquare className="h-3.5 w-3.5 text-[#A855F7]" />
                <span>Socket.io P2P</span>
              </div>
              <div className="mt-2 space-y-1.5">
                <div className="rounded-lg bg-white/[0.05] px-2 py-1 text-[10px] text-[#A1A1AA]">
                  Booking window confirmed
                </div>
                <div className="ml-3 rounded-lg bg-[#A855F7]/20 px-2 py-1 text-[10px] text-white">
                  Razorpay signature OK
                </div>
              </div>
            </div>
            <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-2 text-[10px] text-[#A1A1AA]">
              <span className="flex items-center gap-1">
                <CreditCard className="h-3 w-3 text-[#FF6B35]" />
                Razorpay
              </span>
              <span className="text-white/70">RBAC Admin</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between font-mono text-[10px] text-[#A1A1AA]">
          <span>MERN + Cloudinary</span>
          <span className="text-[#FF6B35]">JWT Protected</span>
        </div>
      </div>
    );
  }

  if (type === 'fuelfinder') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d0d] p-4 sm:p-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 -right-10 h-36 w-36 rounded-full bg-[#A855F7]/20 blur-2xl"
        />
        <div className="relative flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2 font-mono text-[10px] text-white/80">
            <Navigation className="h-3.5 w-3.5 text-[#FF6B35]" />
            <span>GPS Radar Active</span>
          </div>
          <span className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-[#A1A1AA]">
            Leaflet + Maps API
          </span>
        </div>

        {/* Interactive Map Grid Preview */}
        <div className="bg-grid-pattern relative my-4 h-36 overflow-hidden rounded-xl border border-white/10 bg-[#121212] p-3">
          {/* Simulated Map Routes */}
          <svg
            viewBox="0 0 260 110"
            className="absolute inset-0 h-full w-full opacity-55"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M15 88 C65 62, 110 75, 148 44 C180 18, 218 32, 246 18"
              stroke="#FF6B35"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
            <path
              d="M25 22 C85 35, 120 88, 228 84"
              stroke="#A855F7"
              strokeWidth="1.5"
              strokeOpacity="0.7"
            />
          </svg>

          {/* Station Pins */}
          <div className="relative z-10 flex h-full flex-col justify-between">
            <div className="flex justify-between">
              <span className="inline-flex items-center gap-1 rounded-full border border-[#FF6B35]/50 bg-[#080808]/90 px-2.5 py-1 font-mono text-[10px] text-white shadow-lg">
                <MapPin className="h-3 w-3 text-[#FF6B35]" />
                Station A • Petrol/CNG
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-[#A855F7]/50 bg-[#080808]/90 px-2.5 py-1 font-mono text-[10px] text-white">
                Compare Prices
              </span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <div className="rounded-lg border border-white/10 bg-[#080808]/90 px-2.5 py-1.5 text-[10px] text-[#A1A1AA]">
                Favorites &amp; Reviews
              </div>
              <div className="rounded-lg border border-white/10 bg-[#080808]/90 px-2.5 py-1.5 text-[10px] text-emerald-400">
                Fuel Available
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between font-mono text-[10px] text-[#A1A1AA]">
          <span>REST API + MongoDB</span>
          <span className="text-[#A855F7]">JWT + Issue Reports</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0b0d10] p-4 sm:p-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 -top-8 h-36 w-36 rounded-full bg-[#A855F7]/20 blur-2xl"
      />
      <div className="relative flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2 font-mono text-[10px] text-white">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
          <span>ContainerShield Engine</span>
        </div>
        <span className="rounded bg-[#A855F7]/20 px-2 py-0.5 font-mono text-[10px] text-[#d8b4fe]">
          Trivy + Semgrep
        </span>
      </div>

      {/* Security Scan Console Preview */}
      <div className="relative my-4 space-y-2.5">
        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-2 text-center">
            <div className="font-mono text-[9px] uppercase text-rose-300">Severity</div>
            <div className="mt-0.5 flex items-center justify-center gap-1 text-xs font-semibold text-white">
              <ShieldAlert className="h-3 w-3 text-rose-400" />
              Classified
            </div>
          </div>
          <div className="rounded-lg border border-white/10 bg-[#151515] p-2 text-center">
            <div className="font-mono text-[9px] uppercase text-[#A1A1AA]">Manifest</div>
            <div className="mt-0.5 text-xs font-semibold text-white">pom.xml</div>
          </div>
          <div className="rounded-lg border border-[#FF6B35]/30 bg-[#FF6B35]/10 p-2 text-center">
            <div className="font-mono text-[9px] uppercase text-[#FF6B35]">AI Guide</div>
            <div className="mt-0.5 flex items-center justify-center gap-1 text-xs font-semibold text-white">
              <Sparkles className="h-3 w-3 text-[#FF6B35]" />
              Ollama
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#121212] p-3 font-mono text-[10px] leading-relaxed text-[#A1A1AA]">
          <div className="flex items-center gap-1.5 text-white/80">
            <Terminal className="h-3 w-3 text-[#FF6B35]" />
            <span>$ scan --image docker-target --sast semgrep</span>
          </div>
          <div className="mt-1 text-emerald-400">
            [OK] Scan persisted to PostgreSQL history
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-[10px] text-[#A1A1AA]">
        <span>Java Spring Boot + React</span>
        <span className="text-[#FF6B35]">SAST + CVE Triage</span>
      </div>
    </div>
  );
};
