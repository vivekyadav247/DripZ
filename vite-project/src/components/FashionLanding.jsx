import React, { useRef, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

// Vertical AnimatedDripZ component
const AnimatedDripZ = () => {
  const text = "DripZ";
  const [visible, setVisible] = useState(0);
  useEffect(() => {
    if (visible < text.length) {
      const timeout = setTimeout(() => setVisible(visible + 1), 350);
      return () => clearTimeout(timeout);
    }
  }, [visible, text.length]);
  return (
    <div className="flex flex-col items-center justify-end h-[300px] min-w-[60px]">
      {text.split('').map((char, i) => (
        <span
          key={i}
          className="text-[2.8rem] font-black text-amber-500 font-poppins block mb-[0.2em]"
          style={{
            opacity: i < visible ? 1 : 0,
            transform: i < visible ? 'translateY(0)' : 'translateY(40px)',
            transition: 'all 0.35s cubic-bezier(.68,-0.55,.27,1.55)',
          }}
        >
          {char}
        </span>
      ))}
    </div>
  );
};

const FashionLanding = () => {
    const spotlightRef = useRef(null);
    const inputRef = useRef(null);
  const [toastMsg, setToastMsg] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const navigate = useNavigate();

    // 3D tilt effect
    useEffect(() => {
        const tiltEls = document.querySelectorAll('.tilt3d');
        tiltEls.forEach(el => {
            el.addEventListener('mousemove', (e) => {
                const r = el.getBoundingClientRect();
                const x = (e.clientX - r.left) / r.width;
                const y = (e.clientY - r.top) / r.height;
                const rx = clamp((0.5 - y) * (6 * 2), -6, 6);
                const ry = clamp((x - 0.5) * (6 * 2), -6, 6);
                el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) scale(1.02)`;
            });
            el.addEventListener('mouseleave', () => {
                el.style.transform = 'rotateX(0) rotateY(0) scale(1)';
            });
        });
        return () => {
            tiltEls.forEach(el => {
                el.onmousemove = null;
                el.onmouseleave = null;
            });
        };
    }, []);

    // Spotlight follows cursor
    useEffect(() => {
        const moveSpotlight = (e) => {
            const x = (e.clientX / window.innerWidth) * 100;
            const y = (e.clientY / window.innerHeight) * 100;
            if (spotlightRef.current) {
                spotlightRef.current.style.background = `radial-gradient(420px 420px at ${x}% ${y}%, rgba(233,150,58,.10), transparent 60%)`;
            }
        };
        document.addEventListener('pointermove', moveSpotlight);
        return () => document.removeEventListener('pointermove', moveSpotlight);
    }, []);

    // Chips to search input
    const handleChipClick = (suggest) => {
        setSearchValue(suggest);
        inputRef.current.focus();
    };

    // Search handler
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchValue.trim();
    if (!q) {
      gentleShake(inputRef.current);
      return;
    }
    setToastMsg(`Searching: "${q}"`);
    setSearchValue("");
    
    // Get user ID from URL params or localStorage
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const userId = user.id;
    
    if (!userId) {
      navigate('/signin'); // Redirect to sign in if no user ID
      return;
    }
    
    // Store the query in sessionStorage for use in results page
    sessionStorage.setItem('lastQuery', q);
    
    // Navigate to results page with user ID
    navigate(`/dripz/${userId}/result?query=${encodeURIComponent(q)}`);
  };

    // Also render result on clicking the search button
    const handleSearchButtonClick = (e) => {
        e.preventDefault();
        handleSearchSubmit(e);
    };

    // Gentle shake
    const gentleShake = (el) => {
        el.style.transition = 'transform .08s';
        let i = 0;
        const id = setInterval(() => {
            el.style.transform = `translateX(${(i % 2 ? -6 : 6)}px)`;
            if (i++ > 6) {
                clearInterval(id);
                el.style.transform = 'translateX(0)';
            }
        }, 60);
    };

    // Minimal toast
    useEffect(() => {
        if (!toastMsg) return;
      // Add left vertical DRIPZ column
      const dripZColumn = (
        <div style={{display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'flex-end',minWidth:'80px',paddingLeft:'18px',paddingRight:'8px'}}>
          <AnimatedDripZ />
        </div>
      );
        const t = document.createElement('div');
        t.className = 'toast';
        t.textContent = toastMsg;
        Object.assign(t.style, {
            position: 'fixed', bottom: '24px', left: '50%', transform: 'translateX(-50%)',
            background: 'rgba(0,0,0,.8)', color: '#fff', padding: '10px 14px',
            borderRadius: '12px', fontSize: '14px', zIndex: 9999, opacity: 0,
            transition: 'opacity .2s, transform .2s'
        });
        document.body.appendChild(t);
        requestAnimationFrame(() => { t.style.opacity = 1; t.style.transform = 'translateX(-50%) translateY(-6px)'; });
        setTimeout(() => { t.style.opacity = 0; t.style.transform = 'translateX(-50%) translateY(0)'; }, 1700);
        setTimeout(() => t.remove(), 2000);
        return () => setToastMsg("");
    }, [toastMsg]);

  // ...existing code...

  return (
    <div>
      {/* Inline CSS for demo purposes */}
            <style>{`
:root{
  --bg: #0b0b0e;
  --panel: rgba(255,255,255,.06);
  --glass: rgba(255,255,255,.08);
  --stroke: rgba(255,255,255,.14);
  --text: #f6f6f7;
  --muted: #b9bac4;
  --gold: #e9963a;
  --rose: #ff3e9e;
  --accent: #98b6ff;
  --shadow: 0 18px 50px rgba(0,0,0,.45);
  --radius: 20px;
  --radius-lg: 28px;
  --gap: clamp(16px, 2vw, 28px);
}
body, .fashion-root {
  margin:0; background:var(--bg); color:var(--text);
  font-family: "Poppins", system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
}
.fashion-root {
  min-height:100vh;
  width: 100vw;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #000, #232323 60%, #e9963a 100%);
}
.spotlight{
  position:fixed; inset:0; pointer-events:none; z-index:0;
  background: radial-gradient(400px 400px at 50% 50%, rgba(233,150,58,.10), transparent 60%);
  transition: background-position .08s linear;
}
.layout{
  display:flex;
  flex-direction:column;
  min-height:90vh;
  width:100vw;
  max-width: 1200px;
  margin: auto;
  overflow:hidden;
  background: var(--panel);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow);
  position: relative;
  z-index: 1;
}
.main{
  position:relative; display:flex; flex-direction:column;
  padding: clamp(18px, 2.2vw, 28px);
  width: 100%;
}
.hero{
  display:grid;
  grid-template-columns: 1.1fr 1.2fr;
  align-items: center;
  gap: var(--gap);
  margin-top: clamp(10px, 3vh, 40px);
}
.hero-copy{ max-width: 720px; }
.title{
  font-size: clamp(38px, 7vw, 86px);
  font-weight: 900; line-height: .98; letter-spacing: .5px;
  text-transform: uppercase;
  background: linear-gradient(120deg, #fff, #dcdce3 25%, var(--gold) 55%, #fff 75%);
  -webkit-background-clip: text; background-clip:text; color: transparent;
  text-shadow: 0 8px 28px rgba(0,0,0,.55);
}
.title span{
  background: linear-gradient(135deg, var(--gold), var(--rose));
  -webkit-background-clip: text; color: transparent;
}
.subtitle{
  margin-top: 10px; color: var(--muted);
  font-size: clamp(14px, 1.4vw, 18px);
  letter-spacing: .6px;
}
.search{
  margin-top: 22px;
  display:flex; align-items:center; gap:10px;
  background: var(--glass);
  border:1px solid var(--stroke);
  border-radius: 999px; padding: 12px 14px;
  max-width: 560px;
  box-shadow: var(--shadow);
  transition: box-shadow .25s ease;
}
.search:focus-within{ box-shadow: 0 24px 60px rgba(233,150,58,.18) }
.search input{
  flex:1; border:0; outline:0; background:transparent; color:#fff; font-size:16px;
}
.search-btn{
  width:46px;height:46px;border-radius:50%; border:0; cursor:pointer;
  background: radial-gradient(120% 120% at 30% 20%, #fff, var(--gold) 60%, #e9963a 100%);
  color:#111; font-weight:700; transition: transform .15s ease;
}
.search-btn:hover{ transform: translateY(-1px) scale(1.03) }
.chips{ margin-top: 12px; display:flex; flex-wrap:wrap; gap:10px; }
.chip{
  padding:8px 12px; border-radius:999px; border:1px solid var(--stroke);
  background: rgba(255,255,255,.04); color:#e7e7ea; cursor:pointer;
  transition:.2s ease;
}
.chip:hover{ background: rgba(255,255,255,.09) }
.hero-visual{
  display:grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  align-self: stretch;
}
.card{
  display:flex; flex-direction:column; overflow:hidden;
  border-radius: var(--radius-lg);
  background: linear-gradient(180deg, rgba(255,255,255,.08), rgba(255,255,255,.03));
  border:1px solid var(--stroke);
  transform-style: preserve-3d;
  box-shadow: var(--shadow);
  animation: cardIn .6s ease both;
}
.card.delay-1{ animation-delay:.08s }
.card.delay-2{ animation-delay:.16s }
@keyframes cardIn{
  from{ opacity:0; transform: translateY(14px) scale(.98) }
  to{ opacity:1; transform: translateY(0) scale(1) }
}
.img{ aspect-ratio: 4/5; background-size: cover; background-position: center; }
.ph1{ 
  background-image: linear-gradient(180deg, rgba(0,0,0,0), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=400&fit=crop&crop=center');
  background-size: cover;
  background-position: center;
}
.ph2{ 
  background-image: linear-gradient(180deg, rgba(0,0,0,0), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop&crop=center');
  background-size: cover;
  background-position: center;
}
.ph3{ 
  background-image: linear-gradient(180deg, rgba(0,0,0,0), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop&crop=center');
  background-size: cover;
  background-position: center;
}
.meta{ padding: 12px 14px 14px; }
.meta h3{ margin:0 0 4px; font-size: 16px; }
.meta p{ margin:0; color: var(--muted); font-size: 13px; }
.features{
  margin-top: clamp(24px, 5vh, 50px);
  display:grid; grid-template-columns: repeat(3, 1fr);
  gap: var(--gap);
}
.feature{
  padding: 18px;
  border-radius: var(--radius);
  background: linear-gradient(180deg, rgba(255,255,255,.06), rgba(255,255,255,.02));
  border:1px solid var(--stroke);
  box-shadow: var(--shadow);
}
.feature h4{ margin:0 0 6px; font-size: 18px; }
.feature p{ margin:0; color:var(--muted); font-size: 14px; }
.tilt3d{ transition: transform .18s ease; transform-style: preserve-3d; }
.tilt3d:hover{ transform: translateZ(6px) }
@media (max-width: 980px){
  .layout{ max-width: 98vw; }
  .hero{ grid-template-columns: 1fr; }
  .hero-visual{ grid-template-columns: repeat(3, minmax(0,1fr)); }
}
@media (max-width: 680px){
  .layout{ padding: 0; }
  .hero-visual{ grid-template-columns: 1fr 1fr; }
  .features{ grid-template-columns: 1fr; }
}
@media (prefers-reduced-motion: reduce){
  .tilt3d, .card { transition: none; }
}
.toast {
  position: fixed;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0,0,0,.8);
  color: #fff;
  padding: 10px 14px;
  border-radius: 12px;
  font-size: 14px;
  z-index: 9999;
  opacity: 0;
  transition: opacity .2s, transform .2s;
}
            `}</style>
      <div className="fashion-root">
        <div className="spotlight" ref={spotlightRef} aria-hidden="true"></div>
        <div className="layout">
          <main className="main">
            {/* Hero */}
            <section className="hero">
              <div className="hero-copy">
                <h1 className="title tilt3d">
                  Be Your Own <span>Style</span>
                </h1>
                <p className="subtitle">
                  Curated pieces. Timeless silhouettes. Everyday luxury.
                </p>
                <form className="search" autoComplete="off" onSubmit={handleSearchSubmit}>
                  <input
                    ref={inputRef}
                    type="text"
                    placeholder="Search fashion trends…"
                    value={searchValue}
                    onChange={e => setSearchValue(e.target.value)}
                  />
                  <button
                    className="search-btn"
                    type="submit"
                    aria-label="Search"
                    onClick={handleSearchButtonClick}
                  >→</button>
                </form>
                <div className="chips">
                  <button className="chip" type="button" onClick={() => handleChipClick("Monochrome streetwear")}>Monochrome</button>
                  <button className="chip" type="button" onClick={() => handleChipClick("Minimal gold accessories")}>Gold Accents</button>
                  <button className="chip" type="button" onClick={() => handleChipClick("Runway-inspired blazers")}>Runway Blazers</button>
                </div>
              </div>
              <div className="hero-visual">
                <div className="card tilt3d">
                  <div className="img ph1"></div>
                  <div className="meta">
                    <h3>Trendy Shirts</h3>
                    <p>Premium casual & formal shirts for modern style</p>
                  </div>
                </div>
                <div className="card tilt3d delay-1">
                  <div className="img ph2"></div>
                  <div className="meta">
                    <h3>Designer Jeans</h3>
                    <p>Classic denim collection with perfect fit</p>
                  </div>
                </div>
                <div className="card tilt3d delay-2">
                  <div className="img ph3"></div>
                  <div className="meta">
                    <h3>Premium Footwear</h3>
                    <p>Stylish sneakers & shoes for every occasion</p>
                  </div>
                </div>
              </div>
            </section>
            {/* Feature Row */}
            <section className="features">
              <article className="feature tilt3d" style={{cursor:'pointer'}} onClick={()=>window.location.href='/history'}>
                <h4 style={{color:'#e9963a',textDecoration:'underline'}}>History</h4>
                <p>See your previous searches and fashion history.</p>
              </article>
              <article className="feature tilt3d" style={{cursor:'pointer'}} onClick={()=>window.location.href='/personalize-style'}>
                <h4 style={{color:'#98b6ff',textDecoration:'underline'}}>Personalize Your Style</h4>
                <p>Get recommendations tailored to you.</p>
              </article>
              <article className="feature tilt3d">
                <h4>Trending</h4>
                <p>See what's trending now.</p>
              </article>
            </section>
          </main>
        </div>
      </div>
        </div>
    );
};

export default FashionLanding;