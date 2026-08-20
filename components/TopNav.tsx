"use client";

import React from "react";
import {
  LayoutGrid,
  Search,
  Bell,
  Plus,
  MessageCircle,
  Sparkles,
} from "lucide-react";

export default function TopNav() {
  return (
    <header
      className="flex items-center justify-between flex-shrink-0 px-6 border-b"
      style={{
        height: "var(--topbar-height)",
        background: "var(--color-bg)",
        borderColor: "var(--color-border)",
      }}
    >
      {/* Left */}
      <div className="flex items-center gap-3">
        <button
          className="flex items-center justify-center rounded transition-colors"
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
          aria-label="Apps"
        >
          <LayoutGrid size={16} />
        </button>

        {/* Search bar */}
        <div
          className="flex items-center gap-2 rounded-lg px-3"
          style={{
            width: 280,
            height: 32,
            background: "var(--color-gray-bg)",
            border: "1px solid var(--color-border-mid)",
          }}
        >
          <Search size={13} style={{ color: "var(--color-text-muted)" }} />
          <span style={{ fontSize: 14, color: "var(--color-text-muted)", flex: 1 }}>
            Search or ask Iru AI
          </span>
          <kbd
            style={{
              fontSize: 11,
              color: "var(--color-text-muted)",
              fontFamily: "'Fira Sans', monospace",
              background: "var(--color-bg)",
              border: "1px solid var(--color-border-mid)",
              borderRadius: 4,
              padding: "1px 5px",
            }}
          >
            ⌘K
          </kbd>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-1">
        {/* Notification bell */}
        <button
          className="relative flex items-center justify-center rounded-lg transition-colors"
          style={{ width: 32, height: 32, color: "var(--color-text-secondary)" }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.background = "var(--color-border)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.background = "transparent")
          }
          aria-label="Alerts – 7 unread"
        >
          <Bell size={16} />
          <span
            className="absolute flex items-center justify-center text-white font-medium"
            style={{
              top: 2,
              right: 2,
              width: 16,
              height: 16,
              borderRadius: 99,
              background: "#ef4444",
              fontSize: 9,
              border: "1.5px solid white",
            }}
          >
            7
          </span>
        </button>

        {/* Plus */}
        <button
          className="flex items-center justify-center rounded-lg transition-colors"
          style={{ width: 32, height: 32, color: "var(--color-text-secondary)" }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.background = "var(--color-border)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.background = "transparent")
          }
          aria-label="New"
        >
          <Plus size={16} />
        </button>

        {/* Message */}
        <button
          className="flex items-center justify-center rounded-lg transition-colors"
          style={{ width: 32, height: 32, color: "var(--color-text-secondary)" }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.background = "var(--color-border)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.background = "transparent")
          }
          aria-label="Messages"
        >
          <MessageCircle size={16} />
        </button>

        {/* Iru AI */}
        <button
          className="flex items-center gap-1.5 rounded-lg px-3 font-medium transition-colors"
          style={{
            height: 32,
            color: "var(--color-blue)",
            fontSize: 14,
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.background = "var(--color-blue-light)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.background = "transparent")
          }
        >
          <Sparkles size={14} />
          Iru AI
        </button>
      </div>
    </header>
  );
}
