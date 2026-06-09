import { useState } from "react";

const DESTINATIONS = [
  { id: "cairo", label: "Cairo & Alexandria", emoji: "🏛️" },
  { id: "luxor", label: "Luxor & Aswan", emoji: "⛩️" },
  { id: "redsea", label: "Red Sea & Hurghada", emoji: "🌊" },
  { id: "marsa", label: "Marsa Alam", emoji: "🐠" },
  { id: "nile", label: "Nile Journey", emoji: "🛶" },
  { id: "desert", label: "White Desert", emoji: "🏜️" },
];

const TRIP_TYPES = [
  { id: "solo", label: "Solo", icon: "🧍" },
  { id: "couple", label: "Couple", icon: "💑" },
  { id: "family", label: "Family", icon: "👨‍👩‍👧‍👦" },
  { id: "group", label: "Group", icon: "👥" },
  { id: "corporate", label: "Corporate", icon: "💼" },
];

const BUDGETS = [
  { id: "budget", label: "Budget", sub: "< $500 / person" },
  { id: "mid", label: "Mid-range", sub: "$500 – $1,500 / person" },
  { id: "luxury", label: "Luxury", sub: "$1,500 – $3,000 / person" },
  { id: "ultra", label: "Ultra Luxury", sub: "$3,000+ / person" },
];

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

const SERVICES = [
  { id: "packages", label: "Multi-Day Tour Packages", icon: "🗓️", desc: "Cairo, Luxor, Aswan & beyond" },
  { id: "daytrips", label: "Day Tours & Excursions", icon: "📍", desc: "Flexible single-day experiences" },
  { id: "nile_cruise", label: "Nile Cruise", icon: "🚢", desc: "5-star cruise Luxor ↔ Aswan" },
  { id: "dahabiya", label: "Dahabiya Sailing", icon: "⛵", desc: "Traditional private sailing boat" },
  { id: "felucca", label: "Felucca Ride", icon: "🛶", desc: "Classic Nile sailing experience" },
  { id: "balloon", label: "Hot Air Balloon", icon: "🎈", desc: "Sunrise flight over Luxor" },
  { id: "transfers", label: "Transfers", icon: "🚗", desc: "Private ground & water transport" },
  { id: "hotels", label: "Hotel Accommodation", icon: "🏨", desc: "Curated stays across Egypt" },
  { id: "desert_safari", label: "Desert Safari", icon: "🏜️", desc: "4x4 White Desert & oasis" },
  { id: "sound_light", label: "Sound & Light Shows", icon: "✨", desc: "Karnak, Philae & Abu Simbel" },
  { id: "village", label: "Village & Cultural Experiences", icon: "🌾", desc: "Authentic local life" },
  { id: "water", label: "Water Activities", icon: "🚣", desc: "Kayaking, sandboarding & more" },
];

const KID_AGE_GROUPS = ["0–2 yrs", "3–5 yrs", "6–11 yrs", "12–17 yrs"];

const STEPS = [
  { title: "Where in Egypt?", sub: "Choose one or more destinations" },
  { title: "Who's travelling?", sub: "Tell us about your group" },
  { title: "When are you planning?", sub: "Exact dates or general months — both work", optional: true },
  { title: "What's your budget?", sub: "Per person, for the full trip (excluding international flights)" },
  { title: "What interests you?", sub: "Tick everything you'd like help with", optional: true },
];
const TOTAL_STEPS = STEPS.length; // summary is step 5

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=DM+Sans:wght@300;400;500&display=swap');
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:'DM Sans',sans-serif;background:#0d0d0d;min-height:100vh;display:flex;align-items:center;justify-content:center}

.launch-btn{background:linear-gradient(135deg,#c9a96e 0%,#e8c97a 50%,#c9a96e 100%);color:#1a0f00;border:none;padding:18px 48px;font-family:'DM Sans',sans-serif;font-size:15px;font-weight:500;letter-spacing:.12em;text-transform:uppercase;cursor:pointer;border-radius:2px;transition:all .3s ease;box-shadow:0 4px 24px rgba(201,169,110,.3)}
.launch-btn:hover{transform:translateY(-2px);box-shadow:0 8px 32px rgba(201,169,110,.45)}

.overlay{position:fixed;inset:0;z-index:1000;background:rgba(10,8,5,.88);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:16px;animation:fadeIn .3s ease}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}

.modal{background:#13100a;border:1px solid rgba(201,169,110,.2);border-radius:4px;width:100%;max-width:600px;max-height:92vh;overflow-y:auto;position:relative;box-shadow:0 32px 80px rgba(0,0,0,.7)}
.modal::-webkit-scrollbar{width:4px}
.modal::-webkit-scrollbar-thumb{background:rgba(201,169,110,.2);border-radius:2px}

.modal-header{padding:32px 36px 0;position:relative}
.close-btn{position:absolute;top:18px;right:22px;background:none;border:none;cursor:pointer;color:rgba(201,169,110,.5);font-size:24px;line-height:1;transition:color .2s}
.close-btn:hover{color:#c9a96e}

.progress-bar{display:flex;gap:4px;margin-bottom:24px}
.progress-seg{height:2px;flex:1;border-radius:2px;background:rgba(201,169,110,.12);transition:background .4s ease}
.progress-seg.active{background:#c9a96e}

.step-label{font-size:11px;font-weight:500;letter-spacing:.18em;text-transform:uppercase;color:#c9a96e;margin-bottom:5px}
.step-title{font-family:'Cormorant Garamond',serif;font-size:28px;font-weight:600;color:#f0e6d0;line-height:1.2;margin-bottom:4px;display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.step-sub{font-size:13px;color:rgba(240,230,208,.4);margin-bottom:24px;font-weight:300}

.optional-tag{font-size:10px;letter-spacing:.1em;text-transform:uppercase;color:rgba(201,169,110,.4);background:rgba(201,169,110,.07);border:1px solid rgba(201,169,110,.15);border-radius:20px;padding:3px 10px;font-family:'DM Sans',sans-serif;font-weight:400;white-space:nowrap}

.modal-body{padding:0 36px}
.step-content{animation:slideIn .2s ease}
.step-content.leaving{animation:slideOut .2s ease forwards}
@keyframes slideIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
@keyframes slideOut{from{opacity:1;transform:translateY(0)}to{opacity:0;transform:translateY(-8px)}}

.dest-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px}
.dest-card{border:1px solid rgba(201,169,110,.15);border-radius:3px;padding:13px 15px;cursor:pointer;transition:all .2s;background:rgba(201,169,110,.04);display:flex;align-items:center;gap:10px}
.dest-card:hover{border-color:rgba(201,169,110,.4);background:rgba(201,169,110,.08)}
.dest-card.selected{border-color:#c9a96e;background:rgba(201,169,110,.14)}
.dest-emoji{font-size:17px}
.dest-label{font-size:13px;color:#f0e6d0}

.type-grid{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px}
.type-card{border:1px solid rgba(201,169,110,.15);border-radius:3px;padding:11px 16px;cursor:pointer;transition:all .2s;background:rgba(201,169,110,.04);display:flex;align-items:center;gap:7px;flex:1;min-width:80px;justify-content:center}
.type-card:hover{border-color:rgba(201,169,110,.4);background:rgba(201,169,110,.08)}
.type-card.selected{border-color:#c9a96e;background:rgba(201,169,110,.14)}
.type-icon{font-size:17px}
.type-label{font-size:13px;color:#f0e6d0}

.counters-row{display:flex;gap:20px;margin-bottom:16px;flex-wrap:wrap}
.counter-block{flex:1;min-width:110px}
.counter-block-label{font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:rgba(201,169,110,.55);margin-bottom:10px;display:flex;align-items:center;gap:7px;flex-wrap:wrap}
.counter-inner{display:flex;align-items:center;gap:12px}
.counter-btn{width:36px;height:36px;border:1px solid rgba(201,169,110,.3);background:rgba(201,169,110,.06);color:#c9a96e;font-size:20px;border-radius:2px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .2s;flex-shrink:0}
.counter-btn:hover{background:rgba(201,169,110,.15);border-color:#c9a96e}
.counter-num{font-family:'Cormorant Garamond',serif;font-size:36px;font-weight:600;color:#f0e6d0;min-width:36px;text-align:center;line-height:1}

.kids-ages-wrap{margin-bottom:16px}
.kids-ages-label{font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:rgba(201,169,110,.5);margin-bottom:10px;display:flex;align-items:center;gap:7px}
.age-grid{display:flex;flex-wrap:wrap;gap:7px}
.age-chip{border:1px solid rgba(201,169,110,.18);border-radius:20px;padding:7px 12px;font-size:12px;color:rgba(240,230,208,.55);cursor:pointer;transition:all .2s;background:transparent;display:flex;align-items:center;gap:6px;user-select:none}
.age-chip:hover{border-color:rgba(201,169,110,.45);color:#f0e6d0}
.age-chip.selected{border-color:#c9a96e;background:rgba(201,169,110,.13);color:#f0e6d0}
.chip-ctrl{background:rgba(201,169,110,.18);border:none;color:#c9a96e;width:18px;height:18px;border-radius:50%;font-size:14px;cursor:pointer;display:flex;align-items:center;justify-content:center;line-height:1;transition:background .15s}
.chip-ctrl:hover{background:rgba(201,169,110,.38)}
.chip-num{font-weight:600;color:#c9a96e;min-width:14px;text-align:center;font-size:13px}

.date-toggle{display:flex;gap:8px;margin-bottom:16px}
.toggle-btn{flex:1;padding:10px;border:1px solid rgba(201,169,110,.18);border-radius:2px;background:transparent;color:rgba(240,230,208,.45);font-family:'DM Sans',sans-serif;font-size:12px;letter-spacing:.08em;text-transform:uppercase;cursor:pointer;transition:all .2s}
.toggle-btn.active{border-color:#c9a96e;background:rgba(201,169,110,.12);color:#f0e6d0}

.date-inputs{display:flex;gap:10px;margin-bottom:14px}
.date-field{flex:1}
.field-label{font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:rgba(201,169,110,.5);margin-bottom:6px}
.field-input{width:100%;padding:11px 13px;background:rgba(201,169,110,.05);border:1px solid rgba(201,169,110,.18);border-radius:2px;color:#f0e6d0;font-family:'DM Sans',sans-serif;font-size:13px;outline:none;transition:border-color .2s}
.field-input:focus{border-color:#c9a96e}
.field-input::-webkit-calendar-picker-indicator{filter:invert(.55) sepia(1) saturate(2) hue-rotate(5deg);cursor:pointer}

.month-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;margin-bottom:14px}
.month-card{border:1px solid rgba(201,169,110,.15);border-radius:3px;padding:10px 6px;cursor:pointer;text-align:center;font-size:13px;color:#f0e6d0;transition:all .2s;background:rgba(201,169,110,.04)}
.month-card:hover{border-color:rgba(201,169,110,.4)}
.month-card.selected{border-color:#c9a96e;background:rgba(201,169,110,.14)}

.duration-wrap{margin-top:2px}

.budget-grid{display:flex;flex-direction:column;gap:8px;margin-bottom:8px}
.budget-card{border:1px solid rgba(201,169,110,.15);border-radius:3px;padding:13px 18px;cursor:pointer;transition:all .2s;background:rgba(201,169,110,.04);display:flex;justify-content:space-between;align-items:center}
.budget-card:hover{border-color:rgba(201,169,110,.4);background:rgba(201,169,110,.08)}
.budget-card.selected{border-color:#c9a96e;background:rgba(201,169,110,.14)}
.budget-name{font-size:14px;color:#f0e6d0;font-weight:500}
.budget-sub{font-size:12px;color:rgba(240,230,208,.4)}

.services-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px}
.service-card{border:1px solid rgba(201,169,110,.15);border-radius:3px;padding:11px 13px;cursor:pointer;transition:all .2s;background:rgba(201,169,110,.04);display:flex;align-items:flex-start;gap:9px}
.service-card:hover{border-color:rgba(201,169,110,.35);background:rgba(201,169,110,.07)}
.service-card.selected{border-color:#c9a96e;background:rgba(201,169,110,.13)}
.svc-checkbox{width:15px;height:15px;border:1.5px solid rgba(201,169,110,.35);border-radius:2px;flex-shrink:0;margin-top:2px;display:flex;align-items:center;justify-content:center;transition:all .2s}
.service-card.selected .svc-checkbox{background:#c9a96e;border-color:#c9a96e}
.svc-check{color:#1a0f00;font-size:9px;font-weight:800}
.svc-icon{font-size:15px;flex-shrink:0;margin-top:1px}
.svc-name{font-size:12px;color:#f0e6d0;font-weight:500;margin-bottom:2px;line-height:1.3}
.svc-desc{font-size:10px;color:rgba(240,230,208,.33);line-height:1.3}

.notes-wrap{margin-top:4px}
.notes-textarea{width:100%;padding:11px 13px;background:rgba(201,169,110,.05);border:1px solid rgba(201,169,110,.18);border-radius:2px;color:#f0e6d0;font-family:'DM Sans',sans-serif;font-size:13px;outline:none;resize:vertical;min-height:70px;transition:border-color .2s}
.notes-textarea:focus{border-color:#c9a96e}
.notes-textarea::placeholder{color:rgba(240,230,208,.22)}

.summary-box{background:rgba(201,169,110,.06);border:1px solid rgba(201,169,110,.2);border-radius:3px;padding:22px;margin-bottom:18px}
.sum-row{display:flex;gap:12px;margin-bottom:13px;align-items:flex-start}
.sum-row:last-child{margin-bottom:0}
.sum-icon{font-size:15px;margin-top:1px;flex-shrink:0}
.sum-key{font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:rgba(201,169,110,.6);margin-bottom:3px}
.sum-val{font-size:13px;color:#f0e6d0;line-height:1.45}
.chips{display:flex;flex-wrap:wrap;gap:5px;margin-top:5px}
.chip{font-size:11px;background:rgba(201,169,110,.11);border:1px solid rgba(201,169,110,.2);border-radius:20px;padding:3px 10px;color:rgba(240,230,208,.8)}

.wa-btn{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;background:#25D366;color:#fff;border:none;border-radius:2px;padding:16px;font-family:'DM Sans',sans-serif;font-size:14px;font-weight:500;letter-spacing:.06em;cursor:pointer;text-decoration:none;transition:all .25s;box-shadow:0 4px 20px rgba(37,211,102,.22)}
.wa-btn:hover{background:#1ebe5d;transform:translateY(-1px);box-shadow:0 8px 28px rgba(37,211,102,.35)}

.divider{height:1px;background:rgba(201,169,110,.1);margin:0 36px}
.modal-footer{padding:20px 36px 30px;display:flex;justify-content:space-between;align-items:center;margin-top:8px}
.nav-back{background:none;border:none;cursor:pointer;font-family:'DM Sans',sans-serif;font-size:13px;color:rgba(201,169,110,.45);letter-spacing:.06em;transition:color .2s;padding:0}
.nav-back:hover{color:#c9a96e}
.footer-right{display:flex;align-items:center;gap:14px}
.skip-btn{background:none;border:none;cursor:pointer;font-size:12px;color:rgba(201,169,110,.35);font-family:'DM Sans',sans-serif;letter-spacing:.06em;text-decoration:underline;transition:color .2s;padding:0}
.skip-btn:hover{color:rgba(201,169,110,.65)}
.nav-next{background:linear-gradient(135deg,#c9a96e 0%,#e8c97a 100%);color:#1a0f00;border:none;padding:12px 30px;border-radius:2px;font-family:'DM Sans',sans-serif;font-size:13px;font-weight:500;letter-spacing:.1em;text-transform:uppercase;cursor:pointer;transition:all .25s}
.nav-next:disabled{opacity:.25;cursor:not-allowed;transform:none!important}
.nav-next:not(:disabled):hover{transform:translateY(-1px);box-shadow:0 4px 16px rgba(201,169,110,.35)}

.demo-wrap{text-align:center;padding:40px 20px}
.demo-label{font-family:'Cormorant Garamond',serif;font-size:22px;color:rgba(240,230,208,.45);margin-bottom:20px;display:block;font-style:italic}
`;

export default function FreeGoFunnel() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [dateMode, setDateMode] = useState("months");

  const [form, setForm] = useState({
    destinations: [],
    tripType: "",
    adults: 2,
    kids: 0,
    kidAges: {},
    dateFrom: "",
    dateTo: "",
    months: [],
    duration: "",
    budget: "",
    services: [],
    notes: "",
  });

  const toggle = (arr, val) =>
    arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val];

  const animate = (fn) => {
    setLeaving(true);
    setTimeout(() => { fn(); setLeaving(false); }, 200);
  };

  const canNext = () => {
    if (step === 0) return form.destinations.length > 0;
    if (step === 1) return form.tripType !== "" && form.adults >= 1;
    if (step === 2) return true;
    if (step === 3) return form.budget !== "";
    if (step === 4) return true;
    return true;
  };

  const setKidAge = (group, delta) => {
    const cur = form.kidAges[group] || 0;
    const next = Math.max(0, cur + delta);
    const newAges = { ...form.kidAges };
    if (next === 0) delete newAges[group];
    else newAges[group] = next;
    const total = Object.values(newAges).reduce((a, b) => a + b, 0);
    setForm(f => ({ ...f, kidAges: newAges, kids: total }));
  };

  const buildWA = () => {
    const dest = form.destinations.map(d => DESTINATIONS.find(x => x.id === d)?.label).join(", ");
    const type = TRIP_TYPES.find(x => x.id === form.tripType)?.label || "";
    const budget = BUDGETS.find(x => x.id === form.budget)?.sub || "";
    const svcs = form.services.map(s => SERVICES.find(x => x.id === s)?.label).join(", ");
    let pax = `${form.adults} adult${form.adults !== 1 ? "s" : ""}`;
    if (form.kids > 0) {
      const ages = Object.entries(form.kidAges).map(([g, c]) => `${c}×${g}`).join(", ");
      pax += `, ${form.kids} child${form.kids !== 1 ? "ren" : ""}${ages ? ` (${ages})` : ""}`;
    }
    let dateStr = "Flexible / TBD";
    if (dateMode === "exact" && form.dateFrom) dateStr = form.dateTo ? `${form.dateFrom} → ${form.dateTo}` : `From ${form.dateFrom}`;
    else if (form.months.length) dateStr = form.months.map(m => MONTHS[m]).join(", ");
    if (form.duration) dateStr += ` · ${form.duration}`;
    const lines = [
      `Hello FreeGo Tours! 👋\n\nI'd like to plan a trip to Egypt:`,
      `📍 Destinations: ${dest}`,
      `👥 ${type} · ${pax}`,
      `📅 Travel dates: ${dateStr}`,
      `💰 Budget: ${budget} per person (full trip)`,
      svcs ? `🧳 Interested in: ${svcs}` : null,
      form.notes ? `📝 Notes: ${form.notes}` : null,
      `\nPlease help me plan my itinerary!`,
    ].filter(Boolean).join("\n");
    return `https://wa.me/201066109968?text=${encodeURIComponent(lines)}`;
  };

  // Summary data
  const sumDest = form.destinations.map(d => DESTINATIONS.find(x => x.id === d)?.label);
  const sumType = TRIP_TYPES.find(x => x.id === form.tripType);
  const sumBudget = BUDGETS.find(x => x.id === form.budget);
  const sumSvcs = form.services.map(s => SERVICES.find(x => x.id === s));
  let sumDate = "Flexible / not decided yet";
  if (dateMode === "exact" && form.dateFrom) sumDate = form.dateTo ? `${form.dateFrom} → ${form.dateTo}` : `From ${form.dateFrom}`;
  else if (form.months.length) sumDate = form.months.map(m => MONTHS[m]).join(", ");
  if (form.duration) sumDate += ` · ${form.duration}`;

  return (
    <>
      <style>{CSS}</style>

      <div className="demo-wrap">
        <span className="demo-label">FreeGo Tours — Trip Planner</span>
        <button className="launch-btn" onClick={() => { setOpen(true); setStep(0); }}>
          Plan Your Trip
        </button>
      </div>

      {open && (
        <div className="overlay" onClick={e => e.target === e.currentTarget && setOpen(false)}>
          <div className="modal">

            <div className="modal-header">
              <button className="close-btn" onClick={() => setOpen(false)}>×</button>
              <div className="progress-bar">
                {[...Array(TOTAL_STEPS + 1)].map((_, i) => (
                  <div key={i} className={`progress-seg ${i <= step ? "active" : ""}`} />
                ))}
              </div>
              {step < TOTAL_STEPS ? (
                <>
                  <div className="step-label">Step {step + 1} of {TOTAL_STEPS}</div>
                  <div className="step-title">
                    {STEPS[step].title}
                    {STEPS[step].optional && <span className="optional-tag">Optional</span>}
                  </div>
                  <div className="step-sub">{STEPS[step].sub}</div>
                </>
              ) : (
                <>
                  <div className="step-label">Almost there</div>
                  <div className="step-title">Your trip summary</div>
                  <div className="step-sub">Review, then send it straight to our team on WhatsApp</div>
                </>
              )}
            </div>

            <div className="modal-body">
              <div className={`step-content ${leaving ? "leaving" : ""}`}>

                {/* STEP 0 — Destinations */}
                {step === 0 && (
                  <div className="dest-grid">
                    {DESTINATIONS.map(d => (
                      <div key={d.id}
                        className={`dest-card ${form.destinations.includes(d.id) ? "selected" : ""}`}
                        onClick={() => setForm(f => ({ ...f, destinations: toggle(f.destinations, d.id) }))}>
                        <span className="dest-emoji">{d.emoji}</span>
                        <span className="dest-label">{d.label}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* STEP 1 — Who */}
                {step === 1 && (
                  <>
                    <div className="type-grid">
                      {TRIP_TYPES.map(t => (
                        <div key={t.id}
                          className={`type-card ${form.tripType === t.id ? "selected" : ""}`}
                          onClick={() => setForm(f => ({ ...f, tripType: t.id }))}>
                          <span className="type-icon">{t.icon}</span>
                          <span className="type-label">{t.label}</span>
                        </div>
                      ))}
                    </div>

                    <div className="counters-row">
                      <div className="counter-block">
                        <div className="counter-block-label">Adults</div>
                        <div className="counter-inner">
                          <button className="counter-btn" onClick={() => setForm(f => ({ ...f, adults: Math.max(1, f.adults - 1) }))}>−</button>
                          <div className="counter-num">{form.adults}</div>
                          <button className="counter-btn" onClick={() => setForm(f => ({ ...f, adults: Math.min(50, f.adults + 1) }))}>+</button>
                        </div>
                      </div>
                      <div className="counter-block">
                        <div className="counter-block-label">Children <span className="optional-tag">Optional</span></div>
                        <div className="counter-inner">
                          <button className="counter-btn" onClick={() => {
                            const n = Math.max(0, form.kids - 1);
                            setForm(f => ({ ...f, kids: n, kidAges: n === 0 ? {} : f.kidAges }));
                          }}>−</button>
                          <div className="counter-num">{form.kids}</div>
                          <button className="counter-btn" onClick={() => setForm(f => ({ ...f, kids: Math.min(20, f.kids + 1) }))}>+</button>
                        </div>
                      </div>
                    </div>

                    {form.kids > 0 && (
                      <div className="kids-ages-wrap">
                        <div className="kids-ages-label">Children&apos;s ages <span className="optional-tag">Optional</span></div>
                        <div className="age-grid">
                          {KID_AGE_GROUPS.map(group => {
                            const count = form.kidAges[group] || 0;
                            return (
                              <div key={group} className={`age-chip ${count > 0 ? "selected" : ""}`}
                                onClick={() => count === 0 && setKidAge(group, 1)}>
                                <span>{group}</span>
                                {count > 0 && (
                                  <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                                    <button className="chip-ctrl" onClick={e => { e.stopPropagation(); setKidAge(group, -1); }}>−</button>
                                    <span className="chip-num">{count}</span>
                                    <button className="chip-ctrl" onClick={e => { e.stopPropagation(); setKidAge(group, 1); }}>+</button>
                                  </div>
                                )}
                                {count === 0 && <button className="chip-ctrl" onClick={e => { e.stopPropagation(); setKidAge(group, 1); }}>+</button>}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </>
                )}

                {/* STEP 2 — Dates (optional) */}
                {step === 2 && (
                  <>
                    <div className="date-toggle">
                      <button className={`toggle-btn ${dateMode === "months" ? "active" : ""}`} onClick={() => setDateMode("months")}>General months</button>
                      <button className={`toggle-btn ${dateMode === "exact" ? "active" : ""}`} onClick={() => setDateMode("exact")}>Exact dates</button>
                    </div>

                    {dateMode === "months" && (
                      <div className="month-grid">
                        {MONTHS.map((m, i) => (
                          <div key={i}
                            className={`month-card ${form.months.includes(i) ? "selected" : ""}`}
                            onClick={() => setForm(f => ({ ...f, months: toggle(f.months, i) }))}>
                            {m}
                          </div>
                        ))}
                      </div>
                    )}

                    {dateMode === "exact" && (
                      <div className="date-inputs">
                        <div className="date-field">
                          <div className="field-label">Arrival date</div>
                          <input type="date" className="field-input" value={form.dateFrom}
                            onChange={e => setForm(f => ({ ...f, dateFrom: e.target.value }))} />
                        </div>
                        <div className="date-field">
                          <div className="field-label">Departure date</div>
                          <input type="date" className="field-input" value={form.dateTo}
                            onChange={e => setForm(f => ({ ...f, dateTo: e.target.value }))} />
                        </div>
                      </div>
                    )}

                    <div className="duration-wrap">
                      <div className="field-label" style={{ marginBottom: 6 }}>Trip duration <span className="optional-tag">Optional</span></div>
                      <input className="field-input" placeholder="e.g. 7 nights, 10 days…"
                        value={form.duration}
                        onChange={e => setForm(f => ({ ...f, duration: e.target.value }))} />
                    </div>
                  </>
                )}

                {/* STEP 3 — Budget */}
                {step === 3 && (
                  <div className="budget-grid">
                    {BUDGETS.map(b => (
                      <div key={b.id}
                        className={`budget-card ${form.budget === b.id ? "selected" : ""}`}
                        onClick={() => setForm(f => ({ ...f, budget: b.id }))}>
                        <span className="budget-name">{b.label}</span>
                        <span className="budget-sub">{b.sub}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* STEP 4 — Services (optional) */}
                {step === 4 && (
                  <>
                    <div className="services-grid">
                      {SERVICES.map(s => {
                        const sel = form.services.includes(s.id);
                        return (
                          <div key={s.id}
                            className={`service-card ${sel ? "selected" : ""}`}
                            onClick={() => setForm(f => ({ ...f, services: toggle(f.services, s.id) }))}>
                            <div className="svc-checkbox">
                              {sel && <span className="svc-check">✓</span>}
                            </div>
                            <span className="svc-icon">{s.icon}</span>
                            <div>
                              <div className="svc-name">{s.label}</div>
                              <div className="svc-desc">{s.desc}</div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <div className="notes-wrap">
                      <div className="field-label" style={{ marginBottom: 7 }}>Anything else? <span className="optional-tag">Optional</span></div>
                      <textarea className="notes-textarea"
                        placeholder="Special requests, accessibility needs, dietary preferences, interests…"
                        value={form.notes}
                        onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} />
                    </div>
                  </>
                )}

                {/* STEP 5 — Summary */}
                {step === 5 && (
                  <>
                    <div className="summary-box">
                      <div className="sum-row">
                        <span className="sum-icon">📍</span>
                        <div>
                          <div className="sum-key">Destinations</div>
                          <div className="chips">{sumDest.map(d => <span key={d} className="chip">{d}</span>)}</div>
                        </div>
                      </div>
                      <div className="sum-row">
                        <span className="sum-icon">{sumType?.icon}</span>
                        <div>
                          <div className="sum-key">Travellers</div>
                          <div className="sum-val">
                            {sumType?.label} · {form.adults} adult{form.adults !== 1 ? "s" : ""}
                            {form.kids > 0 && `, ${form.kids} child${form.kids !== 1 ? "ren" : ""}`}
                          </div>
                          {form.kids > 0 && Object.keys(form.kidAges).length > 0 && (
                            <div className="chips">
                              {Object.entries(form.kidAges).map(([g, c]) => (
                                <span key={g} className="chip">{c} × {g}</span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="sum-row">
                        <span className="sum-icon">📅</span>
                        <div>
                          <div className="sum-key">Travel Dates</div>
                          <div className="sum-val">{sumDate}</div>
                        </div>
                      </div>
                      <div className="sum-row">
                        <span className="sum-icon">💰</span>
                        <div>
                          <div className="sum-key">Budget — per person, full trip</div>
                          <div className="sum-val">{sumBudget?.label} <span style={{ color: "rgba(240,230,208,.38)", fontSize: 12 }}>({sumBudget?.sub})</span></div>
                        </div>
                      </div>
                      {sumSvcs.length > 0 && (
                        <div className="sum-row">
                          <span className="sum-icon">🧳</span>
                          <div>
                            <div className="sum-key">Services of interest</div>
                            <div className="chips">
                              {sumSvcs.map(s => <span key={s.id} className="chip">{s.icon} {s.label}</span>)}
                            </div>
                          </div>
                        </div>
                      )}
                      {form.notes && (
                        <div className="sum-row">
                          <span className="sum-icon">📝</span>
                          <div>
                            <div className="sum-key">Notes</div>
                            <div className="sum-val">{form.notes}</div>
                          </div>
                        </div>
                      )}
                    </div>
                    <a className="wa-btn" href={buildWA()} target="_blank" rel="noopener noreferrer">
                      <span style={{ fontSize: 20 }}>💬</span>
                      Send to FreeGo on WhatsApp
                    </a>
                  </>
                )}

              </div>
            </div>

            <div className="divider" />
            <div className="modal-footer">
              {step > 0
                ? <button className="nav-back" onClick={() => animate(() => setStep(s => s - 1))}>← Back</button>
                : <span />}
              <div className="footer-right">
                {STEPS[step]?.optional && step < TOTAL_STEPS && (
                  <button className="skip-btn" onClick={() => animate(() => setStep(s => s + 1))}>Skip this step</button>
                )}
                {step < TOTAL_STEPS && (
                  <button className="nav-next" disabled={!canNext()}
                    onClick={() => animate(() => setStep(s => s + 1))}>
                    {step === TOTAL_STEPS - 1 ? "Review →" : "Continue →"}
                  </button>
                )}
              </div>
            </div>

          </div>
        </div>
      )}
    </>
  );
}
