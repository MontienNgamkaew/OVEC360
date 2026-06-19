/* Login screen for OVEC 360 */
const RMSLO = window.RMSDesignSystem_d3a7be;
const { Button, Input, Badge } = RMSLO;

const ROLES = [
  { key: "teacher",  label: "ครู",          icon: "👨‍🏫", color: "var(--color-primary)" },
  { key: "director", label: "ผู้อำนวยการ",  icon: "🏛️",  color: "var(--color-accent)" },
  { key: "parent",   label: "ผู้ปกครอง",    icon: "👨‍👩‍👦", color: "var(--color-info)" },
  { key: "student",  label: "นักเรียน",     icon: "🎓",  color: "var(--color-success)" },
];

function LoginScreen({ onLogin }) {
  const [role, setRole] = React.useState("teacher");
  const [user, setUser] = React.useState("");
  const [pass, setPass] = React.useState("");
  const [err, setErr] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const dest = {
    teacher:  "../teacher-app/index.html",
    director: "../admin-dashboard/index.html",
    parent:   "../parent-app/index.html",
    student:  "../student-profile/index.html",
  };

  const submit = (e) => {
    e.preventDefault();
    if (!user.trim() || !pass.trim()) { setErr("กรุณากรอกชื่อผู้ใช้และรหัสผ่าน"); return; }
    setErr(""); setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLogin(dest[role]);
    }, 800);
  };

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(160deg, var(--navy-900) 0%, var(--navy-700) 55%, var(--navy-600) 100%)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24, fontFamily: "var(--font-sans)" }}>
      <div style={{ width: "100%", maxWidth: 440 }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <img src="../../assets/logo-phanomphrai.png" alt="ตราวิทยาลัย" width={72} height={72} style={{ display: "block", margin: "0 auto 16px" }} />
          <div style={{ fontFamily: "var(--font-latin)", fontSize: 28, fontWeight: 800, color: "var(--color-accent)", letterSpacing: "-0.01em" }}>OVEC 360</div>
          <div style={{ fontSize: "var(--text-body)", color: "rgba(255,255,255,0.65)", marginTop: 4 }}>วิทยาลัยการอาชีพพนมไพร</div>
        </div>

        <form onSubmit={submit} style={{ background: "var(--surface-card)", borderRadius: "var(--radius-lg)", padding: 28, display: "flex", flexDirection: "column", gap: 20, boxShadow: "var(--shadow-overlay)" }}>
          <div>
            <div style={{ fontSize: "var(--text-caption)", fontWeight: "var(--fw-bold)", color: "var(--text-muted)", marginBottom: 10 }}>เข้าสู่ระบบในฐานะ</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {ROLES.map((r) => {
                const on = role === r.key;
                return (
                  <button type="button" key={r.key} onClick={() => setRole(r.key)} style={{
                    display: "flex", alignItems: "center", gap: 10, padding: "10px 14px",
                    border: `2px solid ${on ? r.color : "var(--border-color)"}`,
                    borderRadius: "var(--radius-button)", cursor: "pointer",
                    background: on ? r.color + "14" : "var(--surface-sunken)",
                    fontFamily: "var(--font-sans)", fontWeight: on ? "var(--fw-bold)" : "var(--fw-medium)",
                    fontSize: "var(--text-sm)", color: on ? r.color : "var(--text-body)",
                    transition: "border-color var(--dur-fast), background var(--dur-fast)",
                  }}>
                    <span style={{ fontSize: 20 }}>{r.icon}</span>
                    {r.label}
                    {on ? <span style={{ marginLeft: "auto", width: 8, height: 8, borderRadius: "50%", background: r.color }} /> : null}
                  </button>
                );
              })}
            </div>
          </div>

          <Input label="ชื่อผู้ใช้ (Username)" placeholder="ป้อนชื่อผู้ใช้" value={user}
            onChange={(e) => setUser(e.target.value)} />
          <Input label="รหัสผ่าน (Password)" type="password" placeholder="ป้อนรหัสผ่าน" value={pass}
            onChange={(e) => setPass(e.target.value)} />

          {err ? <div style={{ padding: "10px 14px", background: "var(--red-50)", border: "1px solid var(--red-200)", borderRadius: "var(--radius-button)", fontSize: "var(--text-caption)", color: "var(--red-600)", fontWeight: "var(--fw-medium)" }}>{err}</div> : null}

          <Button variant="accent" size="lg" loading={loading} style={{ width: "100%" }}>
            {loading ? "กำลังเข้าสู่ระบบ…" : "เข้าสู่ระบบ"}
          </Button>

          <div style={{ display: "flex", gap: 8, justifyContent: "space-between", marginTop: -4 }}>
            <button type="button" style={{ background: "none", border: "none", padding: 0, cursor: "pointer", fontSize: "var(--text-caption)", color: "var(--text-muted)", fontFamily: "var(--font-sans)" }}>ลืมรหัสผ่าน?</button>
            <button type="button" style={{ background: "none", border: "none", padding: 0, cursor: "pointer", fontSize: "var(--text-caption)", color: "var(--color-primary)", fontWeight: "var(--fw-semibold)", fontFamily: "var(--font-sans)" }}>สมัครบัญชีใหม่</button>
          </div>
        </form>

        <div style={{ textAlign: "center", marginTop: 20, fontSize: 12, color: "rgba(255,255,255,0.35)" }}>
          ระบบบริหารจัดการวิทยาลัย OVEC 360 v1.0
        </div>
      </div>
    </div>
  );
}

window.LoginScreen = LoginScreen;
