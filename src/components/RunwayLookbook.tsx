import { useEffect, useRef, useState } from "react";

const MODELS = "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261102_042056_1a704ff7-b0e5-4a9f-bbda-62392b819fb6.png&w=3840&q=85";
const PIECES = "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261102_042057_080e85b0-b4aa-4072-8eb9-2304c7baf42b.png&w=2400&q=85";

// Each model's box on the 960 x 540 sheet: x0, x1
const LOOKS: [number, number][] = [
  [12, 176],
  [178, 330],
  [331, 470],
  [476, 633],
  [634, 767],
  [767, 956]
];
const Y0 = 48, Y1 = 496, FIRST = 15;

// Each piece's box on the 960 x 720 sheet: x0, x1, y0, y1, name, price
const ITEMS: [number, number, number, number, string, string][] = [
  [26, 224, 28, 214, "Feather Jacket", "$2,900"],
  [304, 412, 22, 236, "Satin Wide Leg Trousers", "$1,450"],
  [530, 666, 12, 242, "Pleated Dress", "$2,200"],
  [752, 922, 100, 146, "Gold Waist Belt", "$420"],
  [70, 176, 246, 466, "Satin Trench Dress", "$2,350"],
  [294, 422, 294, 432, "Top Handle Bag", "$980"],
  [508, 688, 240, 452, "Billow Sleeve Blouse", "$860"],
  [780, 890, 252, 466, "Tie Waist Trousers", "$740"],
  [64, 178, 484, 698, "Powder Long Coat", "$1,980"],
  [316, 396, 482, 698, "Ivory Straight Trousers", "$690"],
  [530, 672, 508, 682, "Sculpted Ruffle Top", "$1,120"],
  [754, 916, 484, 700, "Pleated Maxi Skirt", "$1,340"]
];

// Depth stops from d = -1 (leaving past the rail) to d = 5 (arriving out of haze)
const KX = [1.2, 0.744, 0.496, 0.346, 0.235, 0.15, 0.085];
const KF = [1.14, 0.89, 0.777, 0.704, 0.651, 0.616, 0.59];
const KH = [1.18, 0.832, 0.574, 0.436, 0.334, 0.258, 0.19];
const KB = [0, 0, 1.5, 4, 8, 12, 17];
const KO = [1, 1, 1, 1, 0.86, 0.5, 0];

const N = LOOKS.length;
const wrap = (x: number, n: number) => ((x % n) + n) % n;
const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));

export default function RunwayLookbook() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const rollRef = useRef<HTMLSpanElement>(null);

  const [cartCount, setCartCount] = useState(0);
  const [favorites, setFavorites] = useState<{ [key: number]: boolean }>({});
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    const rail = railRef.current;
    const line = lineRef.current;
    const ring = ringRef.current;
    const roll = rollRef.current;

    if (!stage || !rail || !line || !ring || !roll) return;

    // Build people DOM nodes
    line.innerHTML = "";
    const people = LOOKS.map(([a, b], i) => {
      const e = document.createElement("div");
      e.className = "mv-m";
      e.dataset.i = String(i);

      const w = b - a;
      const h = Y1 - Y0;
      e.innerHTML = `
        <svg viewBox="${a} ${Y0} ${w} ${h}" aria-hidden="true" style="display:block;position:relative;width:100%;height:100%">
          <svg x="${a}" y="${Y0}" width="${w}" height="${h}" viewBox="${a} ${Y0} ${w} ${h}">
            <image href="${MODELS}" width="960" height="540" />
          </svg>
        </svg>
      `;
      line.appendChild(e);
      return { e, r: (b - a) / (Y1 - Y0), f: "", o: "" };
    });

    // Build cards DOM nodes
    rail.innerHTML = "";
    const cards = ITEMS.map(([a, b, c, d, name, price], i) => {
      const e = document.createElement("article");
      e.className = "mv-card" + (i % 2 ? " mv-alt" : "");
      const w = b - a;
      const h = d - c;
      e.innerHTML = `
        <button class="mv-fav" aria-pressed="false" aria-label="Save ${name}">
          <svg viewBox="0 0 24 24"><path d="M12 20S3.5 15 3.5 9A4.6 4.6 0 0 1 12 6.6 4.600 4.600 0 0 1 20.500 9C20.500 15 12 20 12 20Z"/></svg>
        </button>
        <span class="mv-shot">
          <svg viewBox="${a} ${c} ${w} ${h}" aria-hidden="true" style="display:block;width:100%;height:100%">
            <svg x="${a}" y="${c}" width="${w}" height="${h}" viewBox="${a} ${c} ${w} ${h}">
              <image href="${PIECES}" width="960" height="720" />
            </svg>
          </svg>
        </span>
        <div class="mv-meta">
          <h3 class="mv-wide">${name}</h3>
          <span>${price}</span>
          <button class="mv-add" aria-label="Add ${name} to cart"></button>
        </div>
      `;
      rail.appendChild(e);
      return e;
    });

    // Build rolling number options
    roll.innerHTML = "";
    for (let i = 0; i <= N; i++) {
      const b = document.createElement("b");
      b.textContent = String(FIRST + (i % N));
      roll.appendChild(b);
    }

    // Cart and Favorite clicks
    const handleRailClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const favBtn = target.closest(".mv-fav");
      if (favBtn) {
        const isFav = favBtn.getAttribute("aria-pressed") === "true";
        favBtn.setAttribute("aria-pressed", isFav ? "false" : "true");
      }
      if (target.closest(".mv-add")) {
        setCartCount((c) => c + 1);
      }
    };
    rail.addEventListener("click", handleRailClick);

    // Physics and Layout variables
    let W = 0, H = 0, base = 0, cardS = 0, side = false, dirty = true;
    let p = 0, target = 0, last = 0;
    let mx = 0, my = 0, cx = 0, cy = 0;
    let down = false, sx = 0, st = 0, moved = 0;
    let wheelT: ReturnType<typeof setTimeout> | undefined;

    const calm = window.matchMedia("(prefers-reduced-motion:reduce)").matches;

    function size() {
      if (!stage || !rail || !roll) return;
      W = stage.clientWidth;
      H = stage.clientHeight;
      base = H * 1.2;
      side = window.innerWidth <= 820;

      people.forEach((m) => {
        m.e.style.width = base * m.r + "px";
        m.e.style.height = base + "px";
      });

      cardS = side ? 160 : rail.clientHeight / 3;
      cards.forEach((c) => {
        c.style.height = side ? "100%" : cardS + "px";
      });

      dirty = true;
    }

    function paint() {
      people.forEach((m, i) => {
        let d = wrap(i - p, N);
        if (d > N - 1) d -= N;

        const k = clamp(d + 1, 0, 6);
        const a = Math.floor(k);
        const b = Math.min(6, a + 1);
        const t = k - a;
        const mix = (A: number[]) => A[a] + (A[b] - A[a]) * t;

        const h = mix(KH) * H;
        const s = h / base;
        const w = h * m.r;
        const x = mix(KX) * W - w / 2;
        const y = mix(KF) * H - h;

        m.e.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${s.toFixed(4)})`;

        const f = mix(KB) / s;
        const fs = f < 0.2 ? "none" : `blur(${f.toFixed(1)}px)`;
        const o = mix(KO).toFixed(3);

        if (fs !== m.f) {
          m.f = fs;
          m.e.style.filter = fs;
        }
        if (o !== m.o) {
          m.o = o;
          m.e.style.opacity = o;
        }
        m.e.style.zIndex = String(100 - Math.round(d * 10));
      });

      const all = cardS * ITEMS.length;
      cards.forEach((c, i) => {
        let y = wrap(i * cardS - p * 2 * cardS, all);
        if (y > all - cardS) y -= all;
        c.style.transform = side
          ? `translate3d(${y.toFixed(1)}px,0,0)`
          : `translate3d(0,${y.toFixed(1)}px,0)`;
      });

      if (roll.firstChild) {
        const itemH = (roll.firstChild as HTMLElement).offsetHeight || 38;
        roll.style.transform = `translate3d(0,${(-wrap(p, N) * itemH).toFixed(1)}px,0)`;
      }
    }

    let animId: number;
    function frame(now: number) {
      const dt = Math.min(50, now - last) || 16;
      last = now;
      const was = p;

      if (calm) {
        p = target;
      } else {
        p += (target - p) * (1 - Math.exp(-dt * 0.0072));
      }

      if (Math.abs(target - p) < 0.0004) p = target;
      if (p !== was || dirty) {
        dirty = false;
        paint();
      }

      cx += (mx - cx) * 0.32;
      cy += (my - cy) * 0.32;
      ring.style.transform = `translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0)`;

      animId = requestAnimationFrame(frame);
    }

    const PULL = () => Math.max(150, W * 0.2);

    const onPointerEnter = (e: PointerEvent) => {
      if (e.pointerType === "mouse") ring.classList.add("mv-show");
    };

    const onPointerLeave = () => {
      ring.classList.remove("mv-show");
    };

    const onPointerMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      mx = e.clientX - r.left;
      my = e.clientY - r.top;
      if (!down) return;
      const dx = e.clientX - sx;
      moved = Math.max(moved, Math.abs(dx));
      target = st + dx / PULL();
    };

    const onPointerDown = (e: PointerEvent) => {
      const targetEl = e.target as HTMLElement;
      if (targetEl.closest("a")) return;
      down = true;
      sx = e.clientX;
      st = target;
      moved = 0;
      stage.setPointerCapture(e.pointerId);
      ring.classList.add("mv-drag");
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!down) return;
      down = false;
      ring.classList.remove("mv-drag");

      if (moved < 6) {
        const hit = document
          .elementsFromPoint(e.clientX, e.clientY)
          .find((x) => x.classList && x.classList.contains("mv-m")) as HTMLElement | undefined;
        if (hit && hit.dataset.i !== undefined) {
          let d = wrap(+hit.dataset.i - target, N);
          d = Math.round(d);
          if (d > 0 && d < N) target = Math.round(target) + d;
        }
      } else {
        target = Math.round(target);
      }
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      target += clamp(e.deltaY + e.deltaX, -120, 120) / 420;
      if (wheelT) clearTimeout(wheelT);
      wheelT = setTimeout(() => {
        target = Math.round(target);
      }, 150);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (["ArrowRight", "ArrowDown"].includes(e.key)) {
        e.preventDefault();
        target = Math.round(target) + 1;
      }
      if (["ArrowLeft", "ArrowUp"].includes(e.key)) {
        e.preventDefault();
        target = Math.round(target) - 1;
      }
    };

    window.addEventListener("resize", size);
    stage.addEventListener("pointerenter", onPointerEnter);
    stage.addEventListener("pointerleave", onPointerLeave);
    stage.addEventListener("pointermove", onPointerMove);
    stage.addEventListener("pointerdown", onPointerDown);
    stage.addEventListener("pointerup", onPointerUp);
    stage.addEventListener("pointercancel", onPointerUp);
    stage.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKeyDown);

    // Preload images
    Promise.all([MODELS, PIECES].map((u) => {
      const img = new Image();
      img.src = u;
      return img.decode().catch(() => {});
    })).then(() => {
      size();
      paint();
      setIsLoaded(true);
    });

    size();
    animId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", size);
      stage.removeEventListener("pointerenter", onPointerEnter);
      stage.removeEventListener("pointerleave", onPointerLeave);
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerdown", onPointerDown);
      stage.removeEventListener("pointerup", onPointerUp);
      stage.removeEventListener("pointercancel", onPointerUp);
      stage.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
      rail.removeEventListener("click", handleRailClick);
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      className="mv-page-container relative w-full rounded-3xl overflow-hidden border border-[#E8E2D8] shadow-2xl bg-white select-none my-8"
      style={{
        // Responsive unit --u
        // @ts-ignore
        "--u": "min(calc(100vw / 1600), calc(100vh / 900))",
        "--ink": "#16191f",
        "--mid": "#737b86",
        "--dim": "#a4adb8",
        "--line": "#e6ebf0",
        "--ice": "#e9f0f7",
        height: "clamp(580px, 80vh, 850px)",
      }}
    >
      <style>{`
        .mv-wide { font-family: 'Michroma', sans-serif; text-transform: uppercase; }
        .mv-page { height: 100%; display: grid; grid-template-rows: auto 1fr; background: #fff; }
        .mv-header { position: relative; z-index: 5; background: #fff; padding: calc(18*var(--u)) calc(40*var(--u)) calc(14*var(--u)); border-bottom: 1px solid var(--line); }
        .mv-r1 { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; }
        .mv-brand { font-size: calc(15.5*var(--u)); letter-spacing: .2em; color: var(--ink); text-decoration: none; }
        .mv-tabs { display: flex; gap: calc(48*var(--u)); font-size: calc(14.5*var(--u)); letter-spacing: .14em; color: var(--dim); }
        .mv-tabs a { transition: color .25s; text-decoration: none; color: inherit; }
        .mv-tabs a:hover, .mv-tabs .mv-on { color: var(--ink); }
        .mv-acct { justify-self: end; display: flex; align-items: center; gap: calc(22*var(--u)); font-size: calc(9.5*var(--u)); letter-spacing: .12em; }
        .mv-acct svg { width: calc(17*var(--u)); height: calc(17*var(--u)); fill: none; stroke: currentColor; stroke-width: 1.5; }
        .mv-r2 { display: flex; justify-content: center; gap: calc(60*var(--u)); margin-top: calc(14*var(--u)); font-size: calc(9.5*var(--u)); letter-spacing: .14em; }
        .mv-r2 a { transition: color .2s; text-decoration: none; color: inherit; }
        .mv-r2 a:hover { color: var(--mid); }
        .mv-main { position: relative; display: grid; grid-template-columns: 1fr calc(372*var(--u)); min-height: 0; height: 100%; }
        .mv-stage { position: relative; overflow: hidden; min-width: 0; touch-action: pan-y; user-select: none; cursor: none;
          background: linear-gradient(transparent 60%, rgba(255,255,255,.72) 100%), linear-gradient(90deg, #f1f5fa 0%, #e7eff6 38%, #eef4f9 62%, #f6f9fc 100%); }
        .mv-line { position: absolute; inset: 0; }
        .mv-m { position: absolute; left: 0; top: 0; transform-origin: 0 0; will-change: transform, filter; cursor: none; }
        .mv-m:before { content: ""; position: absolute; left: 8%; right: 8%; bottom: -1.6%; height: 3.6%; border-radius: 50%; background: radial-gradient(closest-side, rgba(70,85,105,.24), transparent); }
        .mv-intro { position: absolute; z-index: 2; left: calc(40*var(--u)); top: calc(30*var(--u)); width: calc(390*var(--u)); pointer-events: none; }
        .mv-intro h2 { font-weight: 400; font-size: calc(22*var(--u)); line-height: 1.2; letter-spacing: .16em; white-space: nowrap; color: var(--ink); }
        .mv-intro p { margin-top: calc(14*var(--u)); font-size: calc(13.5*var(--u)); line-height: 1.62; letter-spacing: .012em; color: var(--mid); font-family: system-ui, sans-serif; }
        .mv-tag { position: absolute; z-index: 2; left: calc(40*var(--u)); bottom: calc(36*var(--u)); }
        .mv-look { display: flex; font-size: calc(29*var(--u)); line-height: calc(38*var(--u)); letter-spacing: .14em; gap: .5em; pointer-events: none; color: var(--ink); }
        .mv-win { height: calc(38*var(--u)); overflow: hidden; }
        .mv-roll { display: block; will-change: transform; }
        .mv-roll b { display: block; font-weight: 400; height: calc(38*var(--u)); }
        .mv-shop { display: inline-block; margin-top: calc(12*var(--u)); font-size: calc(9.5*var(--u)); letter-spacing: .14em; padding-bottom: calc(4*var(--u)); border-bottom: 1px solid currentColor; color: var(--ink); text-decoration: none; }
        .mv-ring { position: absolute; z-index: 4; left: 0; top: 0; width: calc(46*var(--u)); height: calc(46*var(--u)); margin: calc(-23*var(--u)) 0 0 calc(-23*var(--u)); border: calc(2.5*var(--u)) solid #16191f; border-radius: 99px; pointer-events: none; opacity: 0; transition: width .22s cubic-bezier(.2,.8,.2,1), height .22s cubic-bezier(.2,.8,.2,1), margin .22s cubic-bezier(.2,.8,.2,1), opacity .2s; }
        .mv-ring.mv-show { opacity: 1; }
        .mv-ring.mv-drag { width: calc(84*var(--u)); height: calc(34*var(--u)); margin: calc(-17*var(--u)) 0 0 calc(-42*var(--u)); }
        .mv-rail { position: relative; overflow: hidden; background: #f3f6fa; min-height: 0; height: 100%; border-left: 1px solid var(--line); }
        .mv-card { position: absolute; left: 0; top: 0; width: 100%; display: flex; flex-direction: column; padding: calc(16*var(--u)) calc(22*var(--u)) calc(16*var(--u)); will-change: transform; background: #f3f6fa; }
        .mv-card.mv-alt { background: #fff; }
        .mv-fav { position: absolute; left: calc(22*var(--u)); top: calc(18*var(--u)); width: calc(22*var(--u)); height: calc(22*var(--u)); z-index: 1; color: var(--ink); background: none; border: 0; cursor: pointer; }
        .mv-fav svg { width: 100%; height: 100%; fill: none; stroke: currentColor; stroke-width: 1.4; transition: fill .2s; }
        .mv-fav[aria-pressed=true] svg { fill: #d8a7a0; stroke: #b98179; }
        .mv-shot { flex: 1; min-height: 0; display: block; }
        .mv-shot svg { display: block; width: 100%; height: 100%; }
        .mv-meta { display: grid; grid-template-columns: 1fr auto; align-items: end; margin-top: calc(8*var(--u)); }
        .mv-meta h3 { font-weight: 400; font-size: calc(9.5*var(--u)); letter-spacing: .14em; color: var(--ink); }
        .mv-meta span { display: block; grid-column: 1; margin-top: calc(6*var(--u)); font-size: calc(12.5*var(--u)); color: var(--mid); letter-spacing: .03em; font-family: system-ui, sans-serif; }
        .mv-add { grid-column: 2; grid-row: 1/3; width: calc(26*var(--u)); height: calc(26*var(--u)); position: relative; transition: transform .2s; background: none; border: 0; cursor: pointer; }
        .mv-add:before, .mv-add:after { content: ""; position: absolute; left: 50%; top: 50%; width: calc(15*var(--u)); height: 1.5px; margin: -.75px 0 0 calc(-7.5*var(--u)); background: var(--ink); }
        .mv-add:after { transform: rotate(90deg); }
        .mv-add:hover { transform: rotate(90deg); }

        @media (max-width: 820px) {
          .mv-page-container { height: 750px !important; }
          .mv-header { padding: 14px 16px 12px; }
          .mv-r1 { grid-template-columns: 1fr auto; }
          .mv-tabs, .mv-r2, .mv-acct > a:not(:last-child) { display: none; }
          .mv-brand { font-size: 14px; }
          .mv-main { grid-template-columns: 1fr; grid-template-rows: 1fr 190px; }
          .mv-stage { cursor: auto; }
          .mv-m { cursor: auto; }
          .mv-ring { display: none; }
          .mv-intro { left: 16px; top: 18px; width: calc(100% - 32px); }
          .mv-intro h2 { font-size: 17px; }
          .mv-intro p { display: none; }
          .mv-tag { left: 16px; bottom: 18px; }
          .mv-look { font-size: 22px; line-height: 30px; }
          .mv-win, .mv-roll b { height: 30px; }
          .mv-card { width: 160px; height: 100%; padding: 12px; }
          .mv-fav { left: 10px; top: 10px; }
        }
      `}</style>

      <div className="mv-page">
        {/* Header */}
        <header className="mv-header">
          <div className="mv-r1">
            <a className="mv-brand mv-wide" href="#runway" aria-label="Maison Vell">
              Maison Vell
            </a>
            <nav className="mv-tabs mv-wide" aria-label="Sections">
              <a className="mv-on" href="#runway" aria-current="page">Runway</a>
              <a href="#the-maison">The Maison</a>
              <a href="#lookbook">Lookbook</a>
              <a href="#shop">Shop</a>
            </nav>
            <div className="mv-acct mv-wide">
              <a href="#login" className="hover:opacity-60 transition-opacity">Login</a>
              <a href="#search" aria-label="Search">
                <svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg>
              </a>
              <a href="#saved" aria-label="Saved">
                <svg viewBox="0 0 24 24"><path d="M12 20S3.5 15 3.5 9A4.6 4.6 0 0 1 12 6.6 4.600 4.600 0 0 1 20.500 9C20.500 15 12 20 12 20Z"/></svg>
              </a>
              <a href="#bag" aria-label="Bag">
                <svg viewBox="0 0 24 24"><path d="M5 8h14l1 13H4Z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/></svg>
              </a>
              <a href="#cart" className="hover:opacity-60 transition-opacity">
                Cart (<span>{cartCount}</span>)
              </a>
            </div>
          </div>
          <nav className="mv-r2 mv-wide" aria-label="Departments">
            <a href="#collections">Collections</a>
            <a href="#clothing">Clothing</a>
            <a href="#lookbook">Lookbook</a>
            <a href="#beauty">Beauty</a>
            <a href="#accessories">Accessories</a>
            <a href="#our-world">Our World</a>
          </nav>
        </header>

        {/* Main: Runway Stage + Product Rail */}
        <div className="mv-main">
          {/* 3D Runway Perspective Stage */}
          <section
            ref={stageRef}
            className="mv-stage"
            aria-label="Runway looks. Drag, scroll or use arrow keys to change look."
            tabIndex={0}
          >
            <div ref={lineRef} className="mv-line"></div>

            <div className="mv-intro">
              <h2 className="mv-wide">Spring Summer 2027</h2>
              <p>
                A study in softness and strength. The new season collection from Maison Vell blends delicate textures and modern silhouettes, crafted for a more beautiful tomorrow.
              </p>
            </div>

            <div className="mv-tag">
              <div className="mv-look mv-wide" aria-live="polite">
                <span>Look</span>
                <span className="mv-win">
                  <span ref={rollRef} className="mv-roll"></span>
                </span>
              </div>
              <a className="mv-shop mv-wide" href="#shop-look">
                Shop the look
              </a>
            </div>

            <div ref={ringRef} className="mv-ring"></div>
          </section>

          {/* Sync Product Cards Rail */}
          <aside ref={railRef} className="mv-rail" aria-label="Pieces in this look"></aside>
        </div>
      </div>
    </div>
  );
}
