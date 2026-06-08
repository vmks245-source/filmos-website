export function YoutubeSvg({ size = 20, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M22.54 6.42C22.27 5.33 21.42 4.46 20.35 4.18C18.57 3.71 12 3.71 12 3.71C12 3.71 5.43 3.71 3.65 4.18C2.58 4.46 1.73 5.33 1.46 6.42C1 8.24 1 12 1 12C1 12 1 15.76 1.46 17.58C1.73 18.67 2.58 19.54 3.65 19.82C5.43 20.29 12 20.29 12 20.29C12 20.29 18.57 20.29 20.35 19.82C21.42 19.54 22.27 18.67 22.54 17.58C23 15.76 23 12 23 12C23 12 23 8.24 22.54 6.42Z" fill={color} />
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill={color === "currentColor" ? "var(--bg, #0A0A0A)" : "#000"} />
    </svg>
  );
}

export function InstagramSvg({ size = 20, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export function FacebookSvg({ size = 20, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function TiktokSvg({ size = 20, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.19 8.19 0 004.79 1.54V6.78a4.86 4.86 0 01-1.02-.09z" />
    </svg>
  );
}
