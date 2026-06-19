/* Student profile screen */
const RMSSTUENT = window.RMSDesignSystem_d3a7be;
const { Avatar, Badge, StatusPill, Button, Card } = RMSSTUENT;

const STU = {
  name: "ด.ช.ภาณุวัฒน์ แสงสุข",
  nameEn: "Phanuwat Sangsu",
  no: "6615001015",
  seat: 15,
  class: "ปวช.2 ช่างยนต์/1",
  dept: "แผนกวิชาช่างยนต์",
  advisor: "นายสมชาย รุ่งเรือง",
  dob: "12 พฤษภาคม 2553",
  parent: "นายวิรัตน์ แสงสุข · 081-234-5678",
  address: "123 หมู่ 5 ต.พนมไพร อ.พนมไพร จ.ร้อยเอ็ด 45140",
  grade: 3.41,
  attPct: 79,
  attCount: 95,
  attTotal: 120,
  absences: 5,
  lates: 8,
  leaves: 12,
};

const MONTHLY = [
  { m: "พ.ค.", pct: 92 }, { m: "มิ.ย.", pct: 79 }, { m: "ก.ค.", pct: 0 },
  { m: "ส.ค.", pct: 0  }, { m: "ก.ย.", pct: 0  },
];

const RECENT_ABS = [
  { date: "19 มิ.ย.", subject: "ช่างยนต์เบื้องต้น", period: 3, reason: "-" },
  { date: "17 มิ.ย.", subject: "วิทยาศาสตร์",       period: 5, reason: "ลาป่วย" },
  { date: "10 มิ.ย.", subject: "พลศึกษา",           period: 2, reason: "-" },
  { date: "3 มิ.ย.",  subject: "คณิตศาสตร์",        period: 1, reason: "-" },
  { date: "27 พ.ค.",  subject: "ภาษาไทย",           period: 4, reason: "ลากิจ" },
];

const T = { fontFamily: "var(--font-sans)" };

function Section({ title, children }) {
  return (
    <div style={{ margin: "0 16px 14px" }}>
      <div style={{ ...T, fontSize: 11, fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: 10 }}>{title}</div>
      <div style={{ background: "var(--surface-card)", borderRadius: "var(--radius-card)", border: "1px solid var(--border-color)", overflow: "hidden" }}>{children}</div>
    </div>
  );
}

function Row({ label, value, mono }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "11px 14px", borderBottom: "1px solid var(--slate-100)" }}>
      <span style={{ ...T, fontSize: "var(--text-caption)", color: "var(--text-muted)" }}>{label}</span>
      <span style={{ ...T, fontSize: "var(--text-sm)", fontWeight: "var(--fw-semibold)", color: "var(--text-strong)", fontFamily: mono ? "var(--font-latin)" : "var(--font-sans)", textAlign: "right", maxWidth: "60%" }}>{value}</span>
    </div>
  );
}

function AttStat({ label, n, color }) {
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
      <span style={{ fontFamily: "var(--font-latin)", fontSize: 26, fontWeight: 800, color }}>{n}</span>
      <span style={{ ...T, fontSize: 11, color: "var(--text-muted)" }}>{label}</span>
    </div>
  );
}

function BarChart() {
  const maxP = 100;
  return (
    <div style={{ padding: "12px 14px" }}>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 70 }}>
        {MONTHLY.map((m) => {
          const h = m.pct > 0 ? (m.pct / maxP) * 56 : 0;
          const c = m.pct === 0 ? "var(--slate-200)" : m.pct >= 80 ? "var(--color-success)" : "var(--color-warning)";
          return (
            <div key={m.m} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
              <div style={{ width: "100%", height: 56, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
                <div style={{ width: "100%", height: h || 4, background: c, borderRadius: "4px 4px 0 0", transition: "height var(--dur-slow)" }} />
              </div>
              <span style={{ ...T, fontSize: 11, color: "var(--text-faint)" }}>{m.m}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function StudentProfile() {
  const [tab, setTab] = React.useState("info");
  const c = STU.attPct >= 80 ? "var(--color-success)" : "var(--color-danger)";
  const tabs = [{ k: "info", l: "ข้อมูล" }, { k: "att", l: "เช็คชื่อ" }];
  return (
    <div style={{ flex: 1, overflow: "auto", display: "flex", flexDirection: "column", background: "var(--surface-page)" }}>
      <div style={{ background: "var(--navy-800)", padding: "16px 16px 24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <Avatar name={STU.name} size={64} style={{ border: "3px solid var(--color-accent)", borderRadius: "50%" }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ ...T, fontSize: "var(--text-body)", fontWeight: "var(--fw-extrabold)", color: "#fff", lineHeight: 1.2 }}>{STU.name}</div>
            <div style={{ ...T, fontSize: "var(--text-caption)", color: "rgba(255,255,255,0.55)", marginTop: 4 }}>{STU.nameEn}</div>
            <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
              <Badge tone="primary">{STU.class}</Badge>
              <Badge tone="warning">เลขที่ {STU.seat}</Badge>
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 0, marginTop: 18, background: "rgba(255,255,255,0.08)", borderRadius: 10 }}>
          {tabs.map((t) => {
            const on = tab === t.k;
            return (
              <button key={t.k} onClick={() => setTab(t.k)} style={{ flex: 1, minHeight: 38, border: "none", cursor: "pointer", fontFamily: "var(--font-sans)", fontSize: "var(--text-sm)", fontWeight: on ? 700 : 500, color: on ? "var(--navy-900)" : "rgba(255,255,255,0.65)", background: on ? "#fff" : "transparent", borderRadius: 8, transition: "background var(--dur-fast)" }}>{t.l}</button>
            );
          })}
        </div>
      </div>

      {tab === "info" ? (
        <>
          <Section title="ข้อมูลนักเรียน">
            <Row label="รหัสประจำตัว" value={STU.no} mono />
            <Row label="ชั้นเรียน" value={STU.class} />
            <Row label="แผนก" value={STU.dept} />
            <Row label="ครูที่ปรึกษา" value={STU.advisor} />
            <Row label="วันเกิด" value={STU.dob} />
          </Section>
          <Section title="ผู้ปกครอง">
            <Row label="ชื่อ · โทร" value={STU.parent} />
            <Row label="ที่อยู่" value={STU.address} />
          </Section>
          <Section title="ผลการเรียน">
            <div style={{ padding: "14px 14px", display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 70, height: 70, borderRadius: "50%", border: `5px solid ${STU.grade >= 3.5 ? "var(--color-success)" : "var(--color-accent)"}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <span style={{ fontFamily: "var(--font-latin)", fontSize: 22, fontWeight: 800, color: "var(--text-strong)" }}>{STU.grade}</span>
              </div>
              <div>
                <div style={{ ...T, fontSize: "var(--text-body)", fontWeight: "var(--fw-bold)", color: "var(--text-strong)" }}>เกรดเฉลี่ยสะสม</div>
                <div style={{ ...T, fontSize: "var(--text-caption)", color: "var(--text-muted)", marginTop: 3 }}>ภาคเรียนที่ 1–4</div>
              </div>
            </div>
          </Section>
          <div style={{ height: 24 }} />
        </>
      ) : (
        <>
          <div style={{ margin: "14px 16px", padding: "14px", background: "var(--surface-card)", border: "1px solid var(--border-color)", borderRadius: "var(--radius-card)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
              <span style={{ ...T, fontSize: "var(--text-caption)", fontWeight: "var(--fw-bold)", color: "var(--text-muted)" }}>ภาคเรียนที่ 1/2569</span>
              <span style={{ fontFamily: "var(--font-latin)", fontSize: 28, fontWeight: 800, color: c }}>{STU.attPct}%</span>
            </div>
            <div style={{ width: "100%", height: 8, background: "var(--slate-200)", borderRadius: 999, overflow: "hidden", marginBottom: 10 }}>
              <div style={{ width: STU.attPct + "%", height: "100%", background: c, borderRadius: 999 }} />
            </div>
            <div style={{ display: "flex", gap: 0, borderTop: "1px solid var(--border-color)", paddingTop: 12, marginTop: 4 }}>
              <AttStat label="มา" n={STU.attCount} color="var(--color-success)" />
              <AttStat label="ขาด" n={STU.absences} color="var(--color-danger)" />
              <AttStat label="สาย" n={STU.lates} color="var(--color-warning)" />
              <AttStat label="ลา" n={STU.leaves} color="var(--color-info)" />
            </div>
          </div>
          <Section title="รายเดือน">
            <BarChart />
          </Section>
          <Section title="ประวัติขาดเรียน">
            {RECENT_ABS.map((a, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", borderBottom: i === RECENT_ABS.length - 1 ? "none" : "1px solid var(--slate-100)" }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--color-danger)", flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ ...T, fontSize: "var(--text-sm)", fontWeight: "var(--fw-semibold)", color: "var(--text-strong)" }}>{a.subject}</div>
                  <div style={{ ...T, fontSize: 11, color: "var(--text-faint)", marginTop: 2 }}>คาบ {a.period} · {a.reason !== "-" ? a.reason : "ไม่มีเหตุผล"}</div>
                </div>
                <span style={{ ...T, fontSize: 11, color: "var(--text-muted)", flexShrink: 0 }}>{a.date}</span>
              </div>
            ))}
          </Section>
          <div style={{ height: 24 }} />
        </>
      )}
    </div>
  );
}

window.StudentProfile = StudentProfile;
