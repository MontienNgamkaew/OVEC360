/**
 * OVEC 360 Design System Bundle
 * Exposes window.RMSDesignSystem_d3a7be with all components.
 * Uses React from global (loaded separately via CDN).
 */
(function () {
  "use strict";
  const R = window.React;
  const h = R.createElement;

  /* ============================================================
     ATT_STATUS — shared attendance config
     ============================================================ */
  const ATT_STATUS = {
    present: { label: "มา",  color: "var(--status-present)", soft: "var(--green-100)", text: "var(--green-600)" },
    absent:  { label: "ขาด", color: "var(--status-absent)",  soft: "var(--red-100)",   text: "var(--red-600)" },
    late:    { label: "สาย", color: "var(--status-late)",    soft: "var(--amber-100)", text: "var(--amber-600)" },
    leave:   { label: "ลา",  color: "var(--status-leave)",   soft: "var(--cyan-100)",  text: "var(--cyan-600)" },
  };

  /* ============================================================
     Avatar
     ============================================================ */
  function Avatar({ src = null, name = "", seat = null, size = 44, tone = "auto", style = {} }) {
    const palette = [
      ["var(--navy-100)", "var(--navy-700)"],
      ["var(--gold-100)", "var(--gold-700)"],
      ["var(--cyan-100)", "var(--cyan-600)"],
      ["var(--green-100)", "var(--green-600)"],
    ];
    const initials = name ? name.trim().split(/\s+/).slice(0, 1).map((w) => w[0]).join("") : "";
    const label = seat != null ? String(seat) : initials;
    let idx = 0;
    for (let i = 0; i < (name || "").length; i++) idx = (idx + name.charCodeAt(i)) % palette.length;
    const [bg, fg] = tone === "auto" ? palette[idx] : palette[0];
    return h("div", {
      style: {
        width: size, height: size, flexShrink: 0, borderRadius: "50%", overflow: "hidden",
        background: src ? "var(--slate-200)" : bg,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "var(--font-latin)", fontWeight: "var(--fw-bold)",
        fontSize: size * 0.4, color: fg, ...style,
      },
    }, src ? h("img", { src, alt: name, style: { width: "100%", height: "100%", objectFit: "cover" } }) : label);
  }

  /* ============================================================
     Badge
     ============================================================ */
  function Badge({ tone = "neutral", solid = false, children, style = {} }) {
    const map = {
      neutral: { soft: ["var(--slate-100)", "var(--slate-600)"], solid: ["var(--slate-600)", "#fff"] },
      primary: { soft: ["var(--navy-50)", "var(--navy-700)"],    solid: ["var(--navy-700)", "#fff"] },
      accent:  { soft: ["var(--gold-50)", "var(--gold-700)"],    solid: ["var(--gold-500)", "var(--navy-900)"] },
      success: { soft: ["var(--green-100)", "var(--green-600)"], solid: ["var(--green-500)", "#fff"] },
      danger:  { soft: ["var(--red-100)", "var(--red-600)"],     solid: ["var(--red-500)", "#fff"] },
      warning: { soft: ["var(--amber-100)", "var(--amber-600)"], solid: ["var(--amber-500)", "#fff"] },
      info:    { soft: ["var(--cyan-100)", "var(--cyan-600)"],   solid: ["var(--cyan-500)", "#fff"] },
    };
    const [bg, fg] = (map[tone] || map.neutral)[solid ? "solid" : "soft"];
    return h("span", {
      style: {
        display: "inline-flex", alignItems: "center", gap: "5px",
        padding: "3px 10px", background: bg, color: fg,
        fontFamily: "var(--font-sans)", fontSize: "var(--text-caption)",
        fontWeight: "var(--fw-semibold)", lineHeight: 1.4,
        borderRadius: "var(--radius-pill)", whiteSpace: "nowrap", ...style,
      },
    }, children);
  }

  /* ============================================================
     Button
     ============================================================ */
  function Button({ variant = "primary", size = "md", fullWidth = false, disabled = false, iconLeft = null, iconRight = null, children, style = {}, onClick, ...rest }) {
    const sizes = {
      sm: { height: 36, padding: "0 14px", font: "var(--text-sm)", radius: "var(--radius-button)" },
      md: { height: 44, padding: "0 20px", font: "var(--text-body-lg)", radius: "var(--radius-button)" },
      lg: { height: 54, padding: "0 26px", font: "17px", radius: "10px" },
    };
    const s = sizes[size] || sizes.md;
    const variants = {
      primary:   { background: "var(--color-primary)",  color: "var(--color-on-primary)", border: "1px solid var(--color-primary)", boxShadow: "var(--shadow-card)" },
      accent:    { background: "var(--color-accent)",   color: "var(--color-on-accent)",  border: "1px solid var(--color-accent)", boxShadow: "var(--shadow-accent)", fontWeight: "var(--fw-bold)" },
      secondary: { background: "var(--surface-card)",   color: "var(--color-primary)",    border: "1px solid var(--border-strong)" },
      ghost:     { background: "transparent",           color: "var(--color-primary)",    border: "1px solid transparent" },
      danger:    { background: "var(--color-danger)",   color: "#fff",                    border: "1px solid var(--color-danger)" },
    };
    const v = variants[variant] || variants.primary;
    return h("button", {
      disabled, onClick,
      style: {
        display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px",
        minHeight: s.height, height: s.height, minWidth: "var(--touch-min)",
        padding: s.padding, width: fullWidth ? "100%" : "auto",
        fontFamily: "var(--font-sans)", fontSize: s.font,
        fontWeight: v.fontWeight || "var(--fw-semibold)", lineHeight: 1,
        borderRadius: s.radius, cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        transition: "filter var(--dur-fast), transform var(--dur-fast)",
        WebkitTapHighlightColor: "transparent", ...v, ...style,
      },
      onMouseDown: (e) => { if (!disabled) e.currentTarget.style.transform = "scale(0.97)"; },
      onMouseUp:   (e) => { e.currentTarget.style.transform = "scale(1)"; },
      onMouseLeave:(e) => { e.currentTarget.style.transform = "scale(1)"; },
      ...rest,
    }, iconLeft, children, iconRight);
  }

  /* ============================================================
     Card
     ============================================================ */
  function Card({ children, style = {}, padding = 20 }) {
    return h("div", {
      style: {
        background: "var(--surface-card)", border: "1px solid var(--border-color)",
        borderRadius: "var(--radius-card)", boxShadow: "var(--shadow-card)",
        padding, ...style,
      },
    }, children);
  }

  /* ============================================================
     StatCard
     ============================================================ */
  function StatCard({ value, label, tone = "default", filled = false, icon = null, style = {} }) {
    const toneColor = {
      default: "var(--color-primary)", success: "var(--color-success)",
      danger: "var(--color-danger)", warning: "var(--color-warning)",
      info: "var(--color-info)", accent: "var(--color-accent)",
    }[tone] || "var(--color-primary)";
    const fillBg = {
      default: "var(--color-primary)", success: "var(--green-600)",
      danger: "var(--red-600)", warning: "var(--amber-600)",
      info: "var(--cyan-600)", accent: "var(--gold-600)",
    }[tone];
    return h("div", {
      style: {
        background: filled ? fillBg : "var(--surface-card)",
        border: filled ? "none" : "1px solid var(--border-color)",
        borderRadius: "var(--radius-card)", boxShadow: "var(--shadow-card)",
        padding: "16px 18px", display: "flex", flexDirection: "column", gap: "2px", ...style,
      },
    },
      icon ? h("div", { style: { marginBottom: 4, color: filled ? "rgba(255,255,255,0.9)" : toneColor } }, icon) : null,
      h("div", { style: { fontFamily: "var(--font-latin)", fontSize: "var(--text-display)", fontWeight: "var(--fw-extrabold)", lineHeight: 1.05, letterSpacing: "var(--ls-tight)", color: filled ? "#fff" : toneColor } }, value),
      h("div", { style: { fontFamily: "var(--font-sans)", fontSize: "var(--text-caption)", fontWeight: "var(--fw-medium)", color: filled ? "rgba(255,255,255,0.82)" : "var(--text-muted)" } }, label),
    );
  }

  /* ============================================================
     Input
     ============================================================ */
  function Input({ label = null, hint = null, error = null, iconLeft = null, id, style = {}, ...rest }) {
    const [focused, setFocused] = R.useState(false);
    const borderColor = error ? "var(--color-danger)" : focused ? "var(--navy-500)" : "var(--border-strong)";
    return h("div", { style: { display: "flex", flexDirection: "column", gap: "6px", width: "100%" } },
      label ? h("label", { htmlFor: id, style: { fontFamily: "var(--font-sans)", fontSize: "var(--text-caption)", fontWeight: "var(--fw-semibold)", color: "var(--text-body)" } }, label) : null,
      h("div", {
        style: {
          display: "flex", alignItems: "center", gap: "8px", height: 46, padding: "0 14px",
          background: "var(--surface-card)", border: `1px solid ${borderColor}`,
          borderRadius: "var(--radius-input)", boxShadow: focused ? "var(--focus-ring)" : "none",
          transition: "border-color var(--dur-fast), box-shadow var(--dur-fast)",
        },
      },
        iconLeft ? h("span", { style: { color: "var(--text-faint)", display: "flex" } }, iconLeft) : null,
        h("input", {
          id, onFocus: () => setFocused(true), onBlur: () => setFocused(false),
          style: { flex: 1, border: "none", outline: "none", background: "transparent", fontFamily: "var(--font-sans)", fontSize: "var(--text-body-lg)", color: "var(--text-strong)", minWidth: 0, ...style },
          ...rest,
        }),
      ),
      error ? h("span", { style: { fontFamily: "var(--font-sans)", fontSize: "var(--text-caption)", color: "var(--color-danger)" } }, error)
        : hint ? h("span", { style: { fontFamily: "var(--font-sans)", fontSize: "var(--text-caption)", color: "var(--text-muted)" } }, hint)
        : null,
    );
  }

  /* ============================================================
     Switch
     ============================================================ */
  function Switch({ checked = false, onChange, disabled = false, label = null, style = {} }) {
    const toggle = () => { if (!disabled && onChange) onChange(!checked); };
    const control = h("span", {
      role: "switch", "aria-checked": checked, onClick: toggle,
      style: {
        position: "relative", width: 52, height: 32, flexShrink: 0,
        borderRadius: "var(--radius-pill)",
        background: checked ? "var(--color-success)" : "var(--slate-300)",
        cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.5 : 1,
        transition: "background var(--dur-normal) var(--ease-standard)",
        WebkitTapHighlightColor: "transparent", display: "inline-block",
      },
    },
      h("span", {
        style: {
          position: "absolute", top: 3, left: checked ? 23 : 3,
          width: 26, height: 26, borderRadius: "50%", background: "#fff",
          boxShadow: "0 1px 3px rgba(0,0,0,0.25)",
          transition: "left var(--dur-normal) var(--ease-standard)",
        },
      }),
    );
    if (!label) return control;
    return h("label", {
      style: {
        display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px",
        minHeight: "var(--touch-min)", cursor: disabled ? "not-allowed" : "pointer", ...style,
      },
    },
      h("span", { style: { fontFamily: "var(--font-sans)", fontSize: "var(--text-body-lg)", color: "var(--text-body)" } }, label),
      control,
    );
  }

  /* ============================================================
     StatusPill
     ============================================================ */
  function StatusPill({ status = "present", size = "md", dotOnly = false, style = {} }) {
    const s = ATT_STATUS[status] || ATT_STATUS.present;
    const dot = size === "sm" ? 8 : 10;
    if (dotOnly) return h("span", { style: { width: dot, height: dot, borderRadius: "50%", background: s.color, display: "inline-block", ...style } });
    return h("span", {
      style: {
        display: "inline-flex", alignItems: "center", gap: "6px",
        padding: size === "sm" ? "2px 9px" : "4px 11px",
        background: s.soft, color: s.text,
        fontFamily: "var(--font-sans)", fontSize: size === "sm" ? "var(--text-caption)" : "var(--text-sm)",
        fontWeight: "var(--fw-semibold)", borderRadius: "var(--radius-pill)", ...style,
      },
    },
      h("span", { style: { width: dot, height: dot, borderRadius: "50%", background: s.color } }),
      s.label,
    );
  }

  /* ============================================================
     AttendanceToggle
     ============================================================ */
  const ATT_ORDER = ["present", "absent", "late", "leave"];
  function AttendanceToggle({ value = "present", onChange, style = {} }) {
    return h("div", {
      style: {
        display: "inline-flex", gap: "4px", padding: "4px",
        background: "var(--surface-sunken)", borderRadius: "var(--radius-pill)", ...style,
      },
    }, ATT_ORDER.map((key) => {
      const s = ATT_STATUS[key];
      const active = value === key;
      return h("button", {
        key,
        onClick: () => onChange && onChange(key),
        style: {
          minWidth: 44, height: 36, padding: "0 12px", border: "none",
          borderRadius: "var(--radius-pill)",
          background: active ? s.color : "transparent",
          color: active ? "#fff" : "var(--text-muted)",
          fontFamily: "var(--font-sans)", fontSize: "var(--text-sm)",
          fontWeight: active ? "var(--fw-bold)" : "var(--fw-medium)",
          cursor: "pointer",
          transition: "background var(--dur-fast), color var(--dur-fast)",
          WebkitTapHighlightColor: "transparent",
        },
      }, s.label);
    }));
  }

  /* ============================================================
     StudentRow
     ============================================================ */
  function StudentRow({ seat, name, code = null, photo = null, status = "present", onChange, style = {} }) {
    return h("div", {
      style: {
        display: "flex", alignItems: "center", gap: "12px",
        padding: "10px 14px", minHeight: "var(--touch-min)",
        background: "var(--surface-card)", border: "1px solid var(--border-color)",
        borderRadius: "var(--radius-card)", ...style,
      },
    },
      h("span", { style: { width: 24, textAlign: "center", flexShrink: 0, fontFamily: "var(--font-latin)", fontSize: "var(--text-sm)", fontWeight: "var(--fw-semibold)", color: "var(--text-faint)" } }, seat),
      h(Avatar, { src: photo, name, size: 40 }),
      h("div", { style: { flex: 1, minWidth: 0 } },
        h("div", { style: { fontFamily: "var(--font-sans)", fontSize: "var(--text-title)", fontWeight: "var(--fw-semibold)", color: "var(--text-strong)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" } }, name),
        code ? h("div", { style: { fontFamily: "var(--font-latin)", fontSize: "var(--text-caption)", color: "var(--text-faint)" } }, code) : null,
      ),
      h(AttendanceToggle, { value: status, onChange }),
    );
  }

  /* ============================================================
     NextClassCard
     ============================================================ */
  function NextClassCard({ eyebrow = "คาบถัดไป", subject, group, level = null, time, room, ctaLabel = "เริ่มเช็คชื่อ", onStart, style = {} }) {
    const meta = (icon, text) => h("span", {
      style: { display: "inline-flex", alignItems: "center", gap: "6px", color: "var(--text-on-dark-muted)", fontFamily: "var(--font-sans)", fontSize: "var(--text-sm)" },
    }, icon, text);

    return h("div", {
      style: {
        background: "linear-gradient(150deg, var(--navy-700) 0%, var(--navy-600) 100%)",
        borderRadius: "var(--radius-lg)", boxShadow: "var(--shadow-raised)",
        padding: "22px", color: "#fff", ...style,
      },
    },
      h("div", { style: { fontFamily: "var(--font-sans)", fontSize: "var(--text-caption)", fontWeight: "var(--fw-semibold)", letterSpacing: "0.04em", color: "var(--gold-300)", marginBottom: 10 } }, eyebrow),
      h("div", { style: { fontFamily: "var(--font-sans)", fontSize: "var(--text-h2)", fontWeight: "var(--fw-bold)", lineHeight: 1.25 } }, subject),
      h("div", { style: { display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", margin: "8px 0 16px" } },
        h("span", { style: { fontFamily: "var(--font-sans)", fontSize: "var(--text-body-lg)", fontWeight: "var(--fw-semibold)", color: "rgba(255,255,255,0.95)" } }, group),
        level ? h("span", { style: { padding: "2px 10px", borderRadius: "var(--radius-pill)", background: "rgba(232,160,32,0.18)", color: "var(--gold-300)", fontFamily: "var(--font-sans)", fontSize: "var(--text-caption)", fontWeight: "var(--fw-semibold)" } }, level) : null,
      ),
      h("div", { style: { display: "flex", gap: "18px", flexWrap: "wrap", paddingTop: 14, borderTop: "1px solid rgba(255,255,255,0.14)", marginBottom: 18 } },
        meta(
          h("svg", { width: 16, height: 16, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" },
            h("circle", { cx: 12, cy: 12, r: 9 }), h("path", { d: "M12 7v5l3 2" })),
          time,
        ),
        meta(
          h("svg", { width: 16, height: 16, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" },
            h("path", { d: "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z" }), h("circle", { cx: 12, cy: 10, r: 2.5 })),
          room,
        ),
      ),
      h("button", {
        onClick: onStart,
        style: {
          width: "100%", height: 54, border: "none", borderRadius: "10px",
          background: "var(--color-accent)", color: "var(--color-on-accent)",
          fontFamily: "var(--font-sans)", fontSize: "17px", fontWeight: "var(--fw-bold)",
          boxShadow: "var(--shadow-accent)", cursor: "pointer",
          display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px",
          WebkitTapHighlightColor: "transparent",
        },
      },
        h("svg", { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" },
          h("circle", { cx: 12, cy: 12, r: 9 }), h("path", { d: "m8.5 12 2.5 2.5 4.5-5" })),
        ctaLabel,
      ),
    );
  }

  /* ============================================================
     PeriodTimelineItem
     ============================================================ */
  function PeriodTimelineItem({ time, title, subtitle = null, state = "upcoming", last = false, meta = null, style = {} }) {
    const cfg = {
      done:     { ring: "var(--color-success)", fill: "var(--color-success)", glyph: "check" },
      active:   { ring: "var(--color-accent)",  fill: "var(--color-accent)",  glyph: "dot" },
      upcoming: { ring: "var(--border-strong)", fill: "var(--surface-card)", glyph: "none" },
    }[state] || {};
    return h("div", { style: { display: "flex", gap: "14px", ...style } },
      h("div", { style: { display: "flex", flexDirection: "column", alignItems: "center", width: 28 } },
        h("div", {
          style: {
            width: 26, height: 26, borderRadius: "50%", flexShrink: 0,
            background: cfg.fill, border: `2px solid ${cfg.ring}`,
            display: "flex", alignItems: "center", justifyContent: "center",
          },
        },
          cfg.glyph === "check" ? h("svg", { width: 14, height: 14, viewBox: "0 0 24 24", fill: "none", stroke: "#fff", strokeWidth: 3.4, strokeLinecap: "round", strokeLinejoin: "round" }, h("path", { d: "m5 12 5 5 9-10" }))
            : cfg.glyph === "dot" ? h("span", { style: { width: 8, height: 8, borderRadius: "50%", background: "#fff" } })
            : null,
        ),
        !last ? h("div", { style: { flex: 1, width: 2, background: "var(--border-color)", minHeight: 18, marginTop: 2 } }) : null,
      ),
      h("div", { style: { flex: 1, paddingBottom: last ? 0 : 18 } },
        h("div", { style: { display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "8px" } },
          h("span", { style: { fontFamily: "var(--font-sans)", fontSize: "var(--text-title)", fontWeight: "var(--fw-semibold)", color: state === "upcoming" ? "var(--text-muted)" : "var(--text-strong)" } }, title),
          meta,
        ),
        subtitle ? h("div", { style: { fontFamily: "var(--font-sans)", fontSize: "var(--text-sm)", color: "var(--text-muted)", marginTop: 2 } }, subtitle) : null,
        h("div", { style: { fontFamily: "var(--font-latin)", fontSize: "var(--text-caption)", color: "var(--text-faint)", marginTop: 3 } }, time),
      ),
    );
  }

  /* ============================================================
     BottomTabBar
     ============================================================ */
  const TAB_ICONS = {
    home:     (a) => h("svg", { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: a ? 2.3 : 2, strokeLinecap: "round", strokeLinejoin: "round" }, h("path", { d: "M3 10.5 12 3l9 7.5" }), h("path", { d: "M5 9.5V20h14V9.5" })),
    schedule: (a) => h("svg", { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: a ? 2.3 : 2, strokeLinecap: "round", strokeLinejoin: "round" }, h("rect", { x: 3, y: 4.5, width: 18, height: 16, rx: 2.5 }), h("path", { d: "M3 9h18M8 2.5v4M16 2.5v4" })),
    scores:   (a) => h("svg", { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: a ? 2.3 : 2, strokeLinecap: "round", strokeLinejoin: "round" }, h("path", { d: "M4 20V10M10 20V4M16 20v-7M22 20H2" })),
    profile:  (a) => h("svg", { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: a ? 2.3 : 2, strokeLinecap: "round", strokeLinejoin: "round" }, h("circle", { cx: 12, cy: 8, r: 3.5 }), h("path", { d: "M5 20c0-3.3 3.1-6 7-6s7 2.7 7 6" })),
  };

  function BottomTabBar({ active = "home", onChange, items = null, style = {} }) {
    const tabs = items || [
      { key: "home",     label: "หน้าหลัก",  icon: "home" },
      { key: "schedule", label: "ตารางสอน", icon: "schedule" },
      { key: "scores",   label: "คะแนน",    icon: "scores" },
      { key: "profile",  label: "โปรไฟล์",  icon: "profile" },
    ];
    return h("nav", {
      style: {
        display: "flex", alignItems: "stretch",
        background: "var(--surface-card)", borderTop: "1px solid var(--border-color)",
        boxShadow: "var(--shadow-nav)", paddingBottom: "env(safe-area-inset-bottom, 0px)", ...style,
      },
    }, tabs.map((t) => {
      const on = active === t.key;
      const render = TAB_ICONS[t.icon] || TAB_ICONS.home;
      return h("button", {
        key: t.key,
        onClick: () => onChange && onChange(t.key),
        style: {
          flex: 1, border: "none", background: "transparent",
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px",
          minHeight: 56, padding: "8px 0", cursor: "pointer",
          color: on ? "var(--color-primary)" : "var(--text-faint)",
          WebkitTapHighlightColor: "transparent",
        },
      },
        render(on),
        h("span", { style: { fontFamily: "var(--font-sans)", fontSize: "var(--text-micro)", fontWeight: on ? "var(--fw-bold)" : "var(--fw-medium)" } }, t.label),
      );
    }));
  }

  /* ============================================================
     Export
     ============================================================ */
  window.RMSDesignSystem_d3a7be = {
    Avatar, Badge, Button, Card, StatCard, Input, Switch,
    StatusPill, ATT_STATUS,
    AttendanceToggle, StudentRow,
    NextClassCard, PeriodTimelineItem,
    BottomTabBar,
  };
})();
