"use client";

import React, { useState } from "react";
import {
  Search,
  ChevronDown,
  X,
  ChevronRight,
  Info,
  Shield,
  AlertTriangle,
  RefreshCcw,
  Smartphone,
  WifiOff,
  BookOpen,
} from "lucide-react";

/* ─── Types ─────────────────────────────────────────────── */

interface ActionRow {
  id: string;
  title: string;
  subtitle: string;
  impacted: string;
  date: string;
  icon: React.ReactNode;
  iconBg: string;
}

/* ─── Mock data ─────────────────────────────────────────── */

const ACTION_ROWS: ActionRow[] = [
  {
    id: "1",
    title: "Contain newly detected critical threat",
    subtitle: "New critical threat detected",
    impacted: "Devices",
    date: "Jul 15, 2026, 12:09 AM EDT",
    icon: <AlertTriangle size={14} />,
    iconBg: "#fbe8e9",
  },
  {
    id: "2",
    title: "Renew Apple Business Manager token",
    subtitle: "ABM (VPP or ADE) token expiring",
    impacted: "Devices",
    date: "Jul 15, 2026, 12:09 AM EDT",
    icon: <RefreshCcw size={14} />,
    iconBg: "#fbe8e9",
  },
  {
    id: "3",
    title: "Reconnect Android Enterprise",
    subtitle: "Android Enterprise binding lost",
    impacted: "Devices, User",
    date: "Jul 15, 2026, 12:09 AM EDT",
    icon: <Smartphone size={14} />,
    iconBg: "#fbe8e9",
  },
  {
    id: "4",
    title: "Renew APNs certificate",
    subtitle: "APNs certificate expiring",
    impacted: "Devices",
    date: "Jul 15, 2026, 12:09 AM EDT",
    icon: <RefreshCcw size={14} />,
    iconBg: "#fbe8e9",
  },
  {
    id: "5",
    title: "Investigate threat spread across fleet",
    subtitle: "Multiple devices may be affected",
    impacted: "Library Items, Devices",
    date: "Jul 15, 2026, 12:09 AM EDT",
    icon: <WifiOff size={14} />,
    iconBg: "#fbe8e9",
  },
];

/* ─── Insight card (expanded) ───────────────────────────── */

function InsightCard({ onClose }: { onClose: () => void }) {
  return (
    <div
      className="rounded-xl border mb-2 overflow-hidden"
      style={{
        borderColor: "var(--color-blue)",
        borderWidth: 1.5,
        background: "var(--color-bg)",
      }}
    >
      {/* Card header */}
      <div
        className="flex items-start justify-between gap-4 px-5 py-4"
        style={{ borderBottom: "1px solid var(--color-border)" }}
      >
        <div className="flex items-start gap-3 min-w-0">
          {/* Shield icon */}
          <div
            className="flex items-center justify-center rounded-full flex-shrink-0 mt-0.5"
            style={{
              width: 32,
              height: 32,
              background: "var(--color-blue-light)",
              color: "var(--color-blue)",
            }}
          >
            <Shield size={15} />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span
                className="font-medium"
                style={{ fontSize: 14, color: "var(--color-text-primary)" }}
              >
                Configure Vulnerability Response
              </span>
              <span
                className="rounded px-1.5 py-0.5 font-medium"
                style={{
                  fontSize: 11,
                  background: "var(--color-blue-light)",
                  color: "var(--color-blue)",
                }}
              >
                Insights
              </span>
            </div>
            <div
              style={{ fontSize: 13, color: "var(--color-text-muted)", marginTop: 2 }}
            >
              3870 vulnerabilities detected &bull; Jul 15, 2026, 12:09 AM EDT
            </div>
            <div className="flex items-center gap-2 mt-2 flex-wrap">
              <Tag icon="⚡">Endpoint</Tag>
              <Tag icon="🛡">Endpoint Security</Tag>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            className="rounded-lg px-4 font-medium text-white transition-opacity"
            style={{
              height: 32,
              fontSize: 13,
              background: "#7c3aed",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.88")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            Save
          </button>
          <button
            className="rounded-lg px-4 font-medium transition-colors"
            style={{
              height: 32,
              fontSize: 13,
              border: "1px solid var(--color-border-mid)",
              color: "var(--color-text-primary)",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = "var(--color-gray-bg)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "transparent")
            }
          >
            Mark resolve
          </button>
          <button
            onClick={onClose}
            className="flex items-center justify-center rounded-lg transition-colors"
            style={{
              width: 28,
              height: 28,
              color: "var(--color-text-muted)",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = "var(--color-border)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "transparent")
            }
            aria-label="Close"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      {/* Details panel — two columns */}
      <div className="grid grid-cols-5 divide-x divide-[var(--color-border)]">
        {/* Left — Summary / Reason / Resolution */}
        <div
          className="col-span-3 p-5"
          style={{ borderRight: "1px solid var(--color-border)" }}
        >
          <div
            className="rounded-xl p-5 space-y-5"
            style={{
              border: "1.5px solid var(--color-blue)",
              background: "#fafcff",
            }}
          >
            <Section title="Summary">
              3870 vulnerabilities are requiring attention
            </Section>
            <Section title="Reason">
              Vulnerability Response not set up
            </Section>
            <Section title="Resolution">
              <ol className="list-decimal list-inside space-y-1">
                <li>Go to Library Items</li>
                <li>Configure your Vulnerability Management</li>
                <li>Deploy</li>
              </ol>
            </Section>
          </div>
        </div>

        {/* Right — Trigger */}
        <div className="col-span-2 p-5">
          <div
            className="font-medium mb-3"
            style={{ fontSize: 14, color: "var(--color-text-primary)" }}
          >
            Trigger
          </div>
          <div className="flex items-start gap-2">
            <div
              className="flex items-center justify-center rounded-full flex-shrink-0 mt-0.5"
              style={{
                width: 20,
                height: 20,
                background: "var(--color-blue-light)",
                color: "var(--color-blue)",
              }}
            >
              <Info size={11} />
            </div>
            <div>
              <div
                className="font-medium"
                style={{ fontSize: 13, color: "var(--color-text-primary)" }}
              >
                Vulnerability Response
              </div>
              <div
                className="mt-1"
                style={{ fontSize: 13, color: "var(--color-text-secondary)" }}
              >
                You have 3870 vulnerabilities that require attention. Want help
                configuring your Vulnerability Response.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div
        className="font-medium mb-1"
        style={{ fontSize: 14, color: "var(--color-text-primary)" }}
      >
        {title}
      </div>
      <div style={{ fontSize: 13, color: "var(--color-text-secondary)" }}>
        {children}
      </div>
    </div>
  );
}

function Tag({
  icon,
  children,
}: {
  icon?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className="inline-flex items-center gap-1 rounded px-2 py-0.5"
      style={{
        fontSize: 11,
        fontWeight: 500,
        background: "var(--color-gray-bg)",
        color: "var(--color-text-secondary)",
      }}
    >
      {icon && <span>{icon}</span>}
      {children}
    </span>
  );
}

/* ─── Collapsed action row ──────────────────────────────── */

function ActionItem({ row }: { row: ActionRow }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div style={{ borderBottom: "1px solid var(--color-border)" }}>
      <div
        className="flex items-center gap-3 px-4 py-3 cursor-pointer transition-colors"
        style={{ minHeight: 60 }}
        onClick={() => setExpanded(!expanded)}
        onMouseEnter={(e) =>
          (e.currentTarget.style.background = "var(--color-gray-bg)")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.background = "transparent")
        }
      >
        {/* Chevron */}
        <button
          className="flex-shrink-0 transition-transform"
          style={{
            color: "var(--color-text-muted)",
            transform: expanded ? "rotate(90deg)" : "rotate(0deg)",
          }}
          aria-label={expanded ? "Collapse" : "Expand"}
        >
          <ChevronRight size={14} />
        </button>

        {/* Icon */}
        <div
          className="flex items-center justify-center rounded-lg flex-shrink-0"
          style={{
            width: 28,
            height: 28,
            background: row.iconBg,
            color: "#e53e3e",
          }}
        >
          {row.icon}
        </div>

        {/* Title + subtitle */}
        <div className="flex-1 min-w-0">
          <div
            className="font-medium"
            style={{ fontSize: 13, color: "var(--color-text-primary)" }}
          >
            {row.title}
          </div>
          <div style={{ fontSize: 12, color: "var(--color-text-muted)" }}>
            {row.subtitle}
          </div>
        </div>

        {/* Impacted */}
        <div
          className="flex-shrink-0 hidden sm:block"
          style={{
            width: 160,
            fontSize: 13,
            color: "var(--color-text-secondary)",
          }}
        >
          {row.impacted}
        </div>

        {/* Date */}
        <div
          className="flex-shrink-0 hidden md:block"
          style={{
            width: 200,
            fontSize: 13,
            color: "var(--color-text-secondary)",
          }}
        >
          {row.date}
        </div>

        {/* Go to */}
        <button
          className="flex-shrink-0 rounded-lg px-3 font-medium transition-colors"
          style={{
            height: 28,
            fontSize: 12,
            border: "1px solid var(--color-border-mid)",
            color: "var(--color-text-primary)",
          }}
          onClick={(e) => e.stopPropagation()}
          onMouseEnter={(e) =>
            (e.currentTarget.style.background = "var(--color-gray-bg)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.background = "transparent")
          }
        >
          Go to
        </button>
      </div>

      {/* Expanded detail (placeholder) */}
      {expanded && (
        <div
          className="px-16 py-4"
          style={{
            background: "#fafafa",
            borderTop: "1px solid var(--color-border)",
            fontSize: 13,
            color: "var(--color-text-secondary)",
          }}
        >
          <div className="font-medium mb-1" style={{ color: "var(--color-text-primary)" }}>
            Details
          </div>
          <p>{row.subtitle}. Review the impacted {row.impacted.toLowerCase()} and take appropriate action.</p>
          <div className="mt-3 flex gap-2">
            <button
              className="rounded-lg px-3 font-medium text-white text-xs"
              style={{ height: 28, background: "var(--color-blue)" }}
            >
              Investigate
            </button>
            <button
              className="rounded-lg px-3 font-medium text-xs"
              style={{
                height: 28,
                border: "1px solid var(--color-border-mid)",
                color: "var(--color-text-primary)",
              }}
            >
              Mark resolve
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── Main page component ───────────────────────────────── */

type TabType = "Active" | "Resolved";

export default function ActionsPage() {
  const [activeTab, setActiveTab] = useState<TabType>("Active");
  const [showInsight, setShowInsight] = useState(true);

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Page title */}
      <div
        className="px-6 pt-5 pb-3 flex-shrink-0"
        style={{ borderBottom: "1px solid var(--color-border)" }}
      >
        <h1
          className="font-medium"
          style={{ fontSize: 24, color: "var(--color-text-primary)" }}
        >
          Actions
        </h1>
      </div>

      {/* Filter bar */}
      <div
        className="flex items-center gap-3 px-6 py-3 flex-shrink-0"
        style={{ borderBottom: "1px solid var(--color-border)" }}
      >
        {/* Search */}
        <div
          className="flex items-center gap-2 rounded-lg px-3"
          style={{
            width: 240,
            height: 32,
            border: "1px solid var(--color-border-mid)",
            background: "var(--color-bg)",
          }}
        >
          <Search size={13} style={{ color: "var(--color-text-muted)" }} />
          <span style={{ fontSize: 13, color: "var(--color-text-muted)" }}>
            Search
          </span>
        </div>

        {/* Type filter chip */}
        <button
          className="flex items-center gap-1.5 rounded-lg px-3 font-medium transition-colors"
          style={{
            height: 32,
            fontSize: 13,
            border: "1.5px solid var(--color-blue)",
            color: "var(--color-blue)",
            background: "var(--color-blue-light)",
          }}
        >
          Type:
          <span
            className="rounded px-1 text-white font-semibold"
            style={{ fontSize: 11, background: "var(--color-blue)" }}
          >
            All 1+
          </span>
          <ChevronDown size={12} />
        </button>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Active / Resolved tabs */}
        <div
          className="flex items-center rounded-lg overflow-hidden"
          style={{ border: "1px solid var(--color-border-mid)" }}
        >
          {(["Active", "Resolved"] as TabType[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="px-4 font-medium transition-colors"
              style={{
                height: 32,
                fontSize: 13,
                background:
                  activeTab === tab ? "var(--color-gray-bg)" : "var(--color-bg)",
                color:
                  activeTab === tab
                    ? "var(--color-text-primary)"
                    : "var(--color-text-muted)",
                borderRight: tab === "Active" ? "1px solid var(--color-border-mid)" : undefined,
              }}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Table header */}
      <div
        className="flex items-center gap-3 px-4 py-2 flex-shrink-0"
        style={{
          borderBottom: "1px solid var(--color-border)",
          background: "var(--color-gray-bg)",
        }}
      >
        {/* chevron + icon placeholder */}
        <div style={{ width: 14 + 8 + 28 + 12 }} />
        <div
          className="flex-1 font-medium"
          style={{ fontSize: 12, color: "var(--color-text-muted)" }}
        >
          Action
        </div>
        <div
          className="hidden sm:block font-medium"
          style={{ width: 160, fontSize: 12, color: "var(--color-text-muted)" }}
        >
          Impacted
        </div>
        <div
          className="hidden md:block font-medium"
          style={{ width: 200, fontSize: 12, color: "var(--color-text-muted)" }}
        >
          Date
        </div>
        {/* Go to placeholder */}
        <div style={{ width: 54 }} />
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto">
        <div className="px-4 pt-3">
          {/* Insight card (toggleable) */}
          {showInsight && (
            <InsightCard onClose={() => setShowInsight(false)} />
          )}
        </div>

        {/* Action rows */}
        <div>
          {activeTab === "Active"
            ? ACTION_ROWS.map((row) => <ActionItem key={row.id} row={row} />)
            : (
              <div
                className="flex flex-col items-center justify-center py-20"
                style={{ color: "var(--color-text-muted)", fontSize: 14 }}
              >
                <BookOpen size={32} className="mb-3 opacity-30" />
                No resolved actions
              </div>
            )}
        </div>
      </div>
    </div>
  );
}
