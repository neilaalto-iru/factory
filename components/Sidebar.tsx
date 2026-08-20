"use client";

import React, { useState } from "react";
import { SidebarTriggerIcon, HomeIcon } from "./icons";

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

// Minimal inline icon SVGs sized exactly 16×16 at the stroke weight Figma uses (1.75px)
function NavIcon({ name, color }: { name: string; color: string }) {
  const paths: Record<string, string> = {
    Home: "M2 7L8 2L14 7V14H10V10H6V14H2V7Z",
    Devices: "M3 3h10v8H3zM6 11h4v2H6z",
    Enrollment: "M8 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM2 14c0-3.3 2.7-6 6-6s6 2.7 6 6",
    Blueprints: "M3 2h10v12H3zM5 5h6M5 8h6M5 11h4",
    Library: "M4 2h2v12H4zM7 2h1l3 12h-1zM13 2h-1v12h1",
    Users: "M5 7a2 2 0 1 1 4 0 2 2 0 0 1-4 0zM1 14c0-2.8 2.2-5 5-5h4c2.8 0 5 2.2 5 5",
    Threats: "M8 1.5L14 5v5c0 3-2.5 5.8-6 6.5C2.5 15.8 0 13 0 10V5l8-3.5z",
    Vulnerabilities: "M8 2v7M8 11.5v1",
    Directory: "M2 4h12v1H2zM2 7h12v1H2zM2 10h8v1H2z",
    Applications: "M2 2h5v5H2zM9 2h5v5H9zM2 9h5v5H2zM9 9h5v5H9z",
    Authenticators: "M8 2a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM5 11l-3 3M8 12v2",
    Policies: "M3 2h10l1 9-4 3-4-3-3-9zM6 7l2 2 4-4",
    Activity: "M1 9h3l2-6 2 10 2-6 2 4 3-4h1",
    Actions: "M13 3L6 10.5 3 7.5 1.5 9 6 13.5 14.5 4.5z",
    Frameworks: "M2 2h12v3H2zM2 6.5h12v3H2zM2 11h12v3H2z",
    Artifacts: "M8 1l6 3.5v7L8 15l-6-3.5v-7z",
    Sources: "M8 2c-3.3 0-6 2.7-6 6h2L1.5 12.5M8 14c3.3 0 6-2.7 6-6h-2l2.5-4.5",
    "Trust Center": "M8 1.5L14 5v5c0 3-2.5 5.8-6 6.5C2.5 15.8 0 13 0 10V5l8-3.5zM5.5 8l2 2 3-3",
  };
  const d = paths[name] || paths.Home;
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d={d} stroke={color} strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  );
}

function SectionGroupIcon({ title, color }: { title: string; color: string }) {
  if (title === "Endpoint") {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <rect x="2" y="3" width="12" height="8" rx="1.5" stroke={color} strokeWidth="1.25"/>
        <path d="M5 13h6M8 11v2" stroke={color} strokeWidth="1.25" strokeLinecap="round"/>
      </svg>
    );
  }
  if (title === "Identity") {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <circle cx="8" cy="6" r="3" stroke={color} strokeWidth="1.25"/>
        <path d="M2 14c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke={color} strokeWidth="1.25" strokeLinecap="round"/>
      </svg>
    );
  }
  // Compliance
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M8 1.5L14 5v5c0 3-2.5 5.8-6 6.5C2.5 15.8 0 13 0 10V5l8-3.5z" stroke={color} strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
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
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <IruMarkIcon />
            <span style={{ fontSize: 18, fontWeight: 600, color: "#111111", letterSpacing: "-0.3px", lineHeight: 1 }}>
              iru
            </span>
          </div>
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
                <span style={{ fontSize: 14, fontWeight: 500, color: "#1a1a1a" }}>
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
          {/* Avatar */}
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 6,
              background: "#7c3aed",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontSize: 11,
              fontWeight: 600,
              flexShrink: 0,
            }}
          >
            C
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

function IruMarkIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" rx="5" fill="#0F1117"/>
      <path d="M12 4L18 7.5V12C18 15.1 15.8 18.1 12 19C8.2 18.1 6 15.1 6 12V7.5L12 4Z" fill="white" opacity="0.85"/>
      <circle cx="12" cy="12" r="2" fill="#0F1117"/>
    </svg>
  );
}
