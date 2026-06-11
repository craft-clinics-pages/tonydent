/* ============================================================
   TonyDent — Clínica Dental Integral
   React Application (compiled via Babel standalone)
   ============================================================ */

const { useState, useEffect, useRef } = React;

/* ─── TWEAKS PANEL (inlined) ─────────────────── */
const __TWEAKS_STYLE = `
  .twk-panel{position:fixed;right:16px;bottom:16px;z-index:2147483646;width:280px;
    max-height:calc(100vh - 32px);display:flex;flex-direction:column;
    background:rgba(250,249,247,.78);color:#29261b;
    -webkit-backdrop-filter:blur(24px) saturate(160%);backdrop-filter:blur(24px) saturate(160%);
    border:.5px solid rgba(255,255,255,.6);border-radius:14px;
    box-shadow:0 1px 0 rgba(255,255,255,.5) inset,0 12px 40px rgba(0,0,0,.18);
    font:11.5px/1.4 ui-sans-serif,system-ui,-apple-system,sans-serif;overflow:hidden}
  .twk-hd{display:flex;align-items:center;justify-content:space-between;
    padding:10px 8px 10px 14px;cursor:move;user-select:none}
  .twk-hd b{font-size:12px;font-weight:600;letter-spacing:.01em}
  .twk-x{appearance:none;border:0;background:transparent;color:rgba(41,38,27,.55);
    width:22px;height:22px;border-radius:6px;cursor:default;font-size:13px;line-height:1}
  .twk-x:hover{background:rgba(0,0,0,.06);color:#29261b}
  .twk-body{padding:2px 14px 14px;display:flex;flex-direction:column;gap:10px;
    overflow-y:auto;overflow-x:hidden;min-height:0;
    scrollbar-width:thin;scrollbar-color:rgba(0,0,0,.15) transparent}
  .twk-row{display:flex;flex-direction:column;gap:5px}
  .twk-row-h{flex-direction:row;align-items:center;justify-content:space-between;gap:10px}
  .twk-lbl{display:flex;justify-content:space-between;align-items:baseline;color:rgba(41,38,27,.72)}
  .twk-lbl>span:first-child{font-weight:500}
  .twk-val{color:rgba(41,38,27,.5);font-variant-numeric:tabular-nums}
  .twk-sect{font-size:10px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;
    color:rgba(41,38,27,.45);padding:10px 0 0}
  .twk-sect:first-child{padding-top:0}
  .twk-field{appearance:none;width:100%;height:26px;padding:0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;
    background:rgba(255,255,255,.6);color:inherit;font:inherit;outline:none}
  .twk-field:focus{border-color:rgba(0,0,0,.25);background:rgba(255,255,255,.85)}
  .twk-slider{appearance:none;-webkit-appearance:none;width:100%;height:4px;margin:6px 0;
    border-radius:999px;background:rgba(0,0,0,.12);outline:none}
  .twk-slider::-webkit-slider-thumb{-webkit-appearance:none;width:14px;height:14px;
    border-radius:50%;background:#fff;border:.5px solid rgba(0,0,0,.12);
    box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}
  .twk-seg{position:relative;display:flex;padding:2px;border-radius:8px;background:rgba(0,0,0,.06)}
  .twk-seg-thumb{position:absolute;top:2px;bottom:2px;border-radius:6px;
    background:rgba(255,255,255,.9);box-shadow:0 1px 2px rgba(0,0,0,.12);
    transition:left .15s cubic-bezier(.3,.7,.4,1),width .15s}
  .twk-seg button{appearance:none;position:relative;z-index:1;flex:1;border:0;
    background:transparent;color:inherit;font:inherit;font-weight:500;min-height:22px;
    border-radius:6px;cursor:default;padding:4px 6px;line-height:1.2}
  .twk-toggle{position:relative;width:32px;height:18px;border:0;border-radius:999px;
    background:rgba(0,0,0,.15);transition:background .15s;cursor:default;padding:0}
  .twk-toggle[data-on="1"]{background:#27A438}
  .twk-toggle i{position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;
    background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.25);transition:transform .15s}
  .twk-toggle[data-on="1"] i{transform:translateX(14px)}
  .twk-swatch{appearance:none;-webkit-appearance:none;width:56px;height:22px;
    border:.5px solid rgba(0,0,0,.1);border-radius:6px;padding:0;cursor:default;
    background:transparent;flex-shrink:0}
  .twk-swatch::-webkit-color-swatch-wrapper{padding:0}
  .twk-swatch::-webkit-color-swatch{border:0;border-radius:5.5px}
`;

function useTweaks(defaults) {
  const [values, setValues] = useState(defaults);
  const setTweak = React.useCallback((keyOrEdits, val) => {
    const edits = typeof keyOrEdits === 'object' && keyOrEdits !== null
      ? keyOrEdits : { [keyOrEdits]: val };
    setValues((prev) => ({ ...prev, ...edits }));
    window.parent.postMessage({ type: '__edit_mode_set_keys', edits }, '*');
  }, []);
  return { tweaks: values, setTweak };
}

function TweaksPanel({ title = 'Tweaks', children }) {
  const [open, setOpen] = useState(false);
  const dragRef = useRef(null);
  const offsetRef = useRef({ x: 16, y: 16 });
  const PAD = 16;
  const clamp = React.useCallback(() => {
    const p = dragRef.current; if (!p) return;
    const maxR = Math.max(PAD, window.innerWidth - p.offsetWidth - PAD);
    const maxB = Math.max(PAD, window.innerHeight - p.offsetHeight - PAD);
    offsetRef.current = { x: Math.min(maxR, Math.max(PAD, offsetRef.current.x)), y: Math.min(maxB, Math.max(PAD, offsetRef.current.y)) };
    p.style.right = offsetRef.current.x + 'px';
    p.style.bottom = offsetRef.current.y + 'px';
  }, []);
  useEffect(() => {
    if (open) clamp();
  }, [open, clamp]);
  useEffect(() => {
    const onMsg = (e) => {
      const t = e?.data?.type;
      if (t === '__activate_edit_mode') setOpen(true);
      else if (t === '__deactivate_edit_mode') setOpen(false);
    };
    window.addEventListener('message', onMsg);
    window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);
  const dismiss = () => { setOpen(false); window.parent.postMessage({ type: '__edit_mode_dismissed' }, '*'); };
  const onDragStart = (e) => {
    const p = dragRef.current; if (!p) return;
    const r = p.getBoundingClientRect();
    const sx = e.clientX, sy = e.clientY;
    const sr = window.innerWidth - r.right, sb = window.innerHeight - r.bottom;
    const move = (ev) => { offsetRef.current = { x: sr - (ev.clientX - sx), y: sb - (ev.clientY - sy) }; clamp(); };
    const up = () => { window.removeEventListener('mousemove', move); window.removeEventListener('mouseup', up); };
    window.addEventListener('mousemove', move); window.addEventListener('mouseup', up);
  };
  if (!open) return null;
  return (
    <>
      <style>{__TWEAKS_STYLE}</style>
      <div ref={dragRef} className="twk-panel" style={{ right: offsetRef.current.x, bottom: offsetRef.current.y }}>
        <div className="twk-hd" onMouseDown={onDragStart}><b>{title}</b>
          <button className="twk-x" onMouseDown={e => e.stopPropagation()} onClick={dismiss}>✕</button>
        </div>
        <div className="twk-body">{children}</div>
      </div>
    </>
  );
}

function TweakSection({ label, children }) {
  return <><div className="twk-sect">{label}</div>{children}</>;
}
function TweakToggle({ label, value, onChange }) {
  return (
    <div className="twk-row twk-row-h">
      <div className="twk-lbl"><span>{label}</span></div>
      <button type="button" className="twk-toggle" data-on={value ? '1' : '0'} onClick={() => onChange(!value)}><i /></button>
    </div>
  );
}
function TweakRadio({ label, value, options, onChange }) {
  const trackRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const opts = options.map(o => typeof o === 'object' ? o : { value: o, label: o });
  const idx = Math.max(0, opts.findIndex(o => o.value === value));
  const n = opts.length;
  const valueRef = useRef(value); valueRef.current = value;
  const segAt = (cx) => { const r = trackRef.current.getBoundingClientRect(); return opts[Math.max(0, Math.min(n-1, Math.floor(((cx - r.left - 2) / (r.width - 4)) * n)))].value; };
  const onPointerDown = (e) => {
    setDragging(true); const v0 = segAt(e.clientX); if (v0 !== valueRef.current) onChange(v0);
    const move = (ev) => { const v = segAt(ev.clientX); if (v !== valueRef.current) onChange(v); };
    const up = () => { setDragging(false); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); };
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
  };
  return (
    <div className="twk-row"><div className="twk-lbl"><span>{label}</span></div>
      <div ref={trackRef} className={dragging ? 'twk-seg dragging' : 'twk-seg'} onPointerDown={onPointerDown}>
        <div className="twk-seg-thumb" style={{ left: `calc(2px + ${idx} * (100% - 4px) / ${n})`, width: `calc((100% - 4px) / ${n})` }} />
        {opts.map(o => <button key={o.value} type="button">{o.label}</button>)}
      </div>
    </div>
  );
}
function TweakColor({ label, value, onChange }) {
  return (
    <div className="twk-row twk-row-h">
      <div className="twk-lbl"><span>{label}</span></div>
      <input type="color" className="twk-swatch" value={value} onChange={e => onChange(e.target.value)} />
    </div>
  );
}
/* ─── END TWEAKS PANEL ───────────────────────── */

/* ─── SVG ICONS (DENTAL) ─────────────────────── */
const IconTooth = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2C8 2 5 5 5 8c0 2 1 4 2 6l1 6h8l1-6c1-2 2-4 2-6 0-3-3-6-7-6z"/>
    <line x1="10" y1="10" x2="14" y2="10"/>
  </svg>
);

const IconSmile = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
    <line x1="9" y1="9" x2="9.01" y2="9"/>
    <line x1="15" y1="9" x2="15.01" y2="9"/>
  </svg>
);

const IconImplant = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="8" y="2" width="8" height="6" rx="1"/>
    <path d="M12 8v4"/>
    <path d="M8 14v6"/>
    <path d="M16 14v6"/>
    <path d="M8 12h8"/>
  </svg>
);

const IconCleaning = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 5l14 14"/>
    <path d="M7 3h10a2 2 0 0 1 2 2v4l-2 4-2-2-2 2-2-2-2 2-2-4V5a2 2 0 0 1 2-2z"/>
  </svg>
);

const IconEndo = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2a4 4 0 0 0-4 4v6a4 4 0 0 0 8 0V6a4 4 0 0 0-4-4z"/>
    <path d="M8 12v4a4 4 0 0 0 8 0v-4"/>
  </svg>
);

const IconExtraction = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3"/>
    <path d="M10 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3"/>
    <path d="M12 8v8"/>
  </svg>
);

const IconVeneers = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14"/>
    <path d="M12 4v16"/>
    <path d="M7 6l10 12"/>
    <path d="M17 6L7 18"/>
  </svg>
);

const IconCheck = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <polyline points="2,6 5,9 10,3"/>
  </svg>
);

const IconPhone = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{color:'var(--color-accent)'}}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.86 13 19.79 19.79 0 0 1 1.75 4.37 2 2 0 0 1 3.73 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.18 6.18l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);

const IconClock = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" style={{color:'var(--color-accent)'}}>
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

const IconLocation = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" style={{color:'var(--color-accent)'}}>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);

const IconStar = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--color-accent)" stroke="none">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
);

const ToothSVG = () => (
  <svg width="280" height="280" viewBox="0 0 100 100" fill="white" opacity="1" xmlns="http://www.w3.org/2000/svg">
    <path d="M50 10 C30 10, 20 24, 20 36 C20 46, 25 54, 28 62 L30 82 L40 80 L42 62 C44 50, 46 44, 50 44 C54 44, 56 50, 58 62 L60 80 L70 82 L72 62 C75 54, 80 46, 80 36 C80 24, 70 10, 50 10 Z"/>
    <ellipse cx="50" cy="34" rx="8" ry="5" fill="none" stroke="white" strokeWidth="4"/>
  </svg>
);

/* ─── WHATSAPP NUMBER ────────────────────────── */
const WA_NUMBER = '593995846881';
const WA_MESSAGE = encodeURIComponent('Hola, quiero más información de sus servicios');

/* ─── NAVBAR ─────────────────────────────────── */
function Navbar({ onCita }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={scrolled ? 'scrolled' : 'transparent'}>
      <div className="nav-inner">
        <a href="#" className="nav-logo">
          <img
            src="media/img/logo.webp"
            alt="TonyDent Clínica Dental Integral"
            style={{
              height: '48px', width: 'auto',
              filter: scrolled ? 'none' : 'brightness(0) invert(1)',
              transition: 'filter 0.3s ease'
            }}
          />
        </a>
        <ul className="nav-links">
          <li><a href="#servicios">Servicios</a></li>
          <li><a href="#nosotros">Nosotros</a></li>
          <li><a href="#resultados">Resultados</a></li>
          <li><a href="#horarios">Horarios</a></li>
          <li><a href="#contacto">Contacto</a></li>
        </ul>
        <a
          className="nav-cta"
          href="#"
          onClick={e => { e.preventDefault(); onCita(); }}
        >
          Agendar cita
        </a>
      </div>
    </nav>
  );
}

/* ─── HERO ───────────────────────────────────── */
function Hero({ onCita }) {
  return (
    <section className="hero" id="inicio">
      <div className="hero-grid"></div>
      <div className="tooth-watermark"><ToothSVG /></div>
      <div className="hero-content">
        {/* LEFT */}
        <div>
          <div className="hero-badge">
            <span className="hero-badge-dot"></span>
            Clínica Dental Profesional
          </div>
          <h1>
            Sonrisas perfectas,<br />
            <span>experiencias</span><br />
            sin dolor.
          </h1>
          <p className="hero-sub">
            En TonyDent cuidamos tu salud bucal con tecnología avanzada, especialistas certificados y un enfoque humano. Tu sonrisa en manos expertas.
          </p>
          <div className="hero-actions">
            <a
              className="btn btn-primary"
              href="#"
              onClick={e => { e.preventDefault(); onCita(); }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
              Agendar una cita
            </a>
            <a
              className="btn btn-outline"
              href={`https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`}
              target="_blank"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              WhatsApp
            </a>
          </div>
          <div className="hero-stats">
            <div>
              <div className="hero-stat-num">15<span>+</span></div>
              <div className="hero-stat-label">Años de experiencia</div>
            </div>
            <div style={{width:'1px', background:'rgba(255,255,255,0.15)'}}></div>
            <div>
              <div className="hero-stat-num">8<span>k+</span></div>
              <div className="hero-stat-label">Sonrisas transformadas</div>
            </div>
            <div style={{width:'1px', background:'rgba(255,255,255,0.15)'}}></div>
            <div>
              <div className="hero-stat-num">6</div>
              <div className="hero-stat-label">Especialidades</div>
            </div>
          </div>
        </div>

        {/* RIGHT — floating cards */}
        <div className="hero-visual">
          <div className="hero-card-stack">
            <div className="hero-card hero-card-main">
              <div className="hero-img-placeholder">
                <ToothSVG />
                <span style={{fontSize:'11px'}}>foto clínica / equipo</span>
              </div>
              <div style={{display:'flex', flexWrap:'wrap', gap:'2px', marginTop:'8px'}}>
                {['Odontopediatría','Endodoncia','Carillas','Implantes','Ortodoncia'].map(s => (
                  <span key={s} className="service-pill">
                    <span className="service-pill-icon">+</span>{s}
                  </span>
                ))}
              </div>
            </div>
            <div className="hero-card hero-card-float">
              <div style={{display:'flex', alignItems:'center', gap:'8px', marginBottom:'14px'}}>
                <div style={{width:'32px', height:'32px', borderRadius:'50%', background:'var(--color-accent)', display:'flex', alignItems:'center', justifyContent:'center'}}>
                  <IconClock />
                </div>
                <span style={{color:'white', fontSize:'13px', fontWeight:'600', fontFamily:'var(--font-display)'}}>Atención hoy</span>
              </div>
              <div style={{color:'rgba(255,255,255,0.8)', fontSize:'13px', lineHeight:'1.6'}}>
                Lun–Vie<br />
                <strong style={{color:'white', fontSize:'17px', fontFamily:'var(--font-display)'}}>9 am – 6 pm</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── TRUST BAR ──────────────────────────────── */
function TrustBar() {
  const items = [
    { text: 'Odontólogos certificados' },
    { text: 'Tecnología dental avanzada' },
    { text: 'Atención sin dolor' },
    { text: 'Financiamiento disponible' },
  ];
  return (
    <div className="trust-bar">
      <div className="trust-bar-inner">
        {items.map((item, i) => (
          <React.Fragment key={i}>
            <div className="trust-item">
              <div className="trust-icon">
                <svg width="16" height="16" viewBox="0 0 12 12" fill="none" stroke="var(--color-accent)" strokeWidth="2.5" strokeLinecap="round">
                  <polyline points="2,6 5,9 10,3"/>
                </svg>
              </div>
              {item.text}
            </div>
            {i < items.length - 1 && <div className="trust-divider"></div>}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

/* ─── SERVICIOS ──────────────────────────────── */
const services = [
  {
    icon: <IconSmile />,
    title: 'Odontopediatría',
    desc: 'Atención dental especializada para niños y adolescentes. Creamos experiencias positivas para que los más pequeños amen cuidar su sonrisa.'
  },
  {
    icon: <IconTooth />,
    title: 'Odontología General',
    desc: 'Limpiezas, calzas, resinas y chequeos preventivos. Mantenemos tu salud bucal con tratamientos integrales y personalizados.'
  },
  {
    icon: <IconImplant />,
    title: 'Rehabilitación Oral',
    desc: 'Implantes, prótesis y coronas para recuperar la función y estética de tu boca. Devuélvele la confianza a tu sonrisa.'
  },
  {
    icon: <IconEndo />,
    title: 'Endodoncia',
    desc: 'Tratamiento de conductos (endodoncia) con tecnología de punta. Salvamos tus dientes sin dolor y con máxima precisión.'
  },
  {
    icon: <IconExtraction />,
    title: 'Extracción de Molares',
    desc: 'Extracciones seguras y mínimamente invasivas. Protocolos de sedación para una experiencia cómoda y sin ansiedad.'
  },
  {
    icon: <IconVeneers />,
    title: 'Carillas de Cerámica',
    desc: 'Diseño de sonrisa con carillas de cerámica de alta estética. Transforma tu sonrisa en una sesión con resultados naturales.'
  },
];

function Servicios({ onCita }) {
  return (
    <section className="section-services" id="servicios">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Nuestros servicios</div>
          <h2>Cuidado dental integral para toda la familia</h2>
          <p>Contamos con instalaciones modernas y un equipo de especialistas comprometidos con tu salud bucal y tu bienestar.</p>
        </div>
        <div className="services-grid">
          {services.map((s, i) => (
            <div className="service-card" key={i}>
              <div className="service-icon-wrap">{s.icon}</div>
              <div className="service-title">{s.title}</div>
              <p className="service-desc">{s.desc}</p>
            </div>
          ))}
        </div>
        <div style={{textAlign:'center', marginTop:'48px'}}>
          <a
            className="btn btn-primary"
            href="#"
            onClick={e => { e.preventDefault(); onCita(); }}
          >
            Agenda tu cita ahora
          </a>
        </div>
      </div>
    </section>
  );
}

/* ─── POR QUÉ NOSOTROS ───────────────────────── */
function PorQueNosotros() {
  const features = [
    { strong: 'Especialistas certificados:', text: 'Odontólogos con formación continua y amplia experiencia en cada especialidad dental.' },
    { strong: 'Tecnología de vanguardia:', text: 'Equipos modernos de diagnóstico y tratamiento: radiografía digital, escáner intraoral y más.' },
    { strong: 'Experiencia sin dolor:', text: 'Protocolos de anestesia y sedación consciente para que tu visita sea cómoda y libre de ansiedad.' },
    { strong: 'Atención personalizada:', text: 'Cada paciente recibe un plan de tratamiento único, diseñado según sus necesidades y expectativas.' },
    { strong: 'Horarios flexibles:', text: 'Atención de lunes a sábado con horarios que se adaptan a tu agenda. Porque tu tiempo es valioso.' },
  ];
  return (
    <section className="section-why" id="nosotros">
      <div className="container">
        <div className="why-grid">
          <div className="why-text">
            <div className="section-label">¿Por qué elegirnos?</div>
            <h2>Salud dental con <span>excelencia</span></h2>
            <p>
              En TonyDent nos apasiona transformar sonrisas. Combinamos tecnología avanzada con un enfoque humano para ofrecerte la mejor experiencia odontológica de Quito Sur.
            </p>
            <ul className="features-list">
              {features.map((f, i) => (
                <li className="feature-item" key={i}>
                  <div className="feature-check"><IconCheck /></div>
                  <div className="feature-text"><strong>{f.strong}</strong> {f.text}</div>
                </li>
              ))}
            </ul>
          </div>
          <div className="why-visual">
            <div className="why-stat-card">
              <div className="why-num">15<span>+</span></div>
              <div className="why-label">Años de experiencia</div>
              <div className="why-sublabel">en odontología integral</div>
            </div>
            <div className="why-stat-card">
              <div className="why-num">8<span>k</span></div>
              <div className="why-label">Sonrisas transformadas</div>
              <div className="why-sublabel">y contando</div>
            </div>
            <div className="why-stat-card accent-card" style={{display:'flex', alignItems:'center', gap:'24px'}}>
              <div>
                <div style={{display:'flex', gap:'3px', marginBottom:'8px'}}>
                  {[1,2,3,4,5].map(n => <IconStar key={n} />)}
                </div>
                <div className="why-label" style={{fontSize:'15px', color:'white', fontWeight:'600'}}>Atención de excelencia</div>
                <div className="why-sublabel" style={{marginTop:'4px'}}>La confianza de nuestros pacientes nos impulsa cada día</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── GOOGLE REVIEWS ──────────────────────────── */
const reviews = [
  {
    text: 'Excelente atención, me explicaron todo el procedimiento y no sentí nada de dolor. Quedé encantada con mi limpieza dental.',
    author: 'María Fernanda C.',
    date: 'Hace 2 semanas'
  },
  {
    text: 'Llevé a mi hija de 7 años por primera vez y la doctora fue muy paciente y cariñosa. Ahora mi hija quiere volver. Recomendadísimo.',
    author: 'Carlos M.',
    date: 'Hace 1 mes'
  },
  {
    text: 'Me realicé carillas de cerámica y el resultado es espectacular. Mi sonrisa cambió completamente. Profesionales de primer nivel.',
    author: 'Andrea L.',
    date: 'Hace 3 semanas'
  },
];

function Reviews() {
  return (
    <section className="section-reviews" id="resenas">
      <div className="container">
        <div className="reviews-header">
          <div className="section-label">Lo que dicen nuestros pacientes</div>
          <h2>Historias de sonrisas reales</h2>
          <p>La mejor prueba de nuestro trabajo son los resultados y la satisfacción de quienes confían en nosotros.</p>
        </div>
        <div className="reviews-grid">
          {reviews.map((r, i) => (
            <div className="review-card" key={i}>
              <div className="review-stars">
                {[1,2,3,4,5].map(n => <IconStar key={n} />)}
              </div>
              <p className="review-text">"{r.text}"</p>
              <div className="review-author">{r.author}</div>
              <div className="review-date">{r.date}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── BEFORE & AFTER ──────────────────────────── */
function BeforeAfter() {
  const cases = [
    { title: 'Carillas de cerámica', label: 'Antes / Después' },
    { title: 'Blanqueamiento dental', label: 'Antes / Después' },
    { title: 'Ortodoncia invisible', label: 'Antes / Después' },
  ];
  return (
    <section className="section-before-after" id="resultados">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Resultados reales</div>
          <h2>Antes y después</h2>
          <p>En odontología, los resultados hablan por sí solos. Mira algunas de nuestras transformaciones.</p>
        </div>
        <div className="before-after-grid">
          {cases.map((c, i) => (
            <div className="ba-card" key={i}>
              <img src={`media/img/antes-despues-${i+1}.webp`} alt={c.title} onError={e => {
                e.target.style.display = 'none';
                e.target.nextElementSibling.style.display = 'flex';
              }} />
              <div style={{display:'none', width:'100%', height:'300px', background:'var(--bg-light)', alignItems:'center', justifyContent:'center', borderRadius:'var(--radius-lg)'}}>
                <span style={{color:'var(--text-light)', fontSize:'13px', fontFamily:'monospace'}}>antes-despues-{i+1}.webp</span>
              </div>
              <div className="ba-card-label">{c.label}</div>
              <div className="ba-card-overlay">
                <h4>{c.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── HORARIOS Y CONTACTO ────────────────────── */
function HorariosContacto({ onCita }) {
  return (
    <section className="section-hours" id="horarios">
      <div className="container">
        <div style={{textAlign:'center', marginBottom:'56px'}}>
          <div className="section-label">Visítanos</div>
          <h2 style={{fontFamily:'var(--font-display)', fontSize:'clamp(28px,3.5vw,40px)', color:'var(--color-primary)', marginBottom:'12px'}}>
            Horarios y contacto
          </h2>
          <p style={{maxWidth:'480px', margin:'0 auto'}}>Estamos aquí cuando más lo necesitas. Visítanos en Quito Sur o contáctanos directamente.</p>
        </div>
        <div className="hours-grid">
          <div className="hours-card">
            <h3>🗓 Horario de atención</h3>
            {[
              { day: 'Lunes a Viernes', time: '9:00 am – 6:00 pm' },
              { day: 'Sábados', time: '9:00 am – 2:00 pm' },
              { day: 'Domingos y Feriados', time: 'Cerrado' },
            ].map((h, i) => (
              <div className="hours-row" key={i}>
                <span className="hours-day">{h.day}</span>
                <span className="hours-time">{h.time}</span>
              </div>
            ))}
          </div>
          <div className="contact-card" id="contacto">
            <div>
              <div className="section-label">Contáctanos</div>
              <h3>Estamos cerca de ti</h3>
              <p>Agenda tu cita o resuelve tus dudas directamente con nuestro equipo.</p>
            </div>
            <div style={{display:'flex', flexDirection:'column', gap:'12px'}}>
              <a className="phone-link" href={`tel:+${WA_NUMBER}`}>
                <span className="phone-icon"><IconPhone /></span>
                099 584 6881
              </a>
            </div>
            <div className="emergency-badge">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" style={{color:'oklch(55% 0.15 25)', flexShrink:0}}>
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              <span>Para emergencias dentales, llámanos directamente o escríbenos por WhatsApp.</span>
            </div>
            <a
              className="btn btn-primary"
              href="#"
              onClick={e => { e.preventDefault(); onCita(); }}
              style={{width:'100%', justifyContent:'center'}}
            >
              Agendar cita en línea
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── CTA FINAL ──────────────────────────────── */
function CTAFinal({ onCita }) {
  return (
    <section className="section-cta">
      <div className="container">
        <div className="cta-inner">
          <div className="section-label" style={{color:'rgba(255,255,255,0.9)', justifyContent:'center'}}>Tu sonrisa nos importa</div>
          <h2>¿Listo para transformar tu sonrisa?</h2>
          <p>Agenda tu cita hoy y descubre por qué miles de pacientes confían en TonyDent. Primera consulta con descuento especial.</p>
          <div className="cta-actions">
            <a
              className="btn-white"
              href="#"
              onClick={e => { e.preventDefault(); onCita(); }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
              Agendar cita
            </a>
            <a
              className="btn btn-outline"
              href={`https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`}
              target="_blank"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              Escríbenos al WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── FOOTER ─────────────────────────────────── */
function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src="media/img/logo.webp" alt="TonyDent" style={{height:'44px', filter:'brightness(0) invert(1)', opacity:0.85}} />
            <p>
              TonyDent Clínica Dental Integral: atención odontológica de excelencia en Quito Sur. Tu sonrisa en manos expertas, sin dolor.
            </p>
          </div>
          <div className="footer-col">
            <h4>Servicios</h4>
            <ul className="footer-links">
              {['Odontopediatría','Odontología General','Rehabilitación Oral','Endodoncia','Extracción de Molares','Carillas de Cerámica'].map(s => (
                <li key={s}><a href="#servicios">{s}</a></li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h4>Contacto</h4>
            <div className="footer-phone">
              <IconPhone />
              <a href={`tel:+${WA_NUMBER}`}>099 584 6881</a>
            </div>
            <div style={{marginTop:'16px', display:'flex', alignItems:'flex-start', gap:'10px'}}>
              <IconLocation />
              <div style={{fontSize:'13px', lineHeight:'1.7'}}>
                <div style={{color:'white', fontWeight:'600'}}>Quito Sur</div>
                <div>Susana Letor y E1B, esquina</div>
                <div>2do piso, sector El Conde</div>
              </div>
            </div>
            <div style={{marginTop:'12px', display:'flex', alignItems:'flex-start', gap:'10px'}}>
              <IconClock />
              <div style={{fontSize:'13px', lineHeight:'1.7'}}>
                <div style={{color:'white', fontWeight:'600'}}>Lun–Vie: 9am–6pm</div>
                <div>Sáb: 9am–2pm</div>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 TonyDent Clínica Dental Integral. Todos los derechos reservados.</span>
          <span>Hecho por <a href="https://craftmarketing.agency/" target="_blank" rel="noopener noreferrer">Craft Agency</a></span>
        </div>
      </div>
    </footer>
  );
}

/* ─── TWEAKS ─────────────────────────────────── */
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accentColor": "#27A438",
  "primaryColor": "#1D2A78",
  "showStats": true,
  "roundness": "medium"
}/*EDITMODE-END*/;

function TweaksApp() {
  const { tweaks, setTweak } = useTweaks(TWEAK_DEFAULTS);

  useEffect(() => {
    document.documentElement.style.setProperty('--color-accent', tweaks.accentColor);
    document.documentElement.style.setProperty('--color-accent-dark', tweaks.accentColor);
    document.documentElement.style.setProperty('--color-primary', tweaks.primaryColor);
    document.documentElement.style.setProperty('--color-primary-dark', tweaks.primaryColor);
    const radii = { small: '6px', medium: '12px', large: '20px' };
    const r = radii[tweaks.roundness] || '12px';
    document.documentElement.style.setProperty('--radius-md', r);
    document.documentElement.style.setProperty('--radius-lg', tweaks.roundness === 'small' ? '12px' : tweaks.roundness === 'large' ? '28px' : '20px');
  }, [tweaks]);

  return (
    <TweaksPanel title="Tweaks">
      <TweakSection label="Colores de marca">
        <TweakColor label="Color acento (verde)" id="accentColor" value={tweaks.accentColor} onChange={v => setTweak('accentColor', v)} />
        <TweakColor label="Color primario (azul)" id="primaryColor" value={tweaks.primaryColor} onChange={v => setTweak('primaryColor', v)} />
      </TweakSection>
      <TweakSection label="Estilo">
        <TweakRadio label="Bordes" id="roundness" value={tweaks.roundness}
          options={[{label:'Suave', value:'small'},{label:'Medio', value:'medium'},{label:'Grande', value:'large'}]}
          onChange={v => setTweak('roundness', v)} />
      </TweakSection>
      <TweakSection label="Contenido">
        <TweakToggle label="Estadísticas en hero" id="showStats" value={tweaks.showStats} onChange={v => setTweak('showStats', v)} />
      </TweakSection>
    </TweaksPanel>
  );
}

/* ─── APP ────────────────────────────────────── */
function App() {
  const [modalOpen, setModalOpen] = useState(false);

  const openModal = () => {
    setModalOpen(true);
    document.getElementById('citaModal').classList.add('active');
  };
  const closeModalFn = () => {
    setModalOpen(false);
    document.getElementById('citaModal').classList.remove('active');
  };

  useEffect(() => {
    window.closeModal = closeModalFn;
    const overlay = document.getElementById('citaModal');
    const handler = (e) => { if (e.target === overlay) closeModalFn(); };
    overlay.addEventListener('click', handler);
    return () => overlay.removeEventListener('click', handler);
  }, []);

  return (
    <>
      <TweaksApp />
      <Navbar onCita={openModal} />
      <Hero onCita={openModal} />
      <TrustBar />
      <Servicios onCita={openModal} />
      <PorQueNosotros />
      <Reviews />
      <BeforeAfter />
      <HorariosContacto onCita={openModal} />
      <CTAFinal onCita={openModal} />
      <section className="section-map" id="ubicacion">
        <div className="container">
          <div style={{textAlign:'center', marginBottom:'40px'}}>
            <div className="section-label">Ubicación</div>
            <h2 style={{fontFamily:'var(--font-display)', fontSize:'clamp(28px,3.5vw,40px)', color:'var(--color-primary)', marginBottom:'12px'}}>
              Cómo llegar
            </h2>
            <p style={{maxWidth:'480px', margin:'0 auto'}}>
              Estamos en Quito Sur, Susana Letor y E1B esquina, segundo piso, sector El Conde.
            </p>
          </div>
          <div className="map-wrapper">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.7!2d-78.55!3d-0.31!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMMKwMTgnMzYuMCJTIDc4wrAzMycwMC4wIlc!5e0!3m2!1ses!2sec!4v1700000000000"
              width="100%"
              height="400"
              style={{border:0, borderRadius:'var(--radius-lg)'}}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
