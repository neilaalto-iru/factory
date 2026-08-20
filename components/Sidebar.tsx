"use client";

import React, { useState } from "react";
import {
  SidebarTriggerIcon, HomeIcon, NavIcon,
  EndpointSectionIcon, IdentitySectionIcon, ComplianceSectionIcon,
} from "./icons";

// Exact Figma measurements:
// Sidebar width: 232px, bg: #fcfcfc
// Header: h=72, pt=20, pb=16, pl=20, pr=12
// Content: pl=8, pr=8, gap=12
// Menu button: h=36, cornerRadius=4, pl=12, pr=12, pt=8, pb=8, gap=8
// Section header: h=28, pt=4, pb=4, pl=12, pr=12, cornerRadius=4, gap=4
// Groups gap: 16px between groups, 2px within group

const NAV_GROUPS = [
  {
    title: "Endpoint",
    items: [
      { label: "Devices" },
      { label: "Enrollment" },
      { label: "Blueprints" },
      { label: "Library" },
      { label: "Users" },
      { label: "Threats" },
      { label: "Vulnerabilities" },
    ],
  },
  {
    title: "Identity",
    items: [
      { label: "Directory" },
      { label: "Applications" },
      { label: "Authenticators" },
      { label: "Policies" },
      { label: "Activity" },
    ],
  },
  {
    title: "Compliance",
    items: [
      { label: "Actions", active: true },
      { label: "Frameworks" },
      { label: "Artifacts" },
      { label: "Sources" },
      { label: "Trust Center" },
    ],
  },
];

/** Canva brand avatar — rounded square, purple gradient, stylised C mark */
function CanvaAvatar() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="cg" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8B5CF6" />
          <stop offset="1" stopColor="#6D28D9" />
        </linearGradient>
        <clipPath id="cr">
          <rect width="28" height="28" rx="6" />
        </clipPath>
      </defs>
      <rect width="28" height="28" rx="6" fill="url(#cg)" />
      {/* Canva "C" mark — open circle with rounded terminals */}
      <path
        d="M19.5 10.2C17.9 8.8 15.8 8 13.6 8C9.4 8 6 11.4 6 15.6C6 19.8 9.4 23 13.6 23C15.8 23 17.9 22.2 19.5 20.8"
        stroke="white"
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

function SectionGroupIcon({ title, color }: { title: string; color: string }) {
  if (title === "Endpoint") return <EndpointSectionIcon color={color} size={16} />;
  if (title === "Identity") return <IdentitySectionIcon color={color} size={16} />;
  return <ComplianceSectionIcon color={color} size={16} />;
}

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      style={{
        width: collapsed ? 52 : 232,
        minWidth: collapsed ? 52 : 232,
        background: "#fcfcfc",
        borderRight: "1px solid #f1f1f1",
        display: "flex",
        flexDirection: "column",
        flexShrink: 0,
        transition: "width 200ms ease, min-width 200ms ease",
        overflow: "hidden",
      }}
    >
      {/* Header — pt:20 pb:16 pl:20 pr:12 */}
      <div
        style={{
          height: 72,
          paddingTop: 20,
          paddingBottom: 16,
          paddingLeft: 20,
          paddingRight: 12,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "1px solid #f1f1f1",
          flexShrink: 0,
        }}
      >
        {!collapsed && (
          /* Real Iru illustrated lockup — exported from Figma, 95×36 */
          <img
            src="/icons/iru-lockup.svg"
            alt="iru"
            style={{ height: 36, width: "auto", display: "block", flexShrink: 0 }}
          />
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          style={{
            width: 36,
            height: 36,
            padding: 8,
            borderRadius: 4,
            background: "#fcfcfc",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            marginLeft: collapsed ? "auto" : 0,
            marginRight: collapsed ? "auto" : 0,
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "#f1f1f1")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "#fcfcfc")}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <SidebarTriggerIcon color="#757575" />
        </button>
      </div>

      {/* Content — pl:8 pr:8, gap:12 between sections */}
      <div style={{ flex: 1, overflowY: "auto", paddingLeft: 8, paddingRight: 8, paddingTop: 8 }}>
        {/* Home button */}
        <MenuButton label="Home" icon={<HomeIcon color="#757575" />} collapsed={collapsed} />

        {/* Nav groups — gap:16 between, gap:2 within */}
        {NAV_GROUPS.map((group, gi) => (
          <div key={group.title} style={{ marginTop: gi === 0 ? 12 : 16 }}>
            {/* Section header — pt:4 pb:4 pl:12 pr:12 h:28 cornerRadius:4 */}
            <div
              style={{
                height: 28,
                paddingTop: 4,
                paddingBottom: 4,
                paddingLeft: 12,
                paddingRight: 12,
                borderRadius: 4,
                display: "flex",
                alignItems: "center",
                gap: 8,
                justifyContent: collapsed ? "center" : "flex-start",
              }}
            >
              <SectionGroupIcon title={group.title} color="#474747" />
              {!collapsed && (
                <span style={{ fontSize: 14, fontWeight: 500, color: "#1a1a1a", letterSpacing: "-0.2px" }}>
                  {group.title}
                </span>
              )}
            </div>

            {/* Items — gap:2 */}
            <div style={{ display: "flex", flexDirection: "column", gap: 2, marginTop: 2 }}>
              {group.items.map((item) => (
                <MenuButton
                  key={item.label}
                  label={item.label}
                  icon={<NavIcon name={item.label} color={item.active ? "#136dec" : "#757575"} />}
                  active={item.active}
                  collapsed={collapsed}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div
        style={{
          borderTop: "1px solid #f1f1f1",
          padding: "12px 8px",
          flexShrink: 0,
        }}
      >
        <button
          style={{
            width: "100%",
            padding: "8px 12px",
            borderRadius: 4,
            border: "none",
            background: "transparent",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 8,
            textAlign: "left",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "#f1f1f1")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
        >
          {/* Canva org avatar — purple rounded square with Canva "C" mark */}
          <div style={{ flexShrink: 0 }}>
            <CanvaAvatar />
          </div>
          {!collapsed && (
            <div style={{ overflow: "hidden" }}>
              <div style={{ fontSize: 14, fontWeight: 500, color: "#111111", lineHeight: "20px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                Canva
              </div>
              <div style={{ fontSize: 12, color: "#757575", lineHeight: "16px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                davidfreeman@org.com
              </div>
            </div>
          )}
        </button>
      </div>
    </aside>
  );
}

// Menu button — h:36, cornerRadius:4, pl:12 pr:12 pt:8 pb:8, gap:8
function MenuButton({
  icon,
  label,
  active,
  collapsed,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  collapsed?: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      style={{
        width: "100%",
        height: 36,
        paddingTop: 8,
        paddingBottom: 8,
        paddingLeft: collapsed ? 0 : 12,
        paddingRight: collapsed ? 0 : 12,
        borderRadius: 4,
        border: "none",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        gap: 8,
        justifyContent: collapsed ? "center" : "flex-start",
        background: active
          ? "#e7eefd"
          : hovered
          ? "#f1f1f1"
          : "transparent",
        color: active ? "#136dec" : "#474747",
        fontSize: 14,
        fontWeight: active ? 500 : 400,
        transition: "background 100ms",
        textAlign: "left",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      title={collapsed ? label : undefined}
    >
      {icon}
      {!collapsed && <span style={{ flex: 1 }}>{label}</span>}
    </button>
  );
}


