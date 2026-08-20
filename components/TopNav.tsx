"use client";

import React from "react";
import { GridIcon, SearchIcon, BellIcon, PlusIcon, MessageIcon, SparkleIcon } from "./icons";

// Exact from Figma: topbar h=52, buttons h=28, p=4 top/bottom, p=8 left/right, cornerRadius=4

export default function TopNav() {
  return (
    <header
      style={{
        height: 52,
        background: "#ffffff",
        borderBottom: "1px solid #f1f1f1",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        paddingLeft: 16,
        paddingRight: 16,
        flexShrink: 0,
      }}
    >
      {/* Left: grid icon + search */}
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <NavIconButton aria-label="Apps">
          <GridIcon color="#474747" />
        </NavIconButton>

        {/* Search bar — from Figma: Universal Search 232×28 */}
        <div
          style={{
            width: 280,
            height: 28,
            display: "flex",
            alignItems: "center",
            gap: 6,
            paddingLeft: 10,
            paddingRight: 10,
            borderRadius: 6,
            border: "1px solid #e5e5e5",
            background: "#f7f7f7",
            cursor: "text",
          }}
        >
          <SearchIcon color="#9a9a9a" />
          <span style={{ fontSize: 13, color: "#9a9a9a", flex: 1, userSelect: "none" }}>
            Search or ask Iru AI
          </span>
          <kbd
            style={{
              fontSize: 11,
              color: "#9a9a9a",
              fontFamily: "'Fira Sans', monospace",
              background: "#ffffff",
              border: "1px solid #e5e5e5",
              borderRadius: 3,
              padding: "0 4px",
              lineHeight: "16px",
            }}
          >
            ⌘K
          </kbd>
        </div>
      </div>

      {/* Right: alerts, plus, message, Iru AI */}
      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
        {/* Alert bell — from Figma: Critical Alerts button 52×28, badge #fbe8e9 stroke #b21920 */}
        <div style={{ position: "relative" }}>
          <NavIconButton aria-label="Alerts — 7 unread">
            <BellIcon color="#474747" />
          </NavIconButton>
          <div
            style={{
              position: "absolute",
              top: 2,
              right: 2,
              width: 16,
              height: 16,
              borderRadius: 9999,
              background: "#ef4444",
              border: "1.5px solid #ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 9,
              fontWeight: 600,
              color: "white",
              lineHeight: 1,
              pointerEvents: "none",
            }}
          >
            7
          </div>
        </div>

        <NavIconButton aria-label="New">
          <PlusIcon color="#474747" />
        </NavIconButton>

        <NavIconButton aria-label="Messages">
          <MessageIcon color="#474747" />
        </NavIconButton>

        {/* Iru AI — from Figma: Button 73×28, stroke #136dec, text #136dec */}
        <button
          style={{
            height: 28,
            paddingTop: 4,
            paddingBottom: 4,
            paddingLeft: 8,
            paddingRight: 8,
            borderRadius: 4,
            border: "1px solid #136dec",
            background: "transparent",
            color: "#136dec",
            fontSize: 14, letterSpacing: "-0.2px",
            fontWeight: 500,
            display: "flex",
            alignItems: "center",
            gap: 4,
            cursor: "pointer",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "#e7eefd")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
        >
          <SparkleIcon color="#136dec" />
          Iru AI
        </button>
      </div>
    </header>
  );
}

function NavIconButton({ children, "aria-label": label }: { children: React.ReactNode; "aria-label": string }) {
  return (
    <button
      style={{
        width: 28,
        height: 28,
        padding: 4,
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
      aria-label={label}
    >
      {children}
    </button>
  );
}
