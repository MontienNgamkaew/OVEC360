/* Teacher App — screens for the attendance flow. */
const RMS = window.RMSDesignSystem_d3a7be;
const { NextClassCard, StudentRow, BottomTabBar, StatCard, Badge, Switch, Button, StatusPill, PeriodTimelineItem, Avatar } = RMS;

const TEACHER = { name: "นางขวัญตระกูล ศรีจวน", initial: "ข" };
const TODAY = "วันพุธ 18 มิถุนายน 2569";

const ROSTER0 = [
  { seat: 1, name: "ภาณุวัฒน์ แสงสุข",   code: "68201010013" },
  { seat: 2, name: "สมชาย ใจดี",          code: "68201010014" },
  { seat: 3, name: "อนุชา พรหมมา",        code: "68201010015" },
  { seat: 4, name: "ธนากร บุญมี",         code: "68201010016" },
  { seat: 5, name: "ศิริพงษ์ ทองคำ",      code: "68201010017" },
  { seat: 6, name: "วีระชัย มั่นคง",       code: "68201010018" },
  { seat: 7, name: "กิตติศักดิ์ ศรีสุข",  code: "68201010019" },
  { seat: 8, name: "ปริญญา วงศ์ใหญ่",     code: "68201010020" },
];

const T = { fontFamily: "var(--font-sans)" };

function OfflineBar({ online }) {
  if (online) return null;
  return (
    <div style={{ ...T, display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
      background: "var(--amber-100)", color: "var(--amber-600)", fontSize: "var(--text-caption)",
      fontWeight: "var(--fw-semibold)", padding: "6px 12px" }}>
      <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--amber-500)" }} />
      ออฟไลน์ — บันทึกไว้ในเครื่อง จะซิงก์เมื่อออนไลน์
    </div>
  );
}

/* SCREEN 1 — Teacher Home */
function TeacherHome({ onStart, tab, setTab, online }) {
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", background: "var(--bg-app)" }}>
      <div style={{ paddingTop: 56, background: "var(--surface-card)", borderBottom: "1px solid var(--border-color)" }}>
        <OfflineBar online={online} />
        <div style={{ display: "flex", alignItems: "center", gap: 9, padding: "4px 20px 0" }}>
          <img src="../../assets/logo-phanomphrai.png" alt="วิทยาลัยการอาชีพพนมไพร" width={26} height={26} style={{ display: "block" }} />
          <span style={{ ...T, fontSize: "var(--text-caption)", fontWeight: "var(--fw-bold)", color: "var(--color-primary)", letterSpacing: "0.01em" }}>OVEC 360 · วิทยาลัยการอาชีพพนมไพร</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "8px 20px 16px" }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ ...T, fontSize: "var(--text-caption)", color: "var(--text-muted)" }}>{TODAY}</div>
            <div style={{ ...T, fontSize: "var(--text-h3)", fontWeight: "var(--fw-bold)", color: "var(--text-strong)", marginTop: 2 }}>สวัสดี {TEACHER.name}</div>
          </div>
          <Avatar name={TEACHER.name} size={46} />
        </div>
      </div>

      <div style={{ flex: 1, overflow: "auto", padding: "18px 20px 22px" }}>
        <NextClassCard subject="คณิตศาสตร์พื้นฐานอาชีพ" group="ช่างยนต์/1" level="ปวช.2"
          time="13:00 - 15:00 น." room="อาคาร 3" onStart={onStart} />

        <div style={{ ...T, fontSize: "var(--text-title)", fontWeight: "var(--fw-bold)", color: "var(--text-strong)", margin: "24px 0 12px" }}>คาบวันนี้</div>
        <div style={{ background: "var(--surface-card)", border: "1px solid var(--border-color)", borderRadius: "var(--radius-card)", boxShadow: "var(--shadow-card)", padding: 18 }}>
          <PeriodTimelineItem time="08:00 - 10:00" title="ประวัติศาสตร์ชาติไทย" subtitle="ช่างยนต์/1 · อาคาร 2"
            state="done" meta={<Badge tone="success">เช็คแล้ว</Badge>} />
          <PeriodTimelineItem time="13:00 - 15:00" title="คณิตศาสตร์พื้นฐานอาชีพ" subtitle="ช่างยนต์/1 · อาคาร 3"
            state="active" meta={<Badge tone="accent">ตอนนี้</Badge>} />
          <PeriodTimelineItem time="15:00 - 17:00" title="คณิตศาสตร์อุตสาหกรรม" subtitle="เทคนิคเครื่องกล/1 · อาคาร 4"
            state="upcoming" meta={<Badge tone="neutral">ล่วงหน้า</Badge>} last />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 16 }}>
          <StatCard value="28/258" label="นักเรียนสแกนเข้าวันนี้" tone="info" />
          <StatCard value="6" label="วิชาที่สอนภาคนี้" tone="default" />
        </div>
      </div>

      <BottomTabBar active={tab} onChange={setTab} />
    </div>
  );
}

/* SCREEN 2 — Attendance Roster */
function AttendanceRoster({ roster, setRoster, onClose, onSave, online }) {
  const present = roster.filter((s) => s.status === "present").length;
  const allPresent = () => setRoster(roster.map((s) => ({ ...s, status: "present" })));
  const setStatus = (seat, status) => setRoster(roster.map((s) => (s.seat === seat ? { ...s, status } : s)));

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", background: "var(--bg-app)" }}>
      <div style={{ paddingTop: 56, background: "var(--color-primary)", color: "#fff" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "8px 16px 14px" }}>
          <button onClick={onClose} aria-label="ปิด" style={{ width: 40, height: 40, borderRadius: "50%", border: "none", background: "rgba(255,255,255,0.14)", color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ ...T, fontSize: "var(--text-title)", fontWeight: "var(--fw-bold)" }}>คณิตศาสตร์พื้นฐานอาชีพ</div>
            <div style={{ ...T, fontSize: "var(--text-caption)", color: "var(--text-on-dark-muted)" }}>ช่างยนต์/1 · ปวช.2 · {roster.length} คน</div>
          </div>
        </div>
      </div>
      <OfflineBar online={online} />

      <div style={{ padding: "14px 20px 6px" }}>
        <button onClick={allPresent} style={{ ...T, width: "100%", height: 48, border: "1px solid var(--green-100)", borderRadius: "var(--radius-button)", background: "var(--green-50)", color: "var(--green-600)", fontSize: "var(--text-body-lg)", fontWeight: "var(--fw-bold)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5 9-10" /></svg>
          ทุกคนมา
        </button>
      </div>

      <div style={{ flex: 1, overflow: "auto", padding: "8px 16px 96px", display: "flex", flexDirection: "column", gap: 10 }}>
        {roster.map((s) => (
          <StudentRow key={s.seat} seat={s.seat} name={s.name} code={s.code} status={s.status} onChange={(st) => setStatus(s.seat, st)} />
        ))}
      </div>

      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: "14px 20px calc(14px + env(safe-area-inset-bottom, 20px))", background: "var(--surface-card)", borderTop: "1px solid var(--border-color)", boxShadow: "var(--shadow-nav)" }}>
        <button onClick={onSave} style={{ ...T, width: "100%", height: 54, border: "none", borderRadius: 10, background: "var(--color-accent)", color: "var(--color-on-accent)", fontSize: 17, fontWeight: "var(--fw-bold)", boxShadow: "var(--shadow-accent)", cursor: "pointer" }}>
          บันทึก ({present}/{roster.length} คน)
        </button>
      </div>
    </div>
  );
}

/* SCREEN 3 — Summary */
function Summary({ roster, sendMoe, setSendMoe, onConfirm, onBack, saved, online }) {
  const present = roster.filter((s) => s.status === "present").length;
  const exceptions = roster.filter((s) => s.status !== "present");

  if (saved) {
    return (
      <div style={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 18, padding: 40, background: "var(--bg-app)", textAlign: "center" }}>
        <div style={{ width: 84, height: 84, borderRadius: "50%", background: "var(--green-100)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="var(--green-600)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5 9-10" /></svg>
        </div>
        <div style={{ ...T, fontSize: "var(--text-h2)", fontWeight: "var(--fw-bold)", color: "var(--text-strong)" }}>บันทึกเรียบร้อย</div>
        <div style={{ ...T, fontSize: "var(--text-body-lg)", color: "var(--text-muted)", lineHeight: "var(--lh-normal)" }}>
          เช็คชื่อ {roster.length} คนสำเร็จ{sendMoe ? " · ส่งเข้า ศธ.02 แล้ว" : ""}<br />ผู้ปกครองของนักเรียนที่ขาดได้รับแจ้งเตือนแล้ว
        </div>
        <div style={{ marginTop: 8 }}><Button variant="primary" onClick={onConfirm}>กลับหน้าหลัก</Button></div>
      </div>
    );
  }

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", background: "var(--bg-app)" }}>
      <div style={{ paddingTop: 56, background: "var(--surface-card)", borderBottom: "1px solid var(--border-color)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 16px 14px" }}>
          <button onClick={onBack} aria-label="ย้อนกลับ" style={{ width: 40, height: 40, borderRadius: "50%", border: "none", background: "var(--surface-sunken)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--text-body)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <div style={{ ...T, fontSize: "var(--text-title)", fontWeight: "var(--fw-bold)", color: "var(--text-strong)" }}>ตรวจสอบก่อนบันทึก</div>
        </div>
      </div>
      <OfflineBar online={online} />

      <div style={{ flex: 1, overflow: "auto", padding: "18px 20px 22px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <StatCard value={present} label="มาเรียน" tone="success" filled />
          <StatCard value={exceptions.length} label="ขาด / สาย / ลา" tone="danger" filled />
        </div>

        {exceptions.length > 0 && (
          <div style={{ marginTop: 18 }}>
            <div style={{ ...T, fontSize: "var(--text-caption)", fontWeight: "var(--fw-bold)", color: "var(--text-muted)", marginBottom: 8 }}>รายการที่ไม่ปกติ</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {exceptions.map((s) => (
                <div key={s.seat} style={{ display: "flex", alignItems: "center", gap: 12, background: "var(--surface-card)", border: "1px solid var(--border-color)", borderRadius: "var(--radius-card)", padding: "10px 14px" }}>
                  <Avatar name={s.name} seat={s.seat} size={36} />
                  <div style={{ ...T, flex: 1, fontSize: "var(--text-title)", fontWeight: "var(--fw-semibold)", color: "var(--text-strong)" }}>{s.name}</div>
                  <StatusPill status={s.status} />
                </div>
              ))}
            </div>
          </div>
        )}

        <div style={{ marginTop: 18, background: "var(--surface-card)", border: "1px solid var(--border-color)", borderRadius: "var(--radius-card)", padding: "6px 16px" }}>
          <Switch checked={sendMoe} onChange={setSendMoe} label="ส่งข้อมูลเข้า ศธ.02 ออนไลน์ด้วย" />
        </div>
      </div>

      <div style={{ padding: "14px 20px calc(14px + env(safe-area-inset-bottom, 20px))", background: "var(--surface-card)", borderTop: "1px solid var(--border-color)" }}>
        <button onClick={onConfirm} style={{ ...T, width: "100%", height: 54, border: "none", borderRadius: 10, background: "var(--color-accent)", color: "var(--color-on-accent)", fontSize: 17, fontWeight: "var(--fw-bold)", boxShadow: "var(--shadow-accent)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5 9-10" /></svg>
          ยืนยันบันทึก
        </button>
      </div>
    </div>
  );
}

Object.assign(window, { TeacherHome, AttendanceRoster, Summary, ROSTER0 });
