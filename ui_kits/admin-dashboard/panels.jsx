/* Admin Dashboard — donut, room-grid, and trend panels. */
const RMSP = window.RMSDesignSystem_d3a7be;
const { Badge: BadgeP } = RMSP;
const TP = { fontFamily: "var(--font-sans)" };

function PanelHead({ title, sub, right }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8, marginBottom: 14 }}>
      <div>
        <div style={{ ...TP, fontSize: "var(--text-title)", fontWeight: "var(--fw-bold)", color: "var(--text-strong)" }}>{title}</div>
        {sub ? <div style={{ ...TP, fontSize: "var(--text-caption)", color: "var(--text-muted)", marginTop: 2 }}>{sub}</div> : null}
      </div>
      {right}
    </div>
  );
}
function panelBox() {
  return { background: "var(--surface-card)", border: "1px solid var(--border-color)", borderRadius: "var(--radius-card)", boxShadow: "var(--shadow-card)", padding: 18 };
}

function DonutPanel() {
  const { DonutChart } = window;
  const [active, setActive] = React.useState(null);
  const segs = [
    { key: "done",    label: "เช็คแล้ว",  value: 12, color: "var(--color-success)" },
    { key: "pending", label: "ยังไม่เช็ค", value: 6,  color: "var(--color-danger)" },
  ];
  const sel = segs.find((s) => s.key === active);
  return (
    <div style={panelBox()}>
      <PanelHead title="สถานะเช็คชื่อ" sub="คาบเรียนวันนี้ทั้งหมด 18 คาบ" />
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <DonutChart segments={segs} centerTop="67%" centerSub="เช็คแล้ว" onSegment={setActive} activeKey={active} />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
          {segs.map((s) => (
            <button key={s.key} onClick={() => setActive(active === s.key ? null : s.key)} style={{
              display: "flex", alignItems: "center", gap: 10, padding: "9px 12px", border: "1px solid var(--border-color)",
              borderRadius: "var(--radius-button)", cursor: "pointer", textAlign: "left",
              background: active === s.key ? "var(--surface-sunken)" : "var(--surface-card)",
            }}>
              <span style={{ width: 12, height: 12, borderRadius: 3, background: s.color, flexShrink: 0 }} />
              <span style={{ ...TP, flex: 1, fontSize: "var(--text-sm)", color: "var(--text-body)" }}>{s.label}</span>
              <span style={{ fontFamily: "var(--font-latin)", fontSize: "var(--text-title)", fontWeight: 800, color: s.color }}>{s.value}</span>
            </button>
          ))}
          <div style={{ ...TP, fontSize: "var(--text-caption)", color: "var(--text-muted)", paddingLeft: 2, minHeight: 18 }}>
            {sel ? `คลิกเพื่อดูรายชื่อ ${sel.value} คาบที่${sel.key === "done" ? "เช็คแล้ว" : "ยังไม่เช็ค"} →` : "คลิกที่วงกลมเพื่อดูรายละเอียด"}
          </div>
        </div>
      </div>
    </div>
  );
}

function RoomGridPanel() {
  const { ROOMS, RoomCell } = window;
  const [sel, setSel] = React.useState(null);
  const room = ROOMS.find((r) => r.no === sel);
  const legend = [
    { c: "var(--color-success)", l: "เช็คแล้ว" },
    { c: "var(--color-danger)",  l: "ยังไม่เช็ค" },
    { c: "var(--slate-300)",     l: "ว่าง" },
  ];
  return (
    <div style={panelBox()}>
      <PanelHead title="แผนผังห้องเรียน" sub="แตะห้องเพื่อดูรายละเอียด"
        right={<div style={{ display: "flex", gap: 12 }}>{legend.map((g) => (
          <span key={g.l} style={{ ...TP, display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11, color: "var(--text-muted)" }}>
            <span style={{ width: 9, height: 9, borderRadius: "50%", background: g.c }} />{g.l}
          </span>
        ))}</div>} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(9, 1fr)", gap: 8 }}>
        {ROOMS.map((r) => <RoomCell key={r.no} room={r} active={sel === r.no} onClick={() => setSel(sel === r.no ? null : r.no)} />)}
      </div>
      {room && (
        <div style={{ marginTop: 14, padding: 14, background: "var(--surface-sunken)", borderRadius: "var(--radius-card)", display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 52, height: 52, borderRadius: "var(--radius-button)", background: "var(--surface-card)", border: "1px solid var(--border-color)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-latin)", fontSize: 19, fontWeight: 800, color: "var(--color-primary)", flexShrink: 0 }}>{room.no}</div>
          {room.status === "empty" ? (
            <div style={{ ...TP, fontSize: "var(--text-body)", color: "var(--text-muted)" }}>ห้องว่าง — ไม่มีคาบเรียนขณะนี้</div>
          ) : (
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ ...TP, fontSize: "var(--text-title)", fontWeight: "var(--fw-bold)", color: "var(--text-strong)" }}>{room.subject}</span>
                <BadgeP tone={room.status === "done" ? "success" : "danger"} solid>{room.status === "done" ? "เช็คแล้ว" : "ยังไม่เช็ค"}</BadgeP>
              </div>
              <div style={{ ...TP, fontSize: "var(--text-sm)", color: "var(--text-muted)", marginTop: 3 }}>{room.teacher} · {room.group} · {room.count} คน</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function TrendPanel() {
  const { LineChart, TREND_7D } = window;
  return (
    <div style={panelBox()}>
      <PanelHead title="อัตราการเช็คชื่อ 7 วัน" sub="เปอร์เซ็นต์คาบที่เช็คชื่อครบ"
        right={<span style={{ ...TP, display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 11px", borderRadius: 999, background: "var(--navy-50)", color: "var(--color-primary)", fontSize: "var(--text-caption)", fontWeight: 700 }}>เฉลี่ย 81%</span>} />
      <LineChart data={TREND_7D} />
    </div>
  );
}

Object.assign(window, { DonutPanel, RoomGridPanel, TrendPanel });
