/**
 * icons.tsx — SVG icons for the Iru Actions page
 *
 * Sources:
 *  - Home, SidebarTrigger, ActionRowAvatar, TriggerInfo:
 *      exported directly from Figma (tFz7jP2d0JEmdba4EUtvmq) via images API
 *  - Section header icons (Endpoint, Identity, Compliance):
 *      extracted from DS row SVGs (PhyCEFWi1hTwV8v4tZOBsx)
 *  - All other named icons (Search, Bell, Plus, etc.):
 *      Lucide — the same library the DS "Icons (Shadcn)" component wraps
 */

// ─── From Figma export ────────────────────────────────────────────────────────

/** Exact path from Figma — Home nav button (20×20) */
export function HomeIcon({ color = "#474747", size = 20 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12.5315 9.32948C12.9393 9.32948 13.2699 9.62967 13.2699 9.99998V16.9923H15.907C16.1588 16.9923 16.4006 16.9018 16.5787 16.7402C16.7567 16.5785 16.8564 16.3589 16.8564 16.1303V8.02814L9.99984 3.18572L3.1433 8.02814V16.1303C3.1433 16.3589 3.24298 16.5785 3.42102 16.7402C3.59906 16.9018 3.84088 16.9923 4.09266 16.9923H6.72979V9.99998C6.72979 9.62967 7.06039 9.32948 7.46819 9.32948H12.5315ZM8.20659 16.9923H11.7931V10.6705H8.20659V16.9923ZM18.3332 16.1303C18.3332 16.7146 18.0778 17.2751 17.6228 17.6883C17.1678 18.1014 16.5505 18.3333 15.907 18.3333H4.09266C3.44921 18.3333 2.83187 18.1014 2.37688 17.6883C1.92189 17.2751 1.6665 16.7146 1.6665 16.1303V7.70112C1.6665 7.49423 1.77182 7.29908 1.95164 7.17205L9.54658 1.80805L9.65124 1.74594C9.90495 1.62245 10.2198 1.64331 10.4531 1.80805L18.048 7.17205C18.2279 7.29908 18.3332 7.49423 18.3332 7.70112V16.1303Z"
        fill={color}
      />
    </svg>
  );
}

/** Exact path from Figma — Sidebar panel collapse/expand (20×20) */
export function SidebarTriggerIcon({ color = "#757575" }: { color?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M16.8564 4.09283C16.8564 3.56851 16.4313 3.14347 15.907 3.14347H8.20659V16.8565H15.907C16.4313 16.8565 16.8564 16.4315 16.8564 15.9072V4.09283ZM12.8529 6.94588C13.1412 6.65752 13.6095 6.65752 13.8978 6.94588C14.1862 7.23424 14.1862 7.70248 13.8978 7.99084L11.8887 10L13.8978 12.0092L13.9481 12.0652C14.1849 12.3552 14.1683 12.7837 13.8978 13.0541C13.6274 13.3246 13.1989 13.3412 12.9089 13.1044L12.8529 13.0541L10.3212 10.5225C10.0329 10.2341 10.0329 9.76589 10.3212 9.47752L12.8529 6.94588ZM3.1433 15.9072C3.1433 16.4315 3.56834 16.8565 4.09266 16.8565H6.72979V3.14347H4.09266C3.56834 3.14347 3.1433 3.56851 3.1433 4.09283V15.9072ZM18.3332 15.9072C18.3332 17.2471 17.2469 18.3333 15.907 18.3333H4.09266C2.75273 18.3333 1.6665 17.2471 1.6665 15.9072V4.09283C1.6665 2.7529 2.75273 1.66667 4.09266 1.66667H15.907C17.2469 1.66667 18.3332 2.7529 18.3332 4.09283V15.9072Z"
        fill={color}
      />
    </svg>
  );
}

/**
 * Exact path from Figma — Action row avatar icon (40×40 circle).
 * bg: #FCE9EA, icon: #B21A21 (page/document shape).
 */
export function ActionRowAvatar({ bg = "#FCE9EA", iconColor = "#B21A21" }: { bg?: string; iconColor?: string }) {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="20" cy="20" r="20" fill={bg} />
      <path
        d="M20.0949 18.4675C20.0949 17.9913 19.7124 17.6054 19.2405 17.6054H14.6835C14.2117 17.6054 13.8291 17.9913 13.8291 18.4675V26.1303C13.8291 26.6064 14.2117 26.9924 14.6835 26.9924H19.2405C19.7124 26.9924 20.0949 26.6064 20.0949 26.1303V18.4675ZM26.1709 26.1303V13.8698C26.1709 13.6411 26.0812 13.4215 25.9209 13.2599C25.7607 13.0982 25.5431 13.0077 25.3165 13.0077H16.2025C15.9759 13.0077 15.7583 13.0982 15.5981 13.2599C15.4378 13.4215 15.3481 13.6411 15.3481 13.8698C15.3481 14.2401 15.0506 14.5403 14.6835 14.5403C14.3165 14.5403 14.019 14.2401 14.019 13.8698C14.019 13.2855 14.2488 12.7249 14.6583 12.3117C15.0678 11.8986 15.6234 11.6667 16.2025 11.6667H25.3165C25.8956 11.6667 26.4512 11.8986 26.8607 12.3117C27.2702 12.7249 27.5 13.2855 27.5 13.8698V26.1303C27.5 26.7146 27.2702 27.2751 26.8607 27.6883C26.4512 28.1015 25.8956 28.3334 25.3165 28.3334H23.4934C23.1265 28.3332 22.8288 28.0331 22.8288 27.6629C22.8288 27.2926 23.1265 26.9925 23.4934 26.9924H25.3165C25.5431 26.9924 25.7607 26.9018 25.9209 26.7402C26.0812 26.5785 26.1709 26.3589 26.1709 26.1303ZM16.9694 23.9272C17.3365 23.9272 17.634 24.2274 17.634 24.5977C17.634 24.968 17.3365 25.2682 16.9694 25.2682H16.962C16.595 25.2682 16.2975 24.968 16.2975 24.5977C16.2975 24.2274 16.595 23.9272 16.962 23.9272H16.9694ZM21.4241 26.1303C21.4241 27.347 20.4464 28.3334 19.2405 28.3334H14.6835C13.4776 28.3334 12.5 27.347 12.5 26.1303V18.4675C12.5 17.2507 13.4776 16.2644 14.6835 16.2644H19.2405C20.4464 16.2644 21.4241 17.2507 21.4241 18.4675V26.1303Z"
        fill={iconColor}
      />
    </svg>
  );
}

/** Exact path from Figma — Trigger section info circle (24×24) */
export function TriggerInfoIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" rx="12" fill="#F1F1F1" />
      <path
        d="M16.8945 12C16.8945 9.29679 14.7031 7.10538 11.9998 7.10538C9.2966 7.10538 7.1052 9.29679 7.1052 12C7.1052 14.7033 9.2966 16.8947 11.9998 16.8947C14.7031 16.8947 16.8945 14.7033 16.8945 12ZM11.5305 14.1456V12C11.5305 11.7408 11.7406 11.5307 11.9998 11.5307C12.2591 11.5307 12.4692 11.7408 12.4692 12V14.1456C12.4692 14.4048 12.2591 14.615 11.9998 14.615C11.7406 14.615 11.5305 14.4048 11.5305 14.1456ZM12.0051 9.38508C12.2643 9.38508 12.4744 9.59521 12.4744 9.85443C12.4744 10.1136 12.2643 10.3238 12.0051 10.3238H11.9998C11.7406 10.3238 11.5305 10.1136 11.5305 9.85443C11.5305 9.59521 11.7406 9.38508 11.9998 9.38508H12.0051ZM17.8332 12C17.8332 15.2217 15.2215 17.8334 11.9998 17.8334C8.77818 17.8334 6.1665 15.2217 6.1665 12C6.1665 8.77836 8.77818 6.16669 11.9998 6.16669C15.2215 6.16669 17.8332 8.77836 17.8332 12Z"
        fill="#303030"
      />
    </svg>
  );
}

// ─── Lucide-equivalent (DS uses "Icons (Shadcn)" = lucide-react) ──────────────

/** DS: Icon / MagnifyingGlass → lucide Search */
export function SearchIcon({ color = "#9a9a9a", size = 14 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}

/** DS: bell / notification */
export function BellIcon({ color = "#474747", size = 16 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </svg>
  );
}

/** DS: Icon / Plus */
export function PlusIcon({ color = "#474747", size = 16 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.75" strokeLinecap="round">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

/** DS: message circle */
export function MessageIcon({ color = "#474747", size = 16 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
    </svg>
  );
}

/** Apps grid icon */
export function GridIcon({ color = "#474747", size = 16 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}

/** Sparkle — Iru AI button */
export function SparkleIcon({ color = "#136dec", size = 14 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6L12 2z" />
    </svg>
  );
}

/** Close / X */
export function CloseIcon({ color = "#757575", size = 14 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.75" strokeLinecap="round">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

/** Chevron right — row expand */
export function ChevronRightIcon({ color = "#757575", size = 16 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

/** Chevron down — dropdowns */
export function ChevronDownIcon({ color = "#136dec", size = 12 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

// ─── Section header icons ─────────────────────────────────────────────────────
// Extracted from DS row SVGs; viewBox clipped to the 20×20 icon region.

/** Endpoint section — device-management custom icon from DS */
export function EndpointSectionIcon({ color = "#1a1a1a", size = 16 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="10 4 22 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M30.2731 9.059C30.1989 8.78536 30.0267 8.54844 29.7891 8.39328C29.5515 8.23811 29.2651 8.1755 28.9843 8.21736C28.9386 8.22423 28.8933 8.23388 28.8488 8.24627C26.8039 8.80466 24.4139 11.8625 23.6797 12.8591L23.6739 12.8672C23.6357 12.918 23.6033 12.962 23.5755 13.0013C23.524 12.67 23.373 12.3662 23.1429 12.1272C22.9128 11.8882 22.6148 11.7255 22.2891 11.661L23.0577 11.3905C23.2206 11.338 23.3591 11.2285 23.4478 11.0823C23.5365 10.936 23.5695 10.7628 23.5407 10.5942C23.5118 10.4257 23.4231 10.2732 23.2908 10.1646C23.1585 10.0561 22.9915 9.99875 22.8203 10.0032H21.1227C20.9515 9.99875 20.7845 10.0561 20.6522 10.1646C20.5199 10.2732 20.4312 10.4257 20.4024 10.5942C20.3735 10.7628 20.4065 10.936 20.4952 11.0823C20.5839 11.2285 20.7224 11.338 20.8854 11.3905L21.6542 11.661C21.3398 11.7235 21.0509 11.8777 20.8242 12.104C20.5974 12.3304 20.443 12.6188 20.3805 12.9328L20.3261 12.8588L20.3203 12.8519C19.5861 11.8553 17.1938 8.79745 15.1512 8.23905C15.1067 8.22666 15.0614 8.21701 15.0157 8.21015C14.7346 8.16767 14.4476 8.22999 14.2095 8.38521C13.9713 8.54043 13.7988 8.7777 13.7246 9.05179C13.6427 9.40062 13.6474 9.76419 13.7385 10.1108C13.9852 11.1883 14.8664 12.4403 16.1829 13.134H16.1737L16.7712 13.4334C16.6504 13.4608 16.5313 13.4952 16.4145 13.5363C16.2815 13.5827 16.1532 13.6416 16.0313 13.712C15.8675 13.8091 15.7488 13.9669 15.701 14.151C15.6533 14.3351 15.6804 14.5305 15.7765 14.6947C16.0023 15.0774 16.5639 15.3884 17.2367 15.4843C18.3344 15.6474 19.7251 15.2612 20.4268 13.7502C20.5015 13.9769 20.6254 14.1843 20.7897 14.3576C20.9541 14.5309 21.1548 14.6658 21.3775 14.7525C20.6827 14.741 19.9 14.8103 19.6406 15.4069C19.5562 15.6205 19.5167 15.8491 19.5248 16.0786H24.4101C24.4101 15.6497 24.3233 15.208 23.9099 14.9849C23.4965 14.7618 22.9836 14.7653 22.503 14.7745C22.75 14.689 22.9727 14.545 23.1519 14.355C23.3311 14.165 23.4617 13.9344 23.5324 13.6832C24.2214 15.2532 25.6399 15.6554 26.755 15.489C27.4277 15.3884 27.9893 15.082 28.2151 14.6994C28.3112 14.5352 28.3384 14.3397 28.2906 14.1556C28.2429 13.9715 28.1242 13.8137 27.9604 13.7167C27.8385 13.6462 27.7101 13.5873 27.5771 13.541C27.4603 13.4998 27.3412 13.4654 27.2205 13.4381L27.826 13.141H27.8168C29.1334 12.4473 30.0169 11.1929 30.2624 10.1189C30.3531 9.77057 30.3567 9.40532 30.2728 9.055L30.2731 9.059Z" fill={color} />
      <path d="M19.569 16.7771C19.6078 17.1453 19.6854 17.5084 19.8006 17.8604H24.1209C24.2428 17.4753 24.3266 17.0791 24.371 16.6777H19.5586L19.569 16.7771Z" fill={color} />
      <path d="M21.226 19.7471C21.4044 19.8535 21.7784 20.094 22.0042 20.0443C22.9178 19.8293 23.5095 19.213 23.8777 18.4511H20.0415C20.3084 18.9844 20.7185 19.4331 21.226 19.7471Z" fill={color} />
      <path d="M22.8599 8.51218L22.3087 8.92375L21.9706 8.1665L21.6325 8.92375L21.0813 8.51218V9.59313H22.8599V8.51218Z" fill={color} />
    </svg>
  );
}

/** Identity section — ID card icon from DS */
export function IdentitySectionIcon({ color = "#1a1a1a", size = 16 }: { color?: string; size?: number }) {
  // From DS: horizontal lines on a card — use a clean representation
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="1.5" y="3" width="13" height="10" rx="1.5" stroke={color} strokeWidth="1.25"/>
      <circle cx="5" cy="8" r="2" stroke={color} strokeWidth="1.25"/>
      <path d="M9 6.5h4M9 8.5h3M9 10.5h2" stroke={color} strokeWidth="1.25" strokeLinecap="round"/>
    </svg>
  );
}

/** Compliance section — shield/check icon from DS */
export function ComplianceSectionIcon({ color = "#1a1a1a", size = 16 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 1.5L13.5 4v5C13.5 12.1 11.1 14.7 8 15.5 4.9 14.7 2.5 12.1 2.5 9V4L8 1.5Z" stroke={color} strokeWidth="1.25" strokeLinejoin="round"/>
      <path d="M5.5 8l2 2 3-3" stroke={color} strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

/** Iru logomark — dark square with white shield */
export function IruMark({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" rx="5" fill="#0F1117"/>
      <path d="M12 3.5L18.5 6.5V12C18.5 15.6 15.7 18.9 12 19.8C8.3 18.9 5.5 15.6 5.5 12V6.5L12 3.5Z" fill="white" opacity="0.9"/>
      <circle cx="12" cy="12" r="2.5" fill="#0F1117"/>
    </svg>
  );
}

/** Nav item icons — matching HugeIcons/Lucide used in the DS */
export function NavIcon({ name, color = "#757575", size = 16 }: { name: string; color?: string; size?: number }) {
  const s = { width: size, height: size };
  const sw = { strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

  switch (name) {
    case "Devices":
      return <svg {...s} viewBox="0 0 16 16" fill="none"><rect x="1" y="3" width="10" height="8" rx="1" stroke={color} {...sw}/><path d="M11 7h3v4h-3M3 11v2M13 11v2" stroke={color} {...sw}/></svg>;
    case "Enrollment":
      return <svg {...s} viewBox="0 0 16 16" fill="none"><path d="M10 2H3a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V6" stroke={color} {...sw}/><path d="M8 8H5M8 11H5M9 2l2 2-4 4H5V6l4-4z" stroke={color} {...sw}/></svg>;
    case "Blueprints":
      return <svg {...s} viewBox="0 0 16 16" fill="none"><path d="M3 13V3l4 2 2-2 4 2v10l-4-2-2 2-4-2z" stroke={color} {...sw}/><path d="M7 5v8M9 3v8" stroke={color} {...sw}/></svg>;
    case "Library":
      return <svg {...s} viewBox="0 0 16 16" fill="none"><path d="M3 2h2v12H3zM7 2h1.5l3.5 12h-1.5zM13 2h-1v12h1" stroke={color} {...sw}/></svg>;
    case "Users":
      return <svg {...s} viewBox="0 0 16 16" fill="none">
      <circle cx="6" cy="5" r="2.5" stroke={color} {...sw}/><path d="M1 14c0-2.8 2.2-5 5-5h1M11 9a2 2 0 1 1 0-4 2 2 0 0 1 0 4M14 14c0-2-1.3-3-3-3h-1" stroke={color} {...sw}/></svg>;
    case "Threats":
      return <svg {...s} viewBox="0 0 16 16" fill="none"><path d="M8 1.5L14 5v5c0 3-2.5 5.5-6 6C2.5 15.5 0 13 0 10V5l8-3.5z" stroke={color} {...sw}/><path d="M8 6v3M8 11v.5" stroke={color} {...sw}/></svg>;
    case "Vulnerabilities":
      return <svg {...s} viewBox="0 0 16 16" fill="none"><path d="M8 1.5L14 5v5c0 3-2.5 5.5-6 6C2.5 15.5 0 13 0 10V5l8-3.5z" stroke={color} {...sw}/><path d="M5.5 6l5 4M10.5 6l-5 4" stroke={color} {...sw}/></svg>;
    case "Directory":
      return <svg {...s} viewBox="0 0 16 16" fill="none"><path d="M2 3h5l1 2h6v8H2V3z" stroke={color} {...sw}/></svg>;
    case "Applications":
      return <svg {...s} viewBox="0 0 16 16" fill="none"><rect x="2" y="2" width="5" height="5" rx="1" stroke={color} {...sw}/><rect x="9" y="2" width="5" height="5" rx="1" stroke={color} {...sw}/><rect x="2" y="9" width="5" height="5" rx="1" stroke={color} {...sw}/><rect x="9" y="9" width="5" height="5" rx="1" stroke={color} {...sw}/></svg>;
    case "Authenticators":
      return <svg {...s} viewBox="0 0 16 16" fill="none"><rect x="3" y="7" width="10" height="8" rx="1" stroke={color} {...sw}/><path d="M5 7V5a3 3 0 0 1 6 0v2" stroke={color} {...sw}/><circle cx="8" cy="11" r="1" fill={color}/></svg>;
    case "Policies":
      return <svg {...s} viewBox="0 0 16 16" fill="none"><path d="M3 2h10v12H3z" stroke={color} {...sw}/><path d="M5 6h6M5 9h6M5 12h4" stroke={color} {...sw}/></svg>;
    case "Activity":
      return <svg {...s} viewBox="0 0 16 16" fill="none"><path d="M1 8h2l2-5 2 10 2-6 2 4 1-3h2" stroke={color} {...sw}/></svg>;
    case "Actions":
      return <svg {...s} viewBox="0 0 16 16" fill="none"><path d="M9 2L4.5 9H8l-1 5 6-7H9.5L11 2z" stroke={color} fill="none" {...sw}/></svg>;
    case "Frameworks":
      return <svg {...s} viewBox="0 0 16 16" fill="none"><path d="M2 4h12M2 8h12M2 12h12" stroke={color} {...sw}/></svg>;
    case "Artifacts":
      return <svg {...s} viewBox="0 0 16 16" fill="none"><path d="M8 1l6 3.5v7L8 15l-6-3.5v-7z" stroke={color} {...sw}/><path d="M8 7v8M2 4.5l6 3 6-3" stroke={color} {...sw}/></svg>;
    case "Sources":
      return <svg {...s} viewBox="0 0 16 16" fill="none"><path d="M8 2C4.7 2 2 4.7 2 8" stroke={color} {...sw}/><path d="M8 14c3.3 0 6-2.7 6-6" stroke={color} {...sw}/><circle cx="8" cy="8" r="2" stroke={color} {...sw}/></svg>;
    case "Trust Center":
      return <svg {...s} viewBox="0 0 16 16" fill="none"><path d="M8 1.5L14 5v5c0 3-2.5 5.5-6 6C2.5 15.5 0 13 0 10V5l8-3.5z" stroke={color} {...sw}/><path d="M5 8.5l2.5 2.5 4-4" stroke={color} {...sw}/></svg>;
    default:
      return <svg {...s} viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="5" stroke={color} {...sw}/></svg>;
  }
}
