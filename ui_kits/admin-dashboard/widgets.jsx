/* Admin Dashboard — data + data-viz widgets. */

const ADMIN = { name: "ดร.สมศักดิ์ พัฒนกิจ", role: "ผู้อำนวยการ" };
const DASH_DATE = "วันพฤหัสบดี 19 มิถุนายน 2569 · 13:42 น.";

const TREND_7D = [
  { d: "พฤ", v: 88 }, { d: "ศ", v: 76 }, { d: "ส", v: 0 },
  { d: "อา", v: 0 }, { d: "จ", v: 91 }, { d: "อ", v: 84 }, { d: "พ", v: 67 },
];

const ROOMS = [
  { no: "101", status: "done",    teacher: "นางขวัญตระกูล ศรีจวน",  subject: "คณิตศาสตร์พื้นฐานอาชีพ", group: "ช่างยนต์/1",             count: 24 },
  { no: "102", status: "done",    teacher: "นายประสิทธิ์ คงทน",      subject: "ภาษาอังกฤษ",             group: "ช่างไฟฟ้า/1",            count: 22 },
  { no: "103", status: "pending", teacher: "นางสาวมาลี ทองดี",       subject: "วิทยาศาสตร์",            group: "อิเล็กทรอนิกส์/1",      count: 20 },
  { no: "104", status: "done",    teacher: "นายวิชัย แก้วมณี",       subject: "พลศึกษา",                group: "เทคนิคเครื่องกล/1",     count: 26 },
  { no: "105", status: "empty",   teacher: null, subject: null, group: null, count: 0 },
  { no: "201", status: "done",    teacher: "นางขวัญตระกูล ศรีจวน",  subject: "ประวัติศาสตร์ชาติไทย",  group: "ช่างยนต์/1",             count: 24 },
  { no: "202", status: "pending", teacher: "นายสมชาย รุ่งเรือง",     subject: "ภาษาไทย",                group: "เทคโนโลยีธุรกิจดิจิทัล/1", count: 28 },
  { no: "203", status: "done",    teacher: "นางสุดา ใจงาม",          subject: "สังคมศึกษา",             group: "ช่างไฟฟ้า/1",            count: 21 },
  { no: "204", status: "empty",   teacher: null, subject: null, group: null, count: 0 },
  { no: "205", status: "pending", teacher: "นายอนุพงษ์ ศรีไพร",     subject: "คอมพิวเตอร์",            group: "อิเล็กทรอนิกส์/1",      count: 19 },
  { no: "301", status: "done",    teacher: "นางสาวพรทิพย์ มากมี",   subject: "ทักษะแห่งความสุข",       group: "เทคนิคเครื่องกล/1",     count: 25 },
  { no: "302", status: "done",    teacher: "นายธีรพงศ์ วงศ์ทอง",    subject: "ช่างเชื่อม",             group: "ช่างยนต์/1",             count: 23 },
  { no: "303", status: "pending", teacher: "นางวิภา สุขสันต์",       subject: "การบัญชี",               group: "เทคโนโลยีธุรกิจดิจิทัล/1", count: 27 },
  { no: "304", status: "empty",   teacher: null, subject: null, group: null, count: 0 },
  { no: "305", status: "done",    teacher: "นายกิตติ ชัยมงคล",       subject: "ทักษะการดำรงชีวิต",     group: "ช่างไฟฟ้า/1",            count: 22 },
  { no: "306", status: "pending", teacher: "นางอรุณี แสงทอง",        subject: "ภาษาอังกฤษ",             group: "อิเล็กทรอนิกส์/1",      count: 20 },
  { no: "307", status: "done",    teacher: "นายสุริยา เทพา",         subject: "คณิตศาสตร์อุตสาหกรรม", group: "เทคนิคเครื่องกล/1",     count: 24 },
  { no: "310", status: "done",    teacher: "นางสาวจันทร์เพ็ญ ดีงาม", subject: "ศิลปะ",                 group: "เทคโนโลยีธุรกิจดิจิทัล/1", count: 26 },
];

const PENDING_TEACHERS = [
  { name: "นางสาวมาลี ทองดี",   subject: "วิทยาศาสตร์", group: "อิเล็กทรอนิกส์/1", period: 5, time: "13:00", room: "103" },
  { name: "นายสมชาย รุ่งเรือง", subject: "ภาษาไทย",     group: "ทธด./1",            period: 5, time: "13:00", room: "202" },
  { name: "นายอนุพงษ์ ศรีไพร", subject: "คอมพิวเตอร์",  group: "อิเล็กทรอนิกส์/1", period: 5, time: "13:00", room: "205" },
  { name: "นางวิภา สุขสันต์",   subject: "การบัญชี",    group: "ทธด./1",            period: 5, time: "13:00", room: "303" },
  { name: "นางอรุณี แสงทอง",    subject: "ภาษาอังกฤษ", group: "อิเล็กทรอนิกส์/1", period: 5, time: "13:00", room: "306" },
  { name: "นายชาญชัย ภักดี",    subject: "งานไฟฟ้า",    group: "ช่างไฟฟ้า/1",      period: 5, time: "13:00", room: "208" },
];

const FEED = [
  { type: "absent",  text: "นายสมชาย ใจดี ขาดเรียน",       meta: "ช่างยนต์/1 · คณิตศาสตร์",       time: "13:38", ago: "เมื่อสักครู่" },
  { type: "pending", text: "ห้อง 103 ยังไม่เช็คชื่อ คาบ 5", meta: "นางสาวมาลี ทองดี",             time: "13:35", ago: "7 นาทีที่แล้ว" },
  { type: "absent",  text: "นางสาวกานดา ขาดเรียน",          meta: "อิเล็กทรอนิกส์/1 · วิทยาศาสตร์", time: "13:30", ago: "12 นาทีที่แล้ว" },
  { type: "done",    text: "ห้อง 305 เช็คชื่อเสร็จแล้ว",    meta: "นายกิตติ ชัยมงคล · มา 21/22",  time: "13:22", ago: "20 นาทีที่แล้ว" },
  { type: "pending", text: "ห้อง 202 ยังไม่เช็คชื่อ คาบ 5", meta: "นายสมชาย รุ่งเรือง",           time: "13:18", ago: "24 นาทีที่แล้ว" },
  { type: "absent",  text: "นายภาณุวัฒน์ แสงสุข มาสาย",    meta: "ช่างยนต์/1 · ครั้งที่ 8",      time: "13:05", ago: "37 นาทีที่แล้ว" },
];

function ProgressBar({ value, max = 100, color = "var(--color-success)", height = 8 }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div style={{ width: "100%", height, background: "var(--slate-200)", borderRadius: 999, overflow: "hidden" }}>
      <div style={{ width: pct + "%", height: "100%", background: color, borderRadius: 999, transition: "width var(--dur-slow) var(--ease-standard)" }} />
    </div>
  );
}

function DonutChart({ segments, size = 168, thickness = 22, centerTop, centerSub, onSegment, activeKey }) {
  const r = (size - thickness) / 2;
  const C = 2 * Math.PI * r;
  const total = segments.reduce((s, x) => s + x.value, 0) || 1;
  let acc = 0;
  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="var(--slate-100)" strokeWidth={thickness} />
        {segments.map((seg) => {
          const frac = seg.value / total;
          const dash = frac * C;
          const off = -acc * C;
          acc += frac;
          const dim = activeKey && activeKey !== seg.key;
          return (
            <circle key={seg.key} cx={size/2} cy={size/2} r={r} fill="none"
              stroke={seg.color} strokeWidth={activeKey === seg.key ? thickness + 4 : thickness}
              strokeDasharray={`${dash} ${C - dash}`} strokeDashoffset={off} strokeLinecap="butt"
              opacity={dim ? 0.35 : 1}
              style={{ cursor: onSegment ? "pointer" : "default", transition: "opacity var(--dur-fast), stroke-width var(--dur-fast)" }}
              onClick={() => onSegment && onSegment(activeKey === seg.key ? null : seg.key)} />
          );
        })}
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
        <div style={{ fontFamily: "var(--font-latin)", fontSize: 30, fontWeight: "var(--fw-extrabold)", color: "var(--text-strong)", lineHeight: 1 }}>{centerTop}</div>
        <div style={{ fontFamily: "var(--font-sans)", fontSize: "var(--text-caption)", color: "var(--text-muted)", marginTop: 3 }}>{centerSub}</div>
      </div>
    </div>
  );
}

function LineChart({ data, width = 640, height = 180 }) {
  const padL = 34, padR = 14, padT = 16, padB = 26;
  const iw = width - padL - padR, ih = height - padT - padB;
  const maxV = 100;
  const x = (i) => padL + (i / (data.length - 1)) * iw;
  const y = (v) => padT + (1 - v / maxV) * ih;
  const pts = data.map((d, i) => [x(i), y(d.v)]);
  const linePath = pts.map((p, i) => (i === 0 ? `M${p[0]} ${p[1]}` : `L${p[0]} ${p[1]}`)).join(" ");
  const areaPath = `${linePath} L${x(data.length - 1)} ${padT + ih} L${padL} ${padT + ih} Z`;
  const gid = "lcg" + Math.round(width);
  return (
    <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: "block" }}>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--navy-500)" stopOpacity="0.22" />
          <stop offset="100%" stopColor="var(--navy-500)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0, 25, 50, 75, 100].map((g) => (
        <g key={g}>
          <line x1={padL} y1={y(g)} x2={width - padR} y2={y(g)} stroke="var(--slate-200)" strokeWidth="1" strokeDasharray={g === 0 ? "0" : "3 4"} />
          <text x={padL - 8} y={y(g) + 4} textAnchor="end" fontFamily="var(--font-latin)" fontSize="11" fill="var(--text-faint)">{g}</text>
        </g>
      ))}
      <path d={areaPath} fill={`url(#${gid})`} />
      <path d={linePath} fill="none" stroke="var(--navy-600)" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      {pts.map((p, i) => (
        <g key={i}>
          <circle cx={p[0]} cy={p[1]} r="4.5" fill="#fff" stroke="var(--navy-600)" strokeWidth="2.5" />
          <text x={p[0]} y={height - 8} textAnchor="middle" fontFamily="var(--font-sans)" fontSize="12" fontWeight="600" fill={i === data.length - 1 ? "var(--color-primary)" : "var(--text-muted)"}>{data[i].d}</text>
        </g>
      ))}
    </svg>
  );
}

function RoomCell({ room, active, onClick }) {
  const cfg = {
    done:    { bg: "var(--green-50)", bd: "var(--green-500)", dot: "var(--green-500)", text: "var(--green-600)" },
    pending: { bg: "var(--red-50)",   bd: "var(--red-500)",   dot: "var(--red-500)",   text: "var(--red-600)" },
    empty:   { bg: "var(--slate-50)", bd: "var(--slate-200)", dot: "var(--slate-300)", text: "var(--text-faint)" },
  }[room.status];
  return (
    <button onClick={onClick} title={`ห้อง ${room.no}`} style={{
      position: "relative", aspectRatio: "1 / 1", minHeight: 44, padding: 6,
      background: cfg.bg, border: `1.5px solid ${active ? "var(--color-primary)" : cfg.bd}`,
      borderRadius: "var(--radius-button)", cursor: "pointer",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4,
      boxShadow: active ? "var(--focus-ring)" : "none",
      transition: "box-shadow var(--dur-fast), transform var(--dur-fast)",
    }}
      onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.95)")}
      onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}>
      <span style={{ position: "absolute", top: 6, right: 6, width: 7, height: 7, borderRadius: "50%", background: cfg.dot }} />
      <span style={{ fontFamily: "var(--font-latin)", fontSize: 15, fontWeight: 700, color: cfg.text }}>{room.no}</span>
    </button>
  );
}

Object.assign(window, { ADMIN, DASH_DATE, TREND_7D, ROOMS, PENDING_TEACHERS, FEED, ProgressBar, DonutChart, LineChart, RoomCell });
