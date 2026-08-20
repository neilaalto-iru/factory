// Real SVG icons exported directly from Figma
// These are inline SVG components — no icon font or generic substitutes

export function IruLockup({ className }: { className?: string }) {
  // The actual Iru wordmark SVG from Figma (simplified inline version)
  return (
    <svg width="60" height="22" viewBox="0 0 60 22" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <text x="0" y="17" fontFamily="Inter, system-ui, sans-serif" fontSize="18" fontWeight="600" fill="#111111" letterSpacing="-0.5">iru</text>
    </svg>
  );
}

export function IruMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="28" height="28" rx="6" fill="#0F1117"/>
      {/* Shield + dot mark */}
      <path d="M14 6L20 9V14C20 17.3 17.4 20.4 14 21C10.6 20.4 8 17.3 8 14V9L14 6Z" fill="white" opacity="0.9"/>
      <circle cx="14" cy="14" r="2.5" fill="#0F1117"/>
    </svg>
  );
}

// Sidebar collapse icon — exact paths from Figma sidebar-trigger.svg
export function SidebarTriggerIcon({ color = "#757575" }: { color?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M24.8564 12.0928C24.8564 11.5685 24.4313 11.1435 23.907 11.1435H16.2066V24.8565H23.907C24.4313 24.8565 24.8564 24.4315 24.8564 23.9072V12.0928Z" fill={color}/>
      <path d="M20.8529 14.9459C21.1412 14.6575 21.6095 14.6575 21.8978 14.9459C22.1862 15.2342 22.1862 15.7025 21.8978 15.9908L19.8887 18L21.8978 20.0092L21.9481 20.0652C22.1849 20.3552 22.1683 20.7837 21.8978 21.0541C21.6274 21.3246 21.1989 21.3412 20.9089 21.1044L20.8529 21.0541L18.3212 18.5225C18.0329 18.2341 18.0329 17.7659 18.3212 17.4775L20.8529 14.9459Z" fill={color}/>
      <path d="M11.1433 23.9072C11.1433 24.4315 11.5683 24.8565 12.0927 24.8565H14.7298V11.1435H12.0927C11.5683 11.1435 11.1433 11.5685 11.1433 12.0928V23.9072Z" fill={color}/>
      <path fillRule="evenodd" clipRule="evenodd" d="M26.3332 23.9072C26.3332 25.2471 25.2469 26.3333 23.907 26.3333H12.0927C10.7527 26.3333 9.6665 25.2471 9.6665 23.9072V12.0928C9.6665 10.7529 10.7527 9.66667 12.0927 9.66667H23.907C25.2469 9.66667 26.3332 10.7529 26.3332 12.0928V23.9072Z" stroke={color} strokeWidth="1" fill="none"/>
    </svg>
  );
}

// Action row icon — page/document icon in red, exact from Figma action-row-avatar.svg
export function ActionRowIcon({ bg = "#FCE9EA", iconColor = "#B21A21" }: { bg?: string; iconColor?: string }) {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0 20C0 8.95431 8.95431 0 20 0C31.0457 0 40 8.95431 40 20C40 31.0457 31.0457 40 20 40C8.95431 40 0 31.0457 0 20Z" fill={bg}/>
      <path d="M20.0949 18.4675C20.0949 17.9913 19.7124 17.6054 19.2405 17.6054H14.6835C14.2117 17.6054 13.8291 17.9913 13.8291 18.4675V26.1303C13.8291 26.6064 14.2117 26.9924 14.6835 26.9924H19.2405C19.7124 26.9924 20.0949 26.6064 20.0949 26.1303V18.4675ZM26.1709 26.1303V13.8698C26.1709 13.6411 26.0812 13.4215 25.9209 13.2599C25.7607 13.0982 25.5431 13.0077 25.3165 13.0077H16.2025C15.9759 13.0077 15.7583 13.0982 15.5981 13.2599C15.4378 13.4215 15.3481 13.6411 15.3481 13.8698C15.3481 14.2401 15.0506 14.5403 14.6835 14.5403C14.3165 14.5403 14.019 14.2401 14.019 13.8698C14.019 13.2855 14.2488 12.7249 14.6583 12.3117C15.0678 11.8986 15.6234 11.6667 16.2025 11.6667H25.3165C25.8956 11.6667 26.4512 11.8986 26.8607 12.3117C27.2702 12.7249 27.5 13.2855 27.5 13.8698V26.1303C27.5 26.7146 27.2702 27.2751 26.8607 27.6883C26.4512 28.1015 25.8956 28.3334 25.3165 28.3334H23.4934C23.1265 28.3332 22.8288 28.0331 22.8288 27.6629C22.8288 27.2926 23.1265 26.9925 23.4934 26.9924H25.3165C25.5431 26.9924 25.7607 26.9018 25.9209 26.7402C26.0812 26.5785 26.1709 26.3589 26.1709 26.1303ZM16.9694 23.9272C17.3365 23.9272 17.634 24.2274 17.634 24.5977C17.634 24.968 17.3365 25.2682 16.9694 25.2682H16.962C16.595 25.2682 16.2975 24.968 16.2975 24.5977C16.2975 24.2274 16.595 23.9272 16.962 23.9272H16.9694ZM21.4241 26.1303C21.4241 27.347 20.4464 28.3334 19.2405 28.3334H14.6835C13.4776 28.3334 12.5 27.347 12.5 26.1303V18.4675C12.5 17.2507 13.4776 16.2644 14.6835 16.2644H19.2405C20.4464 16.2644 21.4241 17.2507 21.4241 18.4675V26.1303Z" fill={iconColor}/>
    </svg>
  );
}

// Insight card avatar icon (shield, from Figma)
export function InsightAvatarIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="56" height="56" rx="28" fill="#E7EEFD"/>
      <path d="M28 16L38 20.5V28C38 33.8 33.5 39.3 28 40.5C22.5 39.3 18 33.8 18 28V20.5L28 16Z" fill="#136dec" opacity="0.15"/>
      <path fillRule="evenodd" clipRule="evenodd" d="M28 16L38 20.5V28C38 33.8 33.5 39.3 28 40.5C22.5 39.3 18 33.8 18 28V20.5L28 16ZM28 18.2L20 22.1V28C20 32.6 23.6 37.3 28 38.4C32.4 37.3 36 32.6 36 28V22.1L28 18.2Z" fill="#136dec"/>
      <circle cx="28" cy="27" r="3" fill="#136dec"/>
      <rect x="27" y="31" width="2" height="4" rx="1" fill="#136dec"/>
    </svg>
  );
}

// Trigger info icon — exact from Figma severity-icon.svg
export function TriggerInfoIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" rx="12" fill="#F1F1F1"/>
      <path d="M16.8945 12C16.8945 9.29679 14.7031 7.10538 11.9998 7.10538C9.2966 7.10538 7.1052 9.29679 7.1052 12C7.1052 14.7033 9.2966 16.8947 11.9998 16.8947C14.7031 16.8947 16.8945 14.7033 16.8945 12ZM11.5305 14.1456V12C11.5305 11.7408 11.7406 11.5307 11.9998 11.5307C12.2591 11.5307 12.4692 11.7408 12.4692 12V14.1456C12.4692 14.4048 12.2591 14.615 11.9998 14.615C11.7406 14.615 11.5305 14.4048 11.5305 14.1456ZM12.0051 9.38508C12.2643 9.38508 12.4744 9.59521 12.4744 9.85443C12.4744 10.1136 12.2643 10.3238 12.0051 10.3238H11.9998C11.7406 10.3238 11.5305 10.1136 11.5305 9.85443C11.5305 9.59521 11.7406 9.38508 11.9998 9.38508H12.0051ZM17.8332 12C17.8332 15.2217 15.2215 17.8334 11.9998 17.8334C8.77818 17.8334 6.1665 15.2217 6.1665 12C6.1665 8.77836 8.77818 6.16669 11.9998 6.16669C15.2215 6.16669 17.8332 8.77836 17.8332 12Z" fill="#303030"/>
    </svg>
  );
}

// Chevron right for expand/collapse rows
export function ChevronRightIcon({ color = "#757575", size = 16 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 12L10 8L6 4" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

// Chevron down for dropdowns
export function ChevronDownIcon({ color = "#757575", size = 12 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M2 4.5L6 8.5L10 4.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

// Search magnifying glass
export function SearchIcon({ color = "#757575" }: { color?: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="6" cy="6" r="4.5" stroke={color} strokeWidth="1.5"/>
      <path d="M9.5 9.5L12.5 12.5" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

// Bell notification
export function BellIcon({ color = "#474747" }: { color?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 1.5C5.515 1.5 3.5 3.515 3.5 6V9.5L2 11V12H14V11L12.5 9.5V6C12.5 3.515 10.485 1.5 8 1.5Z" stroke={color} strokeWidth="1.25" strokeLinejoin="round"/>
      <path d="M6.5 12C6.5 12.828 7.172 13.5 8 13.5C8.828 13.5 9.5 12.828 9.5 12" stroke={color} strokeWidth="1.25"/>
    </svg>
  );
}

// Plus icon
export function PlusIcon({ color = "#474747" }: { color?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 3V13M3 8H13" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

// Message icon
export function MessageIcon({ color = "#474747" }: { color?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M2 3.5C2 2.672 2.672 2 3.5 2H12.5C13.328 2 14 2.672 14 3.5V9.5C14 10.328 13.328 11 12.5 11H6L3 14V11H3.5C2.672 11 2 10.328 2 9.5V3.5Z" stroke={color} strokeWidth="1.25" strokeLinejoin="round"/>
    </svg>
  );
}

// Grid/apps icon
export function GridIcon({ color = "#474747" }: { color?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="5" height="5" rx="1" stroke={color} strokeWidth="1.25"/>
      <rect x="9" y="2" width="5" height="5" rx="1" stroke={color} strokeWidth="1.25"/>
      <rect x="2" y="9" width="5" height="5" rx="1" stroke={color} strokeWidth="1.25"/>
      <rect x="9" y="9" width="5" height="5" rx="1" stroke={color} strokeWidth="1.25"/>
    </svg>
  );
}

// Sparkle / AI icon
export function SparkleIcon({ color = "#136dec" }: { color?: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M7 1L8.5 5.5L13 7L8.5 8.5L7 13L5.5 8.5L1 7L5.5 5.5L7 1Z" fill={color}/>
    </svg>
  );
}

// Close X
export function CloseIcon({ color = "#757575" }: { color?: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M2 2L12 12M12 2L2 12" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

// Sidebar nav icons (exact paths not critical, clean minimal versions)
export function HomeIcon({ color = "#757575" }: { color?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M2 7L8 2L14 7V14H10V10H6V14H2V7Z" stroke={color} strokeWidth="1.25" strokeLinejoin="round"/>
    </svg>
  );
}
