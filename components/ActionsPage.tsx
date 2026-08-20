"use client";

import React, { useState } from "react";
import {
  ActionRowAvatar,

  TriggerInfoIcon,
  ChevronRightIcon,
  ChevronDownIcon,
  SearchIcon,
  CloseIcon,
} from "./icons";

function InsightAvatarIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="56" height="56" rx="28" fill="#E7EEFD"/>
      <path d="M28 14L38 19V28C38 34.1 33.5 39.7 28 41C22.5 39.7 18 34.1 18 28V19L28 14Z" fill="#136dec" opacity="0.18"/>
      <path fillRule="evenodd" clipRule="evenodd" d="M28 14L38 19V28C38 34.1 33.5 39.7 28 41C22.5 39.7 18 34.1 18 28V19L28 14ZM28 16.4L20 20.8V28C20 33.2 23.6 38 28 39.3C32.4 38 36 33.2 36 28V20.8L28 16.4Z" fill="#136dec"/>
      <circle cx="28" cy="27" r="3.5" fill="#136dec"/>
      <rect x="26.5" y="32" width="3" height="4" rx="1.5" fill="#136dec"/>
    </svg>
  );
}

// ─── Exact Figma measurements ─────────────────────────────────────────────────
//
// Main content: pt=24 pb=24 (gap=24 between title and table)
// Filter bar: pt=24 pb=24 pl=24 pr=24, total h=76 (content h=28)
// Table header: h=36, bg=#ffffff, border-bottom: #e2e2e2
// Column widths (total 1208): chevron=52 | action=676 | impacted=180 | date=200 | goto=100
// Header cells: action pl=24 pr=24 pt=8 pb=8; impacted/date pl=16 pr=16; goto pl=24 pr=24
// Header text: Untitled Sans 500 14px #474747
//
// Collapsed row: h=64, border-bottom: #e1e1e1
//   Chevron col: pl=24 pt=16 pb=16
//   Action col: pl=24 pr=16 pt=16 pb=16 gap=8
//     Avatar: 40×40 circle bg=#fbe8e9
//     Title: 500 14px #111111
//     Description: 400 14px #808080
//   Impacted col: pl=16 pr=16 text: 400 14px #111111
//   Date col: pl=16 pr=16 text: 400 12px #070707
//   Go to col: pl=24 pr=24 — button 52×28 cornerRadius=4 stroke=#c6c6c6 text: 500 14px #111111
//
// Expanded row: pt=24 pb=24 pl=24 pr=24 gap=20 bg=#fcfcfc stroke=#e2e2e2
//   Header card: p=20 cornerRadius=8 bg=#ffffff stroke=#e2e2e2 gap=12
//   Details two-col gap=20:
//     Left 740px: p=20 cornerRadius=8 stroke=#136dec gap=16
//       Section: label 500 14px #111111 + value 400 14px #474747 gap=8
//     Right 400px: p=20 cornerRadius=8 bg=#ffffff stroke=#e2e2e2 gap=12
//       Trigger label: 500 14px #111111
//       Info row: severity circle 24×24 bg=#f1f1f1 + name 500 12px #111111 + desc 400 12px #474747

const COL = {
  chevron: 52,
  action: 676,
  impacted: 180,
  date: 200,
  goto: 100,
};

interface ActionRow {
  id: string;
  title: string;
  subtitle: string;
  impacted: string;
  date: string;
  iconBg?: string;
  iconColor?: string;
}

const ACTION_ROWS: ActionRow[] = [
  {
    id: "1",
    title: "Contain newly detected critical threat",
    subtitle: "New critical threat detected",
    impacted: "Devices",
    date: "Jul 15, 2026, 12:09 AM EDT",
    iconBg: "#FCE9EA",
    iconColor: "#B21A21",
  },
  {
    id: "2",
    title: "Renew Apple Business Manager token",
    subtitle: "ABM (VPP or ADE) token expiring",
    impacted: "Devices",
    date: "Jul 15, 2026, 12:09 AM EDT",
    iconBg: "#FCE9EA",
    iconColor: "#B21A21",
  },
  {
    id: "3",
    title: "Reconnect Android Enterprise",
    subtitle: "Android Enterprise binding lost",
    impacted: "Devices, User",
    date: "Jul 15, 2026, 12:09 AM EDT",
    iconBg: "#FCE9EA",
    iconColor: "#B21A21",
  },
  {
    id: "4",
    title: "Renew APNs certificate",
    subtitle: "APNs certificate expiring",
    impacted: "Devices",
    date: "Jul 15, 2026, 12:09 AM EDT",
    iconBg: "#FCE9EA",
    iconColor: "#B21A21",
  },
  {
    id: "5",
    title: "Investigate threat spread across fleet",
    subtitle: "Multiple devices may be affected",
    impacted: "Library Items, Devices",
    date: "Jul 15, 2026, 12:09 AM EDT",
    iconBg: "#FCE9EA",
    iconColor: "#B21A21",
  },
];

// ─── Insight card (expanded) ──────────────────────────────────────────────────
function InsightCard({ onClose }: { onClose: () => void }) {
  return (
    // Outer: bg=#fcfcfc, only top/bottom borders (like a table row), pt=24 pb=24 pl=24 pr=24 gap=20
    <div
      style={{
        background: "#fcfcfc",
        borderTop: "1px solid #e2e2e2",
        borderBottom: "1px solid #e2e2e2",
        padding: 24,
        display: "flex",
        flexDirection: "column",
        gap: 20,
      }}
    >
      {/* Header card: bg=#ffffff, stroke=#e2e2e2, cornerRadius=8, p=20, gap=12 */}
      <div
        style={{
          background: "#ffffff",
          border: "1px solid #e2e2e2",
          borderRadius: 8,
          padding: 20,
          display: "flex",
          alignItems: "flex-start",
          gap: 12,
        }}
      >
        {/* Avatar 56×56 */}
        <div style={{ flexShrink: 0 }}>
          <InsightAvatarIcon />
        </div>

        {/* Title + meta */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <span style={{ fontSize: 14, fontWeight: 500, color: "#111111" }}>
              Configure Vulnerability Response
            </span>
            {/* Insights badge */}
            <span
              style={{
                fontSize: 11,
                fontWeight: 500,
                color: "#136dec",
                background: "#e7eefd",
                borderRadius: 4,
                paddingLeft: 6,
                paddingRight: 6,
                paddingTop: 2,
                paddingBottom: 2,
                lineHeight: "16px",
              }}
            >
              Insights
            </span>
          </div>
          <div style={{ fontSize: 13, color: "#808080", marginTop: 2, lineHeight: "20px" }}>
            3870 vulnerabilities detected &bull; Jul 15, 2026, 12:09 AM EDT
          </div>
          {/* Tags */}
          <div style={{ display: "flex", gap: 6, marginTop: 8, flexWrap: "wrap" }}>
            <Tag>⚡ Endpoint</Tag>
            <Tag>🛡 Endpoint Security</Tag>
          </div>
        </div>

        {/* Action buttons — right aligned */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
          <button
            style={{
              height: 32,
              paddingLeft: 16,
              paddingRight: 16,
              borderRadius: 6,
              border: "none",
              background: "#7c3aed",
              color: "#ffffff",
              fontSize: 13,
              fontWeight: 500,
              cursor: "pointer",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.88")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            Save
          </button>
          <button
            style={{
              height: 32,
              paddingLeft: 16,
              paddingRight: 16,
              borderRadius: 6,
              border: "1px solid #e5e5e5",
              background: "transparent",
              color: "#111111",
              fontSize: 13,
              fontWeight: 500,
              cursor: "pointer",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#f2f2f2")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
          >
            Mark resolve
          </button>
          <button
            onClick={onClose}
            style={{
              width: 28,
              height: 28,
              borderRadius: 4,
              border: "none",
              background: "transparent",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#f2f2f2")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
            aria-label="Close"
          >
            <CloseIcon color="#757575" />
          </button>
        </div>
      </div>

      {/* Details two-col — gap=20 */}
      <div style={{ display: "flex", gap: 20 }}>
        {/* Left 740px — p=20, cornerRadius=8, stroke=#136dec, gap=16 */}
        <div
          style={{
            width: 740,
            flexShrink: 0,
            border: "1.5px solid #136dec",
            borderRadius: 8,
            padding: 20,
            display: "flex",
            flexDirection: "column",
            gap: 16,
            background: "#ffffff",
          }}
        >
          <DetailSection label="Summary">
            3870 vulnerabilities are requiring attention
          </DetailSection>
          <DetailSection label="Reason">
            Vulnerability Response not set up
          </DetailSection>
          <DetailSection label="Resolution">
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <span>1. Go to Library Items</span>
              <span>2. Configure your Vulnerability Management</span>
              <span>3. Deploy</span>
            </div>
          </DetailSection>
        </div>

        {/* Right 400px — p=20, cornerRadius=8, bg=#ffffff, stroke=#e2e2e2, gap=12 */}
        <div
          style={{
            flex: 1,
            border: "1px solid #e2e2e2",
            borderRadius: 8,
            padding: 20,
            background: "#ffffff",
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          <span style={{ fontSize: 14, fontWeight: 500, color: "#111111" }}>Trigger</span>
          <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
            {/* Severity circle 24×24 bg=#f1f1f1 */}
            <div style={{ flexShrink: 0 }}>
              <TriggerInfoIcon />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {/* name: 500 12px #111111 */}
              <span style={{ fontSize: 12, fontWeight: 500, color: "#111111", lineHeight: "16px" }}>
                Vulnerability Response
              </span>
              {/* description: 400 12px #474747 */}
              <span style={{ fontSize: 12, fontWeight: 400, color: "#474747", lineHeight: "20px" }}>
                You have 3870 vulnerabilities that require attention. Want help
                configuring your Vulnerability Response.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DetailSection({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <span style={{ fontSize: 14, fontWeight: 500, color: "#111111", lineHeight: "20px" }}>
        {label}
      </span>
      <span style={{ fontSize: 14, fontWeight: 400, color: "#474747", lineHeight: "20px" }}>
        {children}
      </span>
    </div>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span
      style={{
        fontSize: 11,
        fontWeight: 500,
        color: "#474747",
        background: "#f2f2f2",
        borderRadius: 4,
        paddingLeft: 8,
        paddingRight: 8,
        paddingTop: 3,
        paddingBottom: 3,
        lineHeight: "16px",
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
      }}
    >
      {children}
    </span>
  );
}

// ─── Collapsed action row ─────────────────────────────────────────────────────
// Row: h=64, border-bottom: #e1e1e1
// Chevron col: 52px, pl=24, pt=16, pb=16
// Action col: 676px, pl=24, pr=16, pt=16, pb=16, gap=8
// Impacted col: 180px, pl=16, pr=16, 400 14px #111111
// Date col: 200px, pl=16, pr=16, 400 12px #070707
// Go to col: 100px, pl=24, pr=24, button 52×28 cornerRadius=4 stroke=#c6c6c6
function CollapsedRow({ row }: { row: ActionRow }) {
  const [expanded, setExpanded] = useState(false);
  const [hovered, setHovered] = useState(false);

  return (
    <>
      {/* Main row */}
      <div
        style={{
          display: "flex",
          borderBottom: "1px solid #e1e1e1",
          background: hovered ? "#fafafa" : "#ffffff",
          cursor: "pointer",
          transition: "background 100ms",
        }}
        onClick={() => setExpanded(!expanded)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Chevron col — 52px, pl=24, pt=16, pb=16 */}
        <div
          style={{
            width: COL.chevron,
            minWidth: COL.chevron,
            paddingLeft: 24,
            paddingTop: 16,
            paddingBottom: 16,
            display: "flex",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: expanded ? "rotate(90deg)" : "rotate(0deg)",
              transition: "transform 150ms",
            }}
          >
            <ChevronRightIcon color="#757575" size={16} />
          </div>
        </div>

        {/* Action col — 676px, pl=24, pr=16, pt=16, pb=16, gap=8 */}
        <div
          style={{
            width: COL.action,
            minWidth: COL.action,
            paddingLeft: 24,
            paddingRight: 16,
            paddingTop: 16,
            paddingBottom: 16,
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          {/* Avatar 40×40 circle */}
          <div style={{ flexShrink: 0 }}>
            <ActionRowAvatar bg={row.iconBg} iconColor={row.iconColor} />
          </div>
          {/* Text wrapper */}
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            <span style={{ fontSize: 14, fontWeight: 500, color: "#111111", lineHeight: "20px", whiteSpace: "nowrap" }}>
              {row.title}
            </span>
            <span style={{ fontSize: 14, fontWeight: 400, color: "#808080", lineHeight: "20px", whiteSpace: "nowrap" }}>
              {row.subtitle}
            </span>
          </div>
        </div>

        {/* Impacted col — 180px, pl=16, pr=16 */}
        <div
          style={{
            width: COL.impacted,
            minWidth: COL.impacted,
            paddingLeft: 16,
            paddingRight: 16,
            paddingTop: 16,
            paddingBottom: 16,
            display: "flex",
            alignItems: "center",
          }}
        >
          <span style={{ fontSize: 14, fontWeight: 400, color: "#111111", lineHeight: "20px" }}>
            {row.impacted}
          </span>
        </div>

        {/* Date col — 200px, pl=16, pr=16 */}
        <div
          style={{
            width: COL.date,
            minWidth: COL.date,
            paddingLeft: 16,
            paddingRight: 16,
            paddingTop: 16,
            paddingBottom: 16,
            display: "flex",
            alignItems: "center",
          }}
        >
          <span style={{ fontSize: 12, fontWeight: 400, color: "#070707", lineHeight: "16px" }}>
            {row.date}
          </span>
        </div>

        {/* Go to col — 100px, pl=24, pr=24 */}
        <div
          style={{
            width: COL.goto,
            minWidth: COL.goto,
            paddingLeft: 24,
            paddingRight: 24,
            paddingTop: 16,
            paddingBottom: 16,
            display: "flex",
            alignItems: "center",
          }}
        >
          {/* Button: 52×28, cornerRadius=4, stroke=#c6c6c6, text 500 14px #111111 */}
          <button
            style={{
              width: 52,
              height: 28,
              paddingTop: 4,
              paddingBottom: 4,
              paddingLeft: 8,
              paddingRight: 8,
              borderRadius: 4,
              border: "1px solid #c6c6c6",
              background: "transparent",
              color: "#111111",
              fontSize: 14, letterSpacing: "-0.2px",
              fontWeight: 500,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              whiteSpace: "nowrap",
            }}
            onClick={(e) => e.stopPropagation()}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#f2f2f2")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
          >
            Go to
          </button>
        </div>
      </div>

      {/* Expanded detail panel */}
      {expanded && (
        <div
          style={{
            borderBottom: "1px solid #e1e1e1",
            background: "#fafafa",
            paddingTop: 16,
            paddingBottom: 16,
            paddingLeft: COL.chevron + COL.action * 0.1,
            paddingRight: 24,
          }}
        >
          <div style={{ fontSize: 13, color: "#474747", lineHeight: "20px" }}>
            <div style={{ fontWeight: 500, color: "#111111", marginBottom: 4 }}>Details</div>
            <p style={{ margin: 0 }}>
              {row.subtitle}. Review the impacted{" "}
              <strong>{row.impacted.toLowerCase()}</strong> and take appropriate action.
            </p>
            <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
              <button
                style={{
                  height: 28,
                  paddingLeft: 12,
                  paddingRight: 12,
                  borderRadius: 4,
                  border: "none",
                  background: "#136dec",
                  color: "#ffffff",
                  fontSize: 12,
                  fontWeight: 500,
                  cursor: "pointer",
                }}
              >
                Investigate
              </button>
              <button
                style={{
                  height: 28,
                  paddingLeft: 12,
                  paddingRight: 12,
                  borderRadius: 4,
                  border: "1px solid #c6c6c6",
                  background: "transparent",
                  color: "#111111",
                  fontSize: 12,
                  fontWeight: 500,
                  cursor: "pointer",
                }}
              >
                Mark resolve
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
type Tab = "Active" | "Resolved";

export default function ActionsPage() {
  const [tab, setTab] = useState<Tab>("Active");
  const [showInsight, setShowInsight] = useState(true);

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", overflow: "hidden" }}>

      {/* Page title — from Figma: Page Headers 1208×36. pt=24, no bottom pad (filter bar provides its own top spacing) */}
      <div
        style={{
          paddingTop: 24,
          paddingBottom: 0,
          paddingLeft: 24,
          paddingRight: 24,
          flexShrink: 0,
        }}
      >
        <h1 style={{ margin: 0, fontSize: 24, fontWeight: 500, color: "#111111", lineHeight: "36px" }}>
          Actions
        </h1>
      </div>

      {/* Filter bar — from Figma: pt=24 pb=24 pl=24 pr=24, content h=28, total=76 */}
      <div
        style={{
          paddingTop: 24,
          paddingBottom: 24,
          paddingLeft: 24,
          paddingRight: 24,
          flexShrink: 0,
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        {/* Search input — Universal Search 232×28 */}
        <div
          style={{
            width: 232,
            height: 28,
            display: "flex",
            alignItems: "center",
            gap: 6,
            paddingLeft: 10,
            paddingRight: 10,
            borderRadius: 6,
            border: "1px solid #e5e5e5",
            background: "#ffffff",
          }}
        >
          <SearchIcon color="#9a9a9a" />
          <span style={{ fontSize: 13, color: "#9a9a9a", flex: 1 }}>Search</span>
        </div>

        {/* Type chip — from Figma: stroke=#136dec, bg=#e7eefd, h=28 */}
        <button
          style={{
            height: 28,
            paddingLeft: 10,
            paddingRight: 10,
            borderRadius: 6,
            border: "1.5px solid #136dec",
            background: "#e7eefd",
            color: "#136dec",
            fontSize: 13,
            fontWeight: 500,
            display: "flex",
            alignItems: "center",
            gap: 6,
            cursor: "pointer",
          }}
        >
          Type:
          <span
            style={{
              background: "#136dec",
              color: "#ffffff",
              borderRadius: 9999,
              paddingLeft: 6,
              paddingRight: 6,
              fontSize: 11,
              fontWeight: 600,
              lineHeight: "18px",
            }}
          >
            All 1+
          </span>
          <ChevronDownIcon color="#136dec" size={12} />
        </button>

        <div style={{ flex: 1 }} />

        {/* Active / Resolved — from Figma: Segmented Nav trigger h=24 cornerRadius=2 */}
        <div
          style={{
            display: "flex",
            border: "1px solid #e5e5e5",
            borderRadius: 4,
            overflow: "hidden",
          }}
        >
          {(["Active", "Resolved"] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                height: 28,
                paddingLeft: 12,
                paddingRight: 12,
                border: "none",
                borderRight: t === "Active" ? "1px solid #e5e5e5" : "none",
                background: tab === t ? "#f2f2f2" : "#ffffff",
                color: tab === t ? "#111111" : "#757575",
                fontSize: 13,
                fontWeight: tab === t ? 500 : 400,
                cursor: "pointer",
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div style={{ flex: 1, overflowY: "auto" }}>

        {/* Table header — h=36, bg=#ffffff, border-top and border-bottom: #e2e2e2 */}
        <div
          style={{
            display: "flex",
            height: 36,
            background: "#ffffff",
            borderTop: "1px solid #e2e2e2",
            borderBottom: "1px solid #e2e2e2",
            position: "sticky",
            top: 0,
            zIndex: 1,
          }}
        >
          {/* Chevron col — same width, just spacer */}
          <div style={{ width: COL.chevron, minWidth: COL.chevron, borderRight: "1px solid #e2e2e2" }} />

          {/* Action — pl=24 pr=24 pt=8 pb=8 */}
          <div
            style={{
              flex: 1,
              paddingLeft: 24,
              paddingRight: 24,
              paddingTop: 8,
              paddingBottom: 8,
              display: "flex",
              alignItems: "center",
              borderRight: "1px solid #e2e2e2",
            }}
          >
            <span style={{ fontSize: 14, fontWeight: 500, color: "#474747" }}>Action</span>
          </div>

          {/* Impacted — pl=16 pr=16 */}
          <div
            style={{
              width: COL.impacted,
              minWidth: COL.impacted,
              paddingLeft: 16,
              paddingRight: 16,
              paddingTop: 8,
              paddingBottom: 8,
              display: "flex",
              alignItems: "center",
              borderRight: "1px solid #e2e2e2",
            }}
          >
            <span style={{ fontSize: 14, fontWeight: 500, color: "#474747" }}>Impacted</span>
          </div>

          {/* Date — pl=16 pr=16 */}
          <div
            style={{
              width: COL.date,
              minWidth: COL.date,
              paddingLeft: 16,
              paddingRight: 16,
              paddingTop: 8,
              paddingBottom: 8,
              display: "flex",
              alignItems: "center",
              borderRight: "1px solid #e2e2e2",
            }}
          >
            <span style={{ fontSize: 14, fontWeight: 500, color: "#474747" }}>Date</span>
          </div>

          {/* Go to spacer */}
          <div style={{ width: COL.goto, minWidth: COL.goto }} />
        </div>

        {/* Insight card */}
        {tab === "Active" && showInsight && (
          <InsightCard onClose={() => setShowInsight(false)} />
        )}

        {/* Data rows */}
        {tab === "Active" ? (
          ACTION_ROWS.map((row) => <CollapsedRow key={row.id} row={row} />)
        ) : (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              paddingTop: 80,
              paddingBottom: 80,
              color: "#9a9a9a",
              fontSize: 14, letterSpacing: "-0.2px",
            }}
          >
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" style={{ marginBottom: 12, opacity: 0.3 }}>
              <path d="M6 4h20v24H6zM10 10h12M10 15h12M10 20h8" stroke="#474747" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            No resolved actions
          </div>
        )}
      </div>
    </div>
  );
}
