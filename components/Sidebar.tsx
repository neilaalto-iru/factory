"use client";

import React, { useState } from "react";
import {
  Home,
  Monitor,
  UserPlus,
  Map,
  BookOpen,
  Users,
  ShieldAlert,
  Bug,
  FolderOpen,
  AppWindow,
  KeyRound,
  FileText,
  Activity,
  Zap,
  Layers,
  Package,
  Database,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

interface NavItem {
  label: string;
  icon: React.ReactNode;
  active?: boolean;
  href?: string;
}

interface NavGroup {
  title: string;
  icon: React.ReactNode;
  items: NavItem[];
}

const navGroups: NavGroup[] = [
  {
    title: "Endpoint",
    icon: <Monitor size={14} />,
    items: [
      { label: "Devices", icon: <Monitor size={14} /> },
      { label: "Enrollment", icon: <UserPlus size={14} /> },
      { label: "Blueprints", icon: <Map size={14} /> },
      { label: "Library", icon: <BookOpen size={14} /> },
      { label: "Users", icon: <Users size={14} /> },
      { label: "Threats", icon: <ShieldAlert size={14} /> },
      { label: "Vulnerabilities", icon: <Bug size={14} /> },
    ],
  },
  {
    title: "Identity",
    icon: <FolderOpen size={14} />,
    items: [
      { label: "Directory", icon: <FolderOpen size={14} /> },
      { label: "Applications", icon: <AppWindow size={14} /> },
      { label: "Authenticators", icon: <KeyRound size={14} /> },
      { label: "Policies", icon: <FileText size={14} /> },
      { label: "Activity", icon: <Activity size={14} /> },
    ],
  },
  {
    title: "Compliance",
    icon: <ShieldCheck size={14} />,
    items: [
      { label: "Actions", icon: <Zap size={14} />, active: true },
      { label: "Frameworks", icon: <Layers size={14} /> },
      { label: "Artifacts", icon: <Package size={14} /> },
      { label: "Sources", icon: <Database size={14} /> },
      { label: "Trust Center", icon: <ShieldCheck size={14} /> },
    ],
  },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className="flex flex-col flex-shrink-0 border-r transition-all duration-200"
      style={{
        width: collapsed ? 52 : 232,
        background: "var(--color-sidebar)",
        borderColor: "var(--color-border)",
      }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-4 flex-shrink-0"
        style={{ height: 72, borderBottom: "1px solid var(--color-border)" }}
      >
        {!collapsed && (
          <div className="flex items-center gap-2">
            {/* Iru logo mark */}
            <div
              className="flex items-center justify-center rounded-lg font-semibold text-white text-sm"
              style={{
                width: 28,
                height: 28,
                background: "linear-gradient(135deg, #136dec 0%, #09368f 100%)",
              }}
            >
              i
            </div>
            <span
              className="font-semibold"
              style={{ fontSize: 16, color: "var(--color-text-primary)" }}
            >
              iru
            </span>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="flex items-center justify-center rounded transition-colors"
          style={{
            width: 28,
            height: 28,
            color: "var(--color-text-muted)",
            marginLeft: collapsed ? "auto" : undefined,
            marginRight: collapsed ? "auto" : undefined,
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.background = "var(--color-border)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.background = "transparent")
          }
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto py-2">
        {/* Home */}
        <NavButton
          icon={<Home size={14} />}
          label="Home"
          collapsed={collapsed}
        />

        {/* Groups */}
        {navGroups.map((group) => (
          <div key={group.title} className="mt-3">
            {!collapsed && (
              <div
                className="flex items-center gap-2 px-4 py-1 font-medium"
                style={{
                  fontSize: 14,
                  color: "var(--color-text-primary)",
                }}
              >
                <span style={{ color: "var(--color-text-muted)" }}>
                  {group.icon}
                </span>
                {group.title}
              </div>
            )}
            {group.items.map((item) => (
              <NavButton
                key={item.label}
                icon={item.icon}
                label={item.label}
                active={item.active}
                collapsed={collapsed}
                indented={!collapsed}
              />
            ))}
          </div>
        ))}
      </div>

      {/* Footer */}
      <div
        className="flex-shrink-0 px-2 py-3"
        style={{ borderTop: "1px solid var(--color-border)" }}
      >
        <div className="flex items-center gap-3 px-2 py-2 rounded-lg cursor-pointer"
          onMouseEnter={(e) =>
            (e.currentTarget.style.background = "var(--color-border)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.background = "transparent")
          }
        >
          {/* Avatar */}
          <div
            className="flex items-center justify-center rounded-lg text-white font-medium flex-shrink-0 text-xs"
            style={{
              width: 28,
              height: 28,
              background: "#7c3aed",
            }}
          >
            C
          </div>
          {!collapsed && (
            <div className="overflow-hidden">
              <div
                className="font-medium truncate"
                style={{ fontSize: 14, color: "var(--color-text-primary)" }}
              >
                Canva
              </div>
              <div
                className="truncate"
                style={{ fontSize: 12, color: "var(--color-text-muted)" }}
              >
                davidfreeman@org.com
              </div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}

function NavButton({
  icon,
  label,
  active,
  collapsed,
  indented,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  collapsed?: boolean;
  indented?: boolean;
}) {
  return (
    <button
      className="flex items-center gap-2 w-full text-left rounded transition-colors"
      style={{
        padding: collapsed ? "8px 0" : "6px 12px",
        paddingLeft: collapsed ? 0 : indented ? 24 : 12,
        justifyContent: collapsed ? "center" : undefined,
        background: active ? "var(--color-blue-light)" : "transparent",
        color: active
          ? "var(--color-blue)"
          : "var(--color-text-secondary)",
        fontSize: 14,
        fontWeight: active ? 500 : 400,
        marginInline: collapsed ? 0 : 8,
        width: collapsed ? "100%" : "calc(100% - 16px)",
        borderRadius: 6,
      }}
      onMouseEnter={(e) => {
        if (!active)
          e.currentTarget.style.background = "var(--color-border)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = active
          ? "var(--color-blue-light)"
          : "transparent";
      }}
      title={collapsed ? label : undefined}
    >
      <span
        style={{ color: active ? "var(--color-blue)" : "var(--color-text-muted)" }}
      >
        {icon}
      </span>
      {!collapsed && <span>{label}</span>}
    </button>
  );
}
