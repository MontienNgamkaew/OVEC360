/* Admin Dashboard — layout shell + panels. */
const RMSA = window.RMSDesignSystem_d3a7be;
const { StatCard, Badge, Avatar, Button, StatusPill } = RMSA;
const TA = { fontFamily: "var(--font-sans)" };

const I = {
  dash:     (c) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>,
  teacher:  (c) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="7" r="3.2"/><path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6"/></svg>,
  student:  (c) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4 2 9l10 5 10-5-10-5Z"/><path d="M6 11v4.5c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5V11"/></svg>,
  check:    (c) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="m8 12 2.5 2.5L16 9"/></svg>,
  report:   (c) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2.5h8l4 4V21a.5.5 0 0 1-.5.5h-11A.5.5 0 0 1 6 21V2.5Z"/><path d="M14 2.5v4h4M9 13h6M9 17h6"/></svg>,
  settings: (c) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 13.5a7.9 7.9 0 0 0 0-3l1.7-1.3-2-3.4-2 .8a7.6 7.6 0 0 0-2.6-1.5L14 2h-4l-.5 2.1a7.6 7.6 0 0 0-2.6 1.5l-2-.8-2 3.4L4.6 10.5a7.9 7.9 0 0 0 0 3l-1.7 1.3 2 3.4 2-.8a7.6 7.6 0 0 0 2.6 1.5L10 22h4l.5-2.1a7.6 7.6 0 0 0 2.6-1.5l2 .8 2-3.4-1.7-1.3Z"/></svg>,
  bell:     (c) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>,
  search:   (c) => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4-4"/></svg>,
};

const NAV_ITEMS = [
  { key: "dashboard",  label: "ภาพรวม",   icon: "dash" },
  { key: "teachers",   label: "ครู",       icon: "teacher" },
  { key: "students",   label: "นักเรียน",  icon: "student" },
  { key: "attendance", label: "เช็คชื่อ",  icon: "check" },
  { key: "reports",    label: "รายงาน",    icon: "report" },
  { key: "settings",   label: "ตั้งค่า",   icon: "settings" },
];

function TopNav() {
  return (
    <header style={{ ...TA, height: 64, flexShrink: 0, background: "var(--surface-card)", borderBottom: "1px solid var(--border-color)", display: "flex", alignItems: "center", gap: 20, padding: "0 24px", position: "sticky", top: 0, zIndex: 20 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
        <img src="../../assets/logo-phanomphrai.png" alt="ตราวิทยาลัย" width={36} height={36} style={{ display: "block" }} />
        <div style={{ lineHeight: 1.2 }}>
          <div style={{ fontSize: "var(--text-title)", fontWeight: "var(--fw-extrabold)", color: "var(--color-primary)", whiteSpace: "nowrap" }}>OVEC&nbsp;360</div>
          <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: -1 }}>วิทยาลัยการอาชีพพนมไพร</div>
        </div>
      </div>
      <div style={{ flex: 1, maxWidth: 360, marginLeft: 16, display: "flex", alignItems: "center", gap: 9, height: 40, padding: "0 14px", background: "var(--surface-sunken)", borderRadius: "var(--radius-input)" }}>
        {I.search("var(--text-faint)")}
        <input placeholder="ค้นหาครู นักเรียน หรือห้องเรียน" style={{ flex: 1, border: "none", outline: "none", background: "transparent", fontFamily: "var(--font-sans)", fontSize: "var(--text-sm)", color: "var(--text-strong)" }} />
      </div>
      <div style={{ flex: 1 }} />
      <button aria-label="แจ้งเตือน" style={{ position: "relative", width: 44, height: 44, borderRadius: "50%", border: "none", background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
        {I.bell("var(--text-body)")}
        <span style={{ position: "absolute", top: 7, right: 7, minWidth: 17, height: 17, padding: "0 4px", borderRadius: 999, background: "var(--color-danger)", color: "#fff", fontFamily: "var(--font-latin)", fontSize: 10, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", border: "2px solid var(--surface-card)" }}>3</span>
      </button>
      <div style={{ display: "flex", alignItems: "center", gap: 10, paddingLeft: 8, borderLeft: "1px solid var(--border-color)" }}>
        <Avatar name={window.ADMIN.name} size={38} />
        <div style={{ lineHeight: 1.25 }}>
          <div style={{ fontSize: "var(--text-sm)", fontWeight: "var(--fw-bold)", color: "var(--text-strong)" }}>{window.ADMIN.name}</div>
          <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{window.ADMIN.role}</div>
        </div>
      </div>
    </header>
  );
}

function Sidebar({ active, onChange }) {
  return (
    <nav style={{ ...TA, width: 232, flexShrink: 0, background: "var(--navy-800)", display: "flex", flexDirection: "column", padding: "18px 14px", gap: 4 }}>
      <div style={{ fontFamily: "var(--font-latin)", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", fontWeight: 700, padding: "6px 12px 8px" }}>เมนูหลัก</div>
      {NAV_ITEMS.map((it) => {
        const on = active === it.key;
        return (
          <button key={it.key} onClick={() => onChange(it.key)} style={{
            display: "flex", alignItems: "center", gap: 12, minHeight: 46, padding: "0 14px",
            border: "none", borderRadius: "var(--radius-button)", cursor: "pointer", textAlign: "left",
            background: on ? "var(--color-accent)" : "transparent",
            color: on ? "var(--navy-900)" : "rgba(255,255,255,0.78)",
            fontFamily: "var(--font-sans)", fontSize: "var(--text-body)", fontWeight: on ? "var(--fw-bold)" : "var(--fw-medium)",
            transition: "background var(--dur-fast)",
          }}>
            {I[it.icon](on ? "var(--navy-900)" : "rgba(255,255,255,0.78)")}
            {it.label}
          </button>
        );
      })}
      <div style={{ flex: 1 }} />
      <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: "var(--radius-card)", padding: 14 }}>
        <div style={{ fontSize: "var(--text-caption)", fontWeight: "var(--fw-bold)", color: "#fff" }}>ภาคเรียนที่ 1/2569</div>
        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.55)", marginTop: 3 }}>นักเรียน 258 · ครู 39</div>
      </div>
    </nav>
  );
}

function cardBox() {
  return { background: "var(--surface-card)", border: "1px solid var(--border-color)", borderRadius: "var(--radius-card)", boxShadow: "var(--shadow-card)", padding: 18, display: "flex", flexDirection: "column" };
}
function bigNum(c) { return { fontFamily: "var(--font-latin)", fontSize: 36, fontWeight: 800, color: c, lineHeight: 1, letterSpacing: "-0.01em" }; }
function RowHead({ label, dotColor, right }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
      <span style={{ ...TA, display: "inline-flex", alignItems: "center", gap: 7, fontSize: "var(--text-caption)", fontWeight: "var(--fw-semibold)", color: "var(--text-muted)" }}>
        <span style={{ width: 8, height: 8, borderRadius: "50%", background: dotColor }} />{label}
      </span>
      {right}
    </div>
  );
}
function LiveDot() {
  return <span style={{ ...TA, display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11, fontWeight: 700, color: "var(--color-info)" }}><span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--color-info)" }} />LIVE</span>;
}
function Trend({ dir, text, good }) {
  const color = good ? "var(--color-success)" : dir === "down" ? "var(--color-danger)" : "var(--text-muted)";
  return (
    <span style={{ ...TA, display: "inline-flex", alignItems: "center", gap: 5, fontSize: "var(--text-caption)", color, fontWeight: "var(--fw-medium)" }}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        {dir === "down" ? <><path d="M7 7l10 10"/><path d="M17 9v8h-8"/></> : <><path d="M7 17 17 7"/><path d="M9 7h8v8"/></>}
      </svg>
      {text}
    </span>
  );
}

function StatRow({ onShowPending }) {
  const { ProgressBar } = window;
  return (
    <div className="rms-stats" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
      <div style={cardBox()}>
        <RowHead label="เช็คชื่อแล้ววันนี้" dotColor="var(--color-success)" />
        <div style={{ display: "flex", alignItems: "baseline", gap: 6, margin: "6px 0 12px" }}>
          <span style={bigNum("var(--color-success)")}>12</span>
          <span style={{ ...TA, fontSize: "var(--text-body)", color: "var(--text-muted)" }}>/ 18 คาบ</span>
        </div>
        <ProgressBar value={12} max={18} color="var(--color-success)" />
      </div>
      <button onClick={onShowPending} style={{ ...cardBox(), textAlign: "left", cursor: "pointer" }}>
        <RowHead label="ยังไม่เช็คชื่อ" dotColor="var(--color-danger)" right={<Badge tone="danger" solid>ด่วน</Badge>} />
        <div style={{ display: "flex", alignItems: "baseline", gap: 6, margin: "6px 0 12px" }}>
          <span style={bigNum("var(--color-danger)")}>6</span>
          <span style={{ ...TA, fontSize: "var(--text-body)", color: "var(--text-muted)" }}>คาบ</span>
        </div>
        <span style={{ ...TA, fontSize: "var(--text-caption)", color: "var(--color-danger)", fontWeight: "var(--fw-semibold)" }}>แตะเพื่อดูรายชื่อครู →</span>
      </button>
      <div style={cardBox()}>
        <RowHead label="นักเรียนขาดเรียน" dotColor="var(--color-warning)" />
        <div style={{ display: "flex", alignItems: "baseline", gap: 6, margin: "6px 0 10px" }}>
          <span style={bigNum("var(--text-strong)")}>39</span>
          <span style={{ ...TA, fontSize: "var(--text-body)", color: "var(--text-muted)" }}>คน · 15%</span>
        </div>
        <Trend dir="down" text="ลดลง 4% จากสัปดาห์ที่แล้ว" good />
      </div>
      <div style={cardBox()}>
        <RowHead label="สแกนเข้าวิทยาลัย" dotColor="var(--color-info)" right={<LiveDot />} />
        <div style={{ display: "flex", alignItems: "baseline", gap: 6, margin: "6px 0 10px" }}>
          <span style={bigNum("var(--color-info)")}>28</span>
          <span style={{ ...TA, fontSize: "var(--text-body)", color: "var(--text-muted)" }}>/ 258 · 11%</span>
        </div>
        <Trend dir="up" text="กำลังทยอยสแกนเข้า" />
      </div>
    </div>
  );
}

function TeacherTable({ rows, notified, onNotify, onNotifyAll }) {
  return (
    <div style={cardBox()}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
        <div>
          <div style={{ ...TA, fontSize: "var(--text-title)", fontWeight: "var(--fw-bold)", color: "var(--text-strong)" }}>ครูที่ยังไม่เช็คชื่อ</div>
          <div style={{ ...TA, fontSize: "var(--text-caption)", color: "var(--text-muted)", marginTop: 2 }}>คาบ 5 · {rows.length} รายการ</div>
        </div>
        <Button variant="accent" size="sm" onClick={onNotifyAll}>แจ้งเตือนทั้งหมด</Button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1.4fr 1fr 0.7fr 0.7fr auto", gap: 0, fontFamily: "var(--font-sans)" }}>
        {["ครู", "วิชา", "กลุ่ม", "คาบ", "เวลา", ""].map((h, i) => (
          <div key={i} style={{ fontSize: 12, fontWeight: 700, color: "var(--text-faint)", padding: "0 8px 10px", borderBottom: "1px solid var(--border-color)", textAlign: i >= 3 && i < 5 ? "center" : "left" }}>{h}</div>
        ))}
        {rows.map((r, idx) => {
          const done = notified.includes(r.name);
          const cell = { fontSize: "var(--text-sm)", color: "var(--text-body)", padding: "12px 8px", borderBottom: idx === rows.length - 1 ? "none" : "1px solid var(--slate-100)", display: "flex", alignItems: "center" };
          return (
            <React.Fragment key={r.name}>
              <div style={{ ...cell, gap: 10 }}><Avatar name={r.name} size={32} /><span style={{ fontWeight: "var(--fw-semibold)", color: "var(--text-strong)" }}>{r.name}</span></div>
              <div style={cell}>{r.subject}</div>
              <div style={cell}><Badge tone="primary">{r.group}</Badge></div>
              <div style={{ ...cell, justifyContent: "center", fontFamily: "var(--font-latin)" }}>{r.period}</div>
              <div style={{ ...cell, justifyContent: "center", fontFamily: "var(--font-latin)", color: "var(--text-muted)" }}>{r.time}</div>
              <div style={{ ...cell, justifyContent: "flex-end" }}>
                {done ? (
                  <span style={{ ...TA, display: "inline-flex", alignItems: "center", gap: 5, fontSize: "var(--text-caption)", fontWeight: 700, color: "var(--color-success)" }}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5 9-10"/></svg>แจ้งแล้ว
                  </span>
                ) : (
                  <Button variant="secondary" size="sm" onClick={() => onNotify(r.name)}>แจ้งเตือน</Button>
                )}
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}

function NotificationPanel({ filter, setFilter }) {
  const FILTERS = [{ k: "all", l: "ทั้งหมด" }, { k: "absent", l: "ขาดเรียน" }, { k: "pending", l: "ยังไม่เช็ค" }];
  const feed = window.FEED.filter((f) => filter === "all" || f.type === filter);
  const meta = {
    absent:  { color: "var(--color-danger)",  soft: "var(--red-50)" },
    pending: { color: "var(--color-warning)", soft: "var(--amber-50)" },
    done:    { color: "var(--color-success)", soft: "var(--green-50)" },
  };
  return (
    <aside style={{ ...TA, width: 320, flexShrink: 0, background: "var(--surface-card)", borderLeft: "1px solid var(--border-color)", display: "flex", flexDirection: "column", height: "100%" }}>
      <div style={{ padding: "20px 20px 14px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontSize: "var(--text-title)", fontWeight: "var(--fw-bold)", color: "var(--text-strong)" }}>การแจ้งเตือน</div>
          <LiveDot />
        </div>
        <div style={{ display: "flex", gap: 6, marginTop: 14 }}>
          {FILTERS.map((f) => {
            const on = filter === f.k;
            return (
              <button key={f.k} onClick={() => setFilter(f.k)} style={{
                flex: 1, minHeight: 34, padding: "0 6px", border: "none", borderRadius: 999, cursor: "pointer",
                background: on ? "var(--color-primary)" : "var(--surface-sunken)",
                color: on ? "#fff" : "var(--text-muted)",
                fontFamily: "var(--font-sans)", fontSize: 12, fontWeight: on ? 700 : 500,
              }}>{f.l}</button>
            );
          })}
        </div>
      </div>
      <div style={{ flex: 1, overflow: "auto", padding: "0 16px 20px", display: "flex", flexDirection: "column", gap: 8 }}>
        {feed.map((f, i) => {
          const m = meta[f.type] || meta.done;
          return (
            <div key={i} style={{ display: "flex", gap: 11, padding: "12px 12px", background: m.soft, borderRadius: "var(--radius-card)", border: `1px solid ${m.soft}` }}>
              <span style={{ width: 9, height: 9, borderRadius: "50%", background: m.color, marginTop: 5, flexShrink: 0 }} />
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ fontSize: "var(--text-sm)", fontWeight: "var(--fw-semibold)", color: "var(--text-strong)", lineHeight: 1.4 }}>{f.text}</div>
                <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>{f.meta}</div>
                <div style={{ fontSize: 11, color: "var(--text-faint)", marginTop: 5, fontFamily: "var(--font-latin)" }}>{f.time} · {f.ago}</div>
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}

Object.assign(window, { TopNav, Sidebar, StatRow, TeacherTable, NotificationPanel });
