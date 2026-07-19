"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@/components/ui/Icon";
import { Pill, SoonTag } from "@/components/ui/Pill";
import {
  LinkedInLogo,
  GoogleLogo,
  RedditLogo,
  MetaLogo,
} from "@/components/brand/PlatformLogos";
import { cn } from "@/lib/utils";
import {
  CheckmarkCircle02Icon,
  PlugSocketIcon,
} from "@hugeicons/core-free-icons";

type Row = {
  id: string;
  logo: React.ReactNode;
  name: string;
  meta: string;
  state: "connected" | "connect" | "soon";
};

const INITIAL: Row[] = [
  { id: "li", logo: <LinkedInLogo size={20} />, name: "LinkedIn Ads", meta: "2 ad accounts", state: "connected" },
  { id: "gg", logo: <GoogleLogo size={20} />, name: "Google Ads", meta: "1 ad account", state: "connected" },
  { id: "rd", logo: <RedditLogo size={20} />, name: "Reddit Ads", meta: "1 ad account", state: "connected" },
  { id: "mt", logo: <MetaLogo size={20} />, name: "Meta Ads", meta: "Not connected", state: "connect" },
  { id: "tt", logo: <TikTokMark />, name: "TikTok Ads", meta: "On the roadmap", state: "soon" },
];

export function ConnectorsDemo() {
  const [rows, setRows] = useState(INITIAL);
  const connectedCount = rows.filter((r) => r.state === "connected").length;

  const connect = (id: string) =>
    setRows((rs) =>
      rs.map((r) =>
        r.id === id ? { ...r, state: "connected", meta: "1 ad account" } : r,
      ),
    );

  return (
    <div className="w-full p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon icon={PlugSocketIcon} size={18} className="text-ink-secondary" />
          <span className="text-[15px] font-semibold">Connections</span>
        </div>
        <Pill tone="brand">{connectedCount} connected</Pill>
      </div>

      <div className="flex flex-col divide-y divide-line-subtle overflow-hidden rounded-md border border-line-subtle bg-surface">
        {rows.map((r) => (
          <div key={r.id} className="flex items-center gap-3 px-3.5 py-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-md border border-line-subtle bg-surface-raised">
              {r.logo}
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-[13px] font-medium text-ink">{r.name}</div>
              <div className="text-[11px] text-ink-muted">{r.meta}</div>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              {r.state === "connected" && (
                <motion.span
                  key="connected"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="inline-flex items-center gap-1 text-[12px] font-medium text-success"
                >
                  <Icon icon={CheckmarkCircle02Icon} size={15} />
                  Connected
                </motion.span>
              )}
              {r.state === "connect" && (
                <motion.button
                  key="connect"
                  onClick={() => connect(r.id)}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="rounded-md bg-inverse px-3 py-1.5 text-[12px] font-medium text-ink-inverse transition-opacity hover:opacity-90"
                >
                  Connect
                </motion.button>
              )}
              {r.state === "soon" && <SoonTag key="soon" />}
            </AnimatePresence>
          </div>
        ))}
      </div>

      <p className="mt-3 text-[12px] leading-5 text-ink-muted">
        One OAuth each. Winday keeps tokens per workspace, so a client&apos;s data
        never leaks into another&apos;s cockpit.
      </p>
    </div>
  );
}

function TikTokMark() {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" aria-hidden="true">
      <rect width="24" height="24" rx="5" fill="#010101" />
      <path
        fill="#25F4EE"
        d="M16.7 8.2a4.7 4.7 0 0 1-1.5-.9v4.9a3.9 3.9 0 1 1-3.9-3.9c.14 0 .27 0 .4.03v1.6a2.3 2.3 0 1 0 1.6 2.2V5.2h1.5a3.2 3.2 0 0 0 1.4 2.4v.6Z"
        opacity=".85"
      />
      <path
        fill="#FE2C55"
        d="M17.4 8.6a4.7 4.7 0 0 1-1.5-.9v4.9a3.9 3.9 0 1 1-3.9-3.9v1.62a2.3 2.3 0 1 0 1.6 2.18V5.6h1.5a3.2 3.2 0 0 0 2.3 2.4v.6Z"
        opacity=".9"
      />
    </svg>
  );
}
