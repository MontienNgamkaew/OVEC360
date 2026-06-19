/* Parent app — iOS device frame (reuse same pattern as teacher-app). */
function IOSStatusBarP({ time = "09:41" }) {
  return (
    <div style={{ height: 50, display: "flex", alignItems: "flex-end", justifyContent: "space-between", padding: "0 28px 10px", flexShrink: 0, position: "relative", zIndex: 1 }}>
      <span style={{ fontFamily: "var(--font-latin)", fontSize: 15, fontWeight: 700, color: "#fff" }}>{time}</span>
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <svg width="16" height="12" viewBox="0 0 24 18" fill="#fff"><path d="M12 3C7 3 2.7 5.4 0 9c2.7 3.6 7 6 12 6s9.3-2.4 12-6c-2.7-3.6-7-6-12-6Zm0 10a4 4 0 1 1 0-8 4 4 0 0 1 0 8Z"/></svg>
        <svg width="15" height="12" viewBox="0 0 24 18" fill="#fff"><rect x="0" y="6" width="4" height="12" rx="1" opacity=".4"/><rect x="6" y="3" width="4" height="15" rx="1" opacity=".6"/><rect x="12" y="0" width="4" height="18" rx="1"/><rect x="18" y="0" width="5" height="18" rx="1"/></svg>
        <svg width="25" height="12" viewBox="0 0 38 18" fill="none"><rect x=".5" y=".5" width="33" height="17" rx="3.5" stroke="#fff" strokeOpacity=".35"/><rect x="34" y="5.5" width="3.5" height="7" rx="1.5" fill="#fff" fillOpacity=".4"/><rect x="2" y="2" width="28" height="14" rx="2" fill="#fff"/></svg>
      </div>
    </div>
  );
}

function IOSDeviceP({ width = 402, height = 874, children }) {
  const r = 48;
  return (
    <div style={{ width, height, borderRadius: r, background: "#0a0a0f", boxShadow: "0 0 0 2px #3a3a4a, 0 0 0 8px #1a1a2a, 0 32px 80px rgba(0,0,0,0.55)", position: "relative", overflow: "hidden", display: "flex", flexDirection: "column", flexShrink: 0 }}>
      <div style={{ position: "absolute", top: 14, left: "50%", transform: "translateX(-50%)", width: 120, height: 34, background: "#0a0a0f", borderRadius: 999, zIndex: 10 }} />
      <IOSStatusBarP />
      <div style={{ flex: 1, overflow: "hidden", position: "relative", display: "flex", flexDirection: "column" }}>{children}</div>
      <div style={{ height: 36, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: 130, height: 5, background: "rgba(255,255,255,0.25)", borderRadius: 999 }} />
      </div>
    </div>
  );
}

window.IOSDeviceP = IOSDeviceP;
