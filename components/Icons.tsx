export const Arrow = () => (
  <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M2 12 12 2M4 2h8v8" /></svg>
);
export const Next = () => (
  <svg viewBox="0 0 16 14" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M0 7h14M8 1l6 6-6 6" /></svg>
);
export const Prev = () => (
  <svg viewBox="0 0 16 14" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M16 7H2M8 1 2 7l6 6" /></svg>
);
export const Tick = () => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M3 10.5 8 15.5 17 5" /></svg>
);
export const WhatsApp = () => (
  <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
    <path d="M16 3C8.8 3 3 8.8 3 16c0 2.3.6 4.5 1.7 6.4L3 29l6.8-1.8c1.9 1 4 1.6 6.2 1.6 7.2 0 13-5.8 13-13S23.2 3 16 3zm0 23.6c-2 0-3.9-.5-5.6-1.5l-.4-.2-4 1.1 1.1-3.9-.3-.4c-1.1-1.7-1.7-3.7-1.7-5.7C5.1 10 10 5.2 16 5.2S26.8 10 26.8 16 22 26.6 16 26.6zm5.9-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-1.9-.9-3.1-1.7-4.3-3.8-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.6-.1-.2-.7-1.7-1-2.3-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.7 5.8 5.1 2.2.9 3 .9 4.1.8.7-.1 1.9-.8 2.2-1.6.3-.8.3-1.4.2-1.6-.1-.2-.3-.3-.6-.4z" />
  </svg>
);
export const Swap = () => (
  <svg viewBox="0 0 22 12" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M6 1 1 6l5 5M16 1l5 5-5 5" /></svg>
);

const P = { viewBox: "0 0 26 26", fill: "none", stroke: "currentColor", strokeWidth: 2, "aria-hidden": true } as const;
export const PropIcon = ({ name }: { name: string }) => {
  switch (name) {
    case "home": return <svg {...P}><path d="M3 12 13 3l10 9v11H3z" /><path d="M10 23v-7h6v7" /></svg>;
    case "office": return <svg {...P}><path d="M5 23V3h16v20M2 23h22M10 8h2M14 8h2M10 13h2M14 13h2M11 23v-5h4v5" /></svg>;
    case "shop": return <svg {...P}><path d="M3 10 5 3h16l2 7M4 10v13h18V10M3 10h20M10 23v-7h6v7" /></svg>;
    case "tower": return <svg {...P}><path d="M8 23V2h10v21M3 23h20M18 9h4v14M4 23V12h4M12 6h2M12 10h2M12 14h2M12 18h2" /></svg>;
    case "factory": return <svg {...P}><path d="M3 23V11l7 4v-4l7 4V4h5v19z" /></svg>;
    default: return <svg {...P}><path d="M13 2v6M13 18v6M2 13h6M18 13h6M6 6l3 3M17 17l3 3M20 6l-3 3M9 17l-3 3" /></svg>;
  }
};
