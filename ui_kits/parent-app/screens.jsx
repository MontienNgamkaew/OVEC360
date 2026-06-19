/* Parent app screens */
const RMSP2 = window.RMSDesignSystem_d3a7be;
const { Avatar, Badge, Button, Card, StatusPill } = RMSP2;

const STUDENT = { name: "ด.ช.ภาณุวัฒน์ แสงสุข", class: "ปวช.2 ช่างยนต์/1", number: "15" };
const PARENT_NAME = "นายวิรัตน์ แสงสุข";

const DAYS = [
  { d: "จ",  date: "15", present: true  },
  { d: "อ",  date: "16", present: true  },
  { d: "พ",  date: "17", present: false },
  { d: "พฤ", date: "18", present: true  },
  { d: "ศ",  date: "19", present: null  },
];

const TIMELINE = [
  { time: "08:30–09:20", subject: "คณิตศาสตร์พื้นฐาน",    teacher: "นางขวัญตระกูล", room: "301", status: "present" },
  { time: "09:20–10:10", subject: "ภาษาอังกฤษ",           teacher: "นายประสิทธิ์",  room: "201", status: "present" },
  { time: "10:10–11:00", subject: "ช่างยนต์เบื้องต้น",    teacher: "นายสมชาย",      room: "W-1", status: "absent"  },
  { time: "11:00–11:50", subject: "ภาษาไทย",              teacher: "นางสุดา",        room: "102", status: "present" },
  { time: "13:00–13:50", subject: "วิทยาศาสตร์",          teacher: "นางสาวมาลี",    room: "103", status: "late"    },
  { time: "13:50–14:40", subject: "สังคมศึกษา",           teacher: "นางวิภา",        room: "104", status: "present" },
];

const NOTIFICATIONS = [
  { id: 1, type: "absent",  title: "ขาดเรียน: ช่างยนต์เบื้องต้น",   body: "ภาณุวัฒน์ไม่ได้เข้าเรียนคาบที่ 3", time: "10:15", date: "วันนี้", read: false },
  { id: 2, type: "late",    title: "มาสาย: วิทยาศาสตร์",            body: "มาช้ากว่ากำหนด 12 นาที",          time: "13:12", date: "วันนี้", read: false },
  { id: 3, type: "summary", title: "สรุปการเข้าเรียนสัปดาห์ที่แล้ว", body: "มา 19/20 คาบ · ขาด 1 คาบ",       time: "17:00", date: "ศุกร์", read: true  },
  { id: 4, type: "info",    title: "ประกาศวิทยาลัย",               body: "กำหนดการสอบกลางภาค 15 ก.ค. 2569",  time: "09:00", date: "พุธ",  read: true  },
];

const T = { fontFamily: "var(--font-sans)" };

function WeekBar() {
  return (
    <div style={{ display: "flex", gap: 6, padding: "14px 16px 12px" }}>
      {DAYS.map((day) => {
        const color = day.present === null ? "var(--slate-300)" : day.present ? "var(--color-success)" : "var(--color-danger)";
        const bg = day.present === null ? "var(--surface-sunken)" : day.present ? "var(--green-50)" : "var(--red-50)";
        const active = day.date === "19";
        return (
          <div key={day.d} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
            <div style={{ ...T, fontSize: 11, fontWeight: "var(--fw-medium)", color: active ? "var(--color-primary)" : "var(--text-muted)" }}>{day.d}</div>
            <div style={{ width: "100%", minWidth: 36, height: 40, borderRadius: "var(--radius-button)", background: bg, border: `1.5px solid ${active ? "var(--color-primary)" : color}20`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {day.present === null
                ? <span style={{ ...T, fontSize: 13, color: "var(--text-faint)" }}>?</span>
                : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                    {day.present ? <path d="m5 12 5 5 9-10"/> : <><path d="M18 6 6 18"/><path d="m6 6 12 12"/></>}
                  </svg>}
            </div>
            <div style={{ ...T, fontSize: 11, color: color, fontWeight: "var(--fw-bold)" }}>{day.date}</div>
          </div>
        );
      })}
    </div>
  );
}

function AttBar({ pct }) {
  const c = pct >= 80 ? "var(--color-success)" : pct >= 60 ? "var(--color-warning)" : "var(--color-danger)";
  return (
    <div style={{ margin: "0 16px 12px", padding: "12px 14px", background: "var(--surface-sunken)", borderRadius: "var(--radius-card)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 8 }}>
        <span style={{ ...T, fontSize: "var(--text-caption)", color: "var(--text-muted)", fontWeight: "var(--fw-semibold)" }}>ภาคเรียนที่ 1 · 2569</span>
        <span style={{ fontFamily: "var(--font-latin)", fontSize: "var(--text-hero)", fontWeight: 800, color: c }}>{pct}%</span>
      </div>
      <div style={{ width: "100%", height: 8, background: "var(--slate-200)", borderRadius: 999, overflow: "hidden" }}>
        <div style={{ width: pct + "%", height: "100%", background: c, borderRadius: 999 }} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
        <span style={{ ...T, fontSize: 11, color: "var(--text-faint)" }}>มา 95/120 คาบ</span>
        <span style={{ ...T, fontSize: 11, color: pct < 80 ? "var(--color-danger)" : "var(--text-faint)", fontWeight: pct < 80 ? 700 : 400 }}>{pct < 80 ? "⚠ ต่ำกว่าเกณฑ์ 80%" : "ผ่านเกณฑ์"}</span>
      </div>
    </div>
  );
}

function TLItem({ item, last }) {
  const cfg = {
    present: { color: "var(--color-success)", label: "มา",    bg: "var(--green-50)" },
    absent:  { color: "var(--color-danger)",  label: "ขาด",   bg: "var(--red-50)" },
    late:    { color: "var(--color-warning)", label: "สาย",   bg: "var(--amber-50)" },
  }[item.status];
  return (
    <div style={{ display: "flex", gap: 10, padding: "10px 16px", borderBottom: last ? "none" : "1px solid var(--slate-100)" }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3, width: 28, flexShrink: 0, paddingTop: 4 }}>
        <div style={{ width: 10, height: 10, borderRadius: "50%", background: cfg.color }} />
        {!last && <div style={{ width: 2, flex: 1, background: "var(--slate-200)" }} />}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8 }}>
          <div style={{ ...T, fontSize: "var(--text-sm)", fontWeight: "var(--fw-semibold)", color: "var(--text-strong)", lineHeight: 1.3 }}>{item.subject}</div>
          <span style={{ ...T, flexShrink: 0, fontSize: 11, fontWeight: 700, padding: "2px 8px", borderRadius: 999, background: cfg.bg, color: cfg.color }}>{cfg.label}</span>
        </div>
        <div style={{ ...T, fontSize: 11, color: "var(--text-faint)", marginTop: 3 }}>{item.time} · {item.teacher} · ห้อง {item.room}</div>
      </div>
    </div>
  );
}

function ParentHome({ onNav }) {
  const unread = NOTIFICATIONS.filter((n) => !n.read).length;
  return (
    <div style={{ flex: 1, overflow: "auto", display: "flex", flexDirection: "column", background: "var(--surface-page)" }}>
      <div style={{ background: "var(--navy-800)", padding: "16px 16px 20px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ ...T, fontSize: "var(--text-caption)", color: "rgba(255,255,255,0.55)" }}>สวัสดี</div>
            <div style={{ ...T, fontSize: "var(--text-title)", fontWeight: "var(--fw-bold)", color: "#fff" }}>{PARENT_NAME}</div>
          </div>
          <button onClick={() => onNav("notifications")} style={{ position: "relative", width: 44, height: 44, borderRadius: "50%", background: "rgba(255,255,255,0.12)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>
            {unread > 0 && <span style={{ position: "absolute", top: 8, right: 8, minWidth: 16, height: 16, borderRadius: 999, background: "var(--color-danger)", color: "#fff", fontFamily: "var(--font-latin)", fontSize: 10, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>{unread}</span>}
          </button>
        </div>
        <div style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", background: "rgba(255,255,255,0.1)", borderRadius: "var(--radius-card)" }}>
          <Avatar name={STUDENT.name} size={44} />
          <div>
            <div style={{ ...T, fontSize: "var(--text-body)", fontWeight: "var(--fw-bold)", color: "#fff" }}>{STUDENT.name}</div>
            <div style={{ ...T, fontSize: "var(--text-caption)", color: "rgba(255,255,255,0.6)", marginTop: 2 }}>เลขที่ {STUDENT.number} · {STUDENT.class}</div>
          </div>
        </div>
      </div>

      <div style={{ padding: "16px 16px 8px" }}>
        <div style={{ ...T, fontSize: "var(--text-caption)", fontWeight: "var(--fw-bold)", color: "var(--text-muted)", marginBottom: 10 }}>สัปดาห์นี้ (15–19 มิ.ย.)</div>
      </div>
      <WeekBar />
      <AttBar pct={79} />

      <div style={{ padding: "4px 16px 8px" }}>
        <div style={{ ...T, fontSize: "var(--text-caption)", fontWeight: "var(--fw-bold)", color: "var(--text-muted)", marginBottom: 4 }}>ตารางวันนี้</div>
      </div>
      <div style={{ margin: "0 16px 16px", background: "var(--surface-card)", borderRadius: "var(--radius-card)", border: "1px solid var(--border-color)", overflow: "hidden" }}>
        {TIMELINE.map((it, i) => <TLItem key={it.time} item={it} last={i === TIMELINE.length - 1} />)}
      </div>

      <div style={{ padding: "0 16px 24px", display: "flex", gap: 10 }}>
        <Button variant="secondary" style={{ flex: 1 }} onClick={() => onNav("timeline")}>ดูทั้งหมด</Button>
        <Button variant="accent" style={{ flex: 1 }}>ติดต่อวิทยาลัย</Button>
      </div>
    </div>
  );
}

function NotificationsScreen({ onBack }) {
  const [items, setItems] = React.useState(NOTIFICATIONS);
  const mark = (id) => setItems((p) => p.map((n) => n.id === id ? { ...n, read: true } : n));
  const meta = { absent: { color: "var(--color-danger)", bg: "var(--red-50)", icon: "⚠️" }, late: { color: "var(--color-warning)", bg: "var(--amber-50)", icon: "⏰" }, summary: { color: "var(--color-info)", bg: "var(--cyan-50)", icon: "📊" }, info: { color: "var(--color-primary)", bg: "var(--navy-50)", icon: "📢" } };
  return (
    <div style={{ flex: 1, overflow: "auto", display: "flex", flexDirection: "column", background: "var(--surface-page)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "14px 16px", background: "var(--surface-card)", borderBottom: "1px solid var(--border-color)" }}>
        <button onClick={onBack} style={{ width: 38, height: 38, border: "none", background: "none", cursor: "pointer", padding: 0, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "50%", color: "var(--color-primary)" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <span style={{ ...T, fontSize: "var(--text-title)", fontWeight: "var(--fw-bold)", color: "var(--text-strong)" }}>การแจ้งเตือน</span>
        <span style={{ marginLeft: "auto" }}><Badge tone="danger" solid>{items.filter((n) => !n.read).length} ใหม่</Badge></span>
      </div>
      <div style={{ padding: "12px 16px", display: "flex", flexDirection: "column", gap: 10 }}>
        {items.map((n) => {
          const m = meta[n.type];
          return (
            <div key={n.id} onClick={() => mark(n.id)} style={{ display: "flex", gap: 12, padding: "13px 14px", background: n.read ? "var(--surface-card)" : m.bg, border: `1.5px solid ${n.read ? "var(--border-color)" : m.color + "33"}`, borderRadius: "var(--radius-card)", cursor: "pointer" }}>
              <div style={{ width: 40, height: 40, borderRadius: "50%", background: m.color + "18", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{m.icon}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ ...T, display: "flex", justifyContent: "space-between", gap: 8 }}>
                  <span style={{ fontSize: "var(--text-sm)", fontWeight: "var(--fw-bold)", color: "var(--text-strong)" }}>{n.title}</span>
                  {!n.read && <span style={{ width: 8, height: 8, borderRadius: "50%", background: m.color, flexShrink: 0, marginTop: 4 }} />}
                </div>
                <div style={{ ...T, fontSize: "var(--text-caption)", color: "var(--text-body)", marginTop: 3 }}>{n.body}</div>
                <div style={{ ...T, fontSize: 11, color: "var(--text-faint)", marginTop: 5 }}>{n.date} · {n.time} น.</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ParentBottomBar({ tab, setTab }) {
  const items = [
    { key: "home",  label: "หน้าหลัก",  icon: (c) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg> },
    { key: "timeline", label: "ตาราง",   icon: (c) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg> },
    { key: "notifications", label: "แจ้งเตือน", icon: (c) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg> },
  ];
  return (
    <div style={{ height: 60, background: "var(--surface-card)", borderTop: "1px solid var(--border-color)", display: "flex" }}>
      {items.map((it) => {
        const on = tab === it.key;
        const c = on ? "var(--color-primary)" : "var(--text-faint)";
        return (
          <button key={it.key} onClick={() => setTab(it.key)} style={{ flex: 1, border: "none", background: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 3 }}>
            {it.icon(c)}
            <span style={{ fontFamily: "var(--font-sans)", fontSize: 11, fontWeight: on ? 700 : 500, color: c }}>{it.label}</span>
          </button>
        );
      })}
    </div>
  );
}

Object.assign(window, { ParentHome, NotificationsScreen, ParentBottomBar });
