import React from 'react';
import { PRODUCTS, CATEGORIES, SORTS } from './data.jsx';
import { useTweaks, TweaksPanel, TweakSection, TweakSlider } from './tweaks-panel.jsx';

const { useState, useEffect, useRef, useMemo } = React;

// ---- Icons ----
const Icon = ({ name, size = 18 }) => {
  const stroke = 'currentColor';
  const sw = 1.5;
  const map = {
    search: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>,
    heart: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={sw}><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/></svg>,
    heartFill: <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/></svg>,
    cart: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"><path d="M3 4h2l2 12h12l2-8H6"/><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/></svg>,
    user: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>,
    close: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>,
    plus: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round"><path d="M12 5v14M5 12h14"/></svg>,
    minus: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round"><path d="M5 12h14"/></svg>,
    arrow: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  };
  return map[name] || null;
};

// ---- Hero ----
function Hero({ onShop }) {
  return (
    <section className="hero" data-screen-label="Hero">
      <span className="petal" style={{ width: 220, height: 220, top: -60, right: -40, transform: 'rotate(35deg)' }}/>
      <span className="petal" style={{ width: 120, height: 120, bottom: 40, left: '38%', opacity: 0.35, transform: 'rotate(-20deg)' }}/>
      <div className="hero-inner">
        <div>
          <div className="hero-eyebrow">Hanama · Seasonal Florist</div>
          <h1>Bloom <span className="accent">slowly,</span><br/>live <span className="accent">softly.</span></h1>
          <p className="hero-zh">把每一個尋常的日子,過成一束花。</p>
          <p className="hero-lede">花間是一間以季節為主題的線上花店,我們從產地直送荷蘭、厄瓜多與當季在地花材,當天整理、隔日送達。</p>
          <div className="hero-cta-row">
            <button className="btn-primary" onClick={onShop}>瀏覽當季花卉 <Icon name="arrow" size={14}/></button>
            <button className="btn-ghost">關於花間</button>
          </div>
          <div className="hero-meta">
            <div className="hero-meta-item"><span className="num">12</span><span className="label">SEASONAL VARIETIES</span></div>
            <div className="hero-meta-item"><span className="num">04</span><span className="label">CITIES NEXT-DAY</span></div>
            <div className="hero-meta-item"><span className="num">98%</span><span className="label">REPEAT CUSTOMERS</span></div>
          </div>
        </div>
        <div className="hero-art">
          <img src="https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=1100&q=85" alt=""/>
          <div className="hero-card">
            <div>
              <div className="num">No.04</div>
            </div>
            <div>
              <div className="label">THIS WEEK</div>
              <div className="title">百合 · Lily of the Valley</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---- Filter bar ----
function FilterBar({ category, setCategory, sort, setSort, count }) {
  return (
    <div className="filter-bar">
      <div className="chips">
        {CATEGORIES.map(c => (
          <button key={c}
            className={`chip ${category === c ? 'active' : ''}`}
            onClick={() => setCategory(c)}>{c}</button>
        ))}
      </div>
      <div className="filter-controls">
        <span className="count-text">共 {count} 件商品</span>
        <select className="sort-select" value={sort} onChange={e => setSort(e.target.value)}>
          {SORTS.map(s => <option key={s}>{s}</option>)}
        </select>
      </div>
    </div>
  );
}

// ---- Card ----
function Card({ p, onAdd, onOpen, liked, onLike }) {
  const imgRef = useRef(null);

  const handleAdd = (e) => {
    e.stopPropagation();
    const rect = imgRef.current?.getBoundingClientRect();
    onAdd(p, rect);
  };

  return (
    <div className="card" onClick={() => onOpen(p)}>
      <div className="card-media" ref={imgRef}>
        {p.tag && <span className="card-tag">{p.tag}</span>}
        <button className={`card-quick ${liked ? 'liked' : ''}`}
          onClick={(e) => { e.stopPropagation(); onLike(p.id); }}
          aria-label="收藏">
          <Icon name={liked ? 'heartFill' : 'heart'} size={15}/>
        </button>
        <div className="card-face card-face-front">
          <img src={p.img} alt={p.name} loading="lazy"/>
        </div>
        <div className="card-face card-face-back">
          <div>
            <div className="card-back-en">{p.en}</div>
            <div className="card-back-name">{p.name}</div>
            <div className="card-back-note">{p.note}</div>
          </div>
          <div className="card-back-add">
            <span className="card-back-price">NT${p.price.toLocaleString()}</span>
            <button className="add-btn" onClick={handleAdd}>
              <Icon name="plus" size={12}/> 加入
            </button>
          </div>
        </div>
      </div>
      <div className="card-info">
        <div>
          <div className="card-name">{p.name}</div>
          <div className="card-en">{p.en}</div>
        </div>
        <div className="card-price">NT${p.price.toLocaleString()}</div>
      </div>
    </div>
  );
}

// ---- Detail modal ----
function Detail({ product, onClose, onAdd }) {
  const [qty, setQty] = useState(1);
  useEffect(() => { setQty(1); }, [product]);
  if (!product) return null;
  return (
    <div className={`detail-overlay ${product ? 'open' : ''}`} onClick={onClose}>
      <div className="detail" onClick={e => e.stopPropagation()}>
        <button className="detail-close" onClick={onClose}><Icon name="close" size={16}/></button>
        <div className="detail-img"><img src={product.img} alt={product.name}/></div>
        <div className="detail-body">
          <div className="detail-eyebrow">{product.category} · {product.tag || 'Hanama Pick'}</div>
          <div className="detail-en">{product.en}</div>
          <h2 className="detail-name">{product.name}</h2>
          <div className="detail-price">NT$ {product.price.toLocaleString()}</div>
          <p className="detail-note">{product.note}</p>
          <div className="detail-spec">
            <div className="detail-spec-row"><span className="k">產地</span><span className="v">荷蘭 / 厄瓜多 / 台灣在地</span></div>
            <div className="detail-spec-row"><span className="k">尺寸</span><span className="v">高約 35cm,寬約 30cm</span></div>
            <div className="detail-spec-row"><span className="k">配送</span><span className="v">隔日宅配,僅週二至週六</span></div>
            <div className="detail-spec-row"><span className="k">庫存</span><span className="v">{product.stock} 束</span></div>
          </div>
          <div className="detail-actions">
            <div className="detail-qty">
              <button onClick={() => setQty(Math.max(1, qty - 1))}><Icon name="minus" size={14}/></button>
              <span>{qty}</span>
              <button onClick={() => setQty(qty + 1)}><Icon name="plus" size={14}/></button>
            </div>
            <button className="detail-add" onClick={() => { onAdd(product, null, qty); onClose(); }}>
              加入購物車 · NT$ {(product.price * qty).toLocaleString()}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---- Cart drawer ----
function Cart({ open, items, onClose, onQty, onRemove }) {
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const ship = subtotal === 0 ? 0 : (subtotal >= 1500 ? 0 : 120);
  const total = subtotal + ship;

  return (
    <React.Fragment>
      <div className={`drawer-overlay ${open ? 'open' : ''}`} onClick={onClose}/>
      <aside className={`drawer ${open ? 'open' : ''}`} aria-label="購物車">
        <div className="drawer-head">
          <div>
            <h3>Your Bouquet</h3>
            <div className="count">購物車 · {items.length} 項商品</div>
          </div>
          <button className="drawer-close" onClick={onClose}><Icon name="close" size={16}/></button>
        </div>
        <div className="drawer-body">
          {items.length === 0 ? (
            <div className="drawer-empty">
              <div className="glyph">empty.</div>
              <div>還沒有挑選任何花卉</div>
              <div style={{ fontSize: 12, marginTop: 8 }}>慢慢逛,找到喜歡的再加入</div>
            </div>
          ) : items.map(i => (
            <div className="cart-item" key={i.id}>
              <img src={i.img} alt=""/>
              <div>
                <div className="cart-item-name">{i.name}</div>
                <div className="cart-item-en">{i.en}</div>
                <div className="qty">
                  <button onClick={() => onQty(i.id, i.qty - 1)}><Icon name="minus" size={12}/></button>
                  <span>{i.qty}</span>
                  <button onClick={() => onQty(i.id, i.qty + 1)}><Icon name="plus" size={12}/></button>
                </div>
              </div>
              <div className="cart-item-right">
                <div className="cart-item-price">NT${(i.price * i.qty).toLocaleString()}</div>
                <button className="remove-btn" onClick={() => onRemove(i.id)}>移除</button>
              </div>
            </div>
          ))}
        </div>
        {items.length > 0 && (
          <div className="drawer-foot">
            <div className="totals">
              <div className="totals-row"><span>商品小計</span><span>NT${subtotal.toLocaleString()}</span></div>
              <div className="totals-row"><span>運費 {subtotal >= 1500 && '(滿 NT$1,500 免運)'}</span><span>{ship === 0 ? '免費' : `NT$${ship}`}</span></div>
              <div className="totals-row grand"><span>應付總額</span><span className="v">NT${total.toLocaleString()}</span></div>
            </div>
            <button className="checkout-btn">前往結帳 →</button>
          </div>
        )}
      </aside>
    </React.Fragment>
  );
}

// ---- Editorial banner ----
function Banner() {
  return (
    <section className="banner" data-screen-label="Story">
      <div className="banner-inner">
        <div className="banner-art">
          <img src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=1100&q=85" alt=""/>
        </div>
        <div>
          <h2>From the field, <span className="accent">to your table.</span></h2>
          <div className="banner-zh">慢慢開,慢慢來</div>
          <p className="banner-text">每週二、四,我們親自前往內湖花市與小農合作社挑選當季花材;當日修整、保水、靜置一晚再出貨,讓花朵以最好的狀態抵達你身邊。</p>
          <button className="btn-ghost">了解我們的花材來源</button>
        </div>
      </div>
    </section>
  );
}

// ---- Footer ----
function Foot() {
  return (
    <footer className="foot">
      <div className="foot-inner">
        <div>
          <div className="foot-brand">Hanama 花間</div>
          <p className="foot-blurb">以季節為靈感的線上花藝品牌。Hanama 在日語中意指「花的時節」,我們相信每朵花都有它最美的相遇時間。</p>
          <button className="btn-ghost" style={{ borderColor: 'oklch(0.45 0.012 var(--hue))', color: 'oklch(0.85 0.012 var(--hue))' }}>訂閱花間信箱</button>
        </div>
        <div className="foot-col">
          <h4>SHOP</h4>
          <a href="#">花束</a><a href="#">盆栽</a><a href="#">禮盒</a><a href="#">乾燥花</a><a href="#">永生花</a>
        </div>
        <div className="foot-col">
          <h4>SERVICE</h4>
          <a href="#">配送說明</a><a href="#">退換貨政策</a><a href="#">企業合作</a><a href="#">花藝教學</a>
        </div>
        <div className="foot-col">
          <h4>CONTACT</h4>
          <a href="#">hello@hanama.tw</a><a href="#">+886 2 2345 6789</a><a href="#">台北市大安區仁愛路</a><a href="#">Mon-Sat 11:00-19:00</a>
        </div>
      </div>
      <div className="foot-bottom">
        <span>© 2026 Hanama Studio. All bouquets handmade with care.</span>
        <span>Made with petals in Taipei</span>
      </div>
    </footer>
  );
}

// ---- App ----
function App() {
  const [tweaks, setTweak] = useTweaks(/*EDITMODE-BEGIN*/{ "hue": 12 }/*EDITMODE-END*/);

  useEffect(() => {
    document.documentElement.style.setProperty('--hue', tweaks.hue);
  }, [tweaks.hue]);

  const [category, setCategory] = useState('全部');
  const [sort, setSort] = useState('推薦');
  const [cart, setCart] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [detail, setDetail] = useState(null);
  const [liked, setLiked] = useState(new Set());
  const [pulse, setPulse] = useState(false);
  const [flying, setFlying] = useState(null);
  const cartIconRef = useRef(null);

  const filtered = useMemo(() => {
    let list = category === '全部' ? PRODUCTS : PRODUCTS.filter(p => p.category === category);
    if (sort === '價格 低 → 高') list = [...list].sort((a, b) => a.price - b.price);
    else if (sort === '價格 高 → 低') list = [...list].sort((a, b) => b.price - a.price);
    else if (sort === '新品優先') list = [...list].sort((a, b) => (b.tag === '新品') - (a.tag === '新品'));
    return list;
  }, [category, sort]);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const handleAdd = (p, srcRect, qty = 1) => {
    // flying petal animation
    if (srcRect && cartIconRef.current) {
      const dest = cartIconRef.current.getBoundingClientRect();
      setFlying({
        img: p.img,
        from: { x: srcRect.left + srcRect.width / 2 - 30, y: srcRect.top + srcRect.height / 2 - 30 },
        to: { x: dest.left + dest.width / 2 - 30, y: dest.top + dest.height / 2 - 30 },
      });
      setTimeout(() => setFlying(null), 900);
    }

    setCart(curr => {
      const exist = curr.find(i => i.id === p.id);
      if (exist) return curr.map(i => i.id === p.id ? { ...i, qty: i.qty + qty } : i);
      return [...curr, { ...p, qty }];
    });
    setPulse(true);
    setTimeout(() => setPulse(false), 600);
  };

  const handleQty = (id, q) => {
    if (q <= 0) setCart(c => c.filter(i => i.id !== id));
    else setCart(c => c.map(i => i.id === id ? { ...i, qty: q } : i));
  };

  const handleRemove = (id) => setCart(c => c.filter(i => i.id !== id));

  const toggleLike = (id) => {
    setLiked(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const scrollToList = () => {
    document.getElementById('list')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <React.Fragment>
      {/* Nav */}
      <nav className="nav">
        <div className="nav-inner">
          <div className="brand">
            <span className="brand-mark">Hanama</span>
            <span className="brand-sub">花間</span>
          </div>
          <div className="nav-links">
            <a className="nav-link active" href="#">首頁</a>
            <a className="nav-link" href="#list" onClick={(e) => { e.preventDefault(); scrollToList(); }}>商品列表</a>
            <a className="nav-link" href="#">花藝日誌</a>
            <a className="nav-link" href="#">關於花間</a>
          </div>
          <div className="nav-actions">
            <button className="icon-btn" aria-label="搜尋"><Icon name="search"/></button>
            <button className="icon-btn" aria-label="收藏"><Icon name="heart"/></button>
            <button className="icon-btn" ref={cartIconRef} aria-label="購物車" onClick={() => setDrawerOpen(true)}>
              <Icon name="cart"/>
              {cartCount > 0 && <span className={`cart-badge ${pulse ? 'pulse' : ''}`}>{cartCount}</span>}
            </button>
            <button className="btn-primary" style={{ marginLeft: 6 }}>登入</button>
          </div>
        </div>
      </nav>

      <Hero onShop={scrollToList}/>

      <section className="section" id="list" data-screen-label="Product List">
        <div className="section-head">
          <div>
            <h2>當季 <span className="accent">精選</span></h2>
            <div className="zh">本季最受歡迎的花卉精選</div>
          </div>
          <span style={{ fontSize: 12, color: 'var(--ink-mute)', letterSpacing: '0.2em' }}>SPRING 2026 · COLLECTION</span>
        </div>
        <FilterBar category={category} setCategory={setCategory} sort={sort} setSort={setSort} count={filtered.length}/>
        <div className="grid">
          {filtered.map(p => (
            <Card key={p.id} p={p} onAdd={handleAdd} onOpen={setDetail}
              liked={liked.has(p.id)} onLike={toggleLike}/>
          ))}
        </div>
      </section>

      <Banner/>

      <Foot/>

      <Detail product={detail} onClose={() => setDetail(null)} onAdd={handleAdd}/>

      <Cart open={drawerOpen} items={cart} onClose={() => setDrawerOpen(false)}
        onQty={handleQty} onRemove={handleRemove}/>

      {flying && <FlyingPetal data={flying}/>}

      <TweaksPanel title="Tweaks · 花間">
        <TweakSection title="主色 Hue">
          <TweakSlider label="色相" value={tweaks.hue} min={-30} max={360} step={1}
            onChange={(v) => setTweak('hue', v)}/>
          <div style={{ display: 'flex', gap: 6, marginTop: 10, flexWrap: 'wrap' }}>
            {[
              { name: '玫瑰粉', v: 12 },
              { name: '茶玫瑰', v: 30 },
              { name: '杏色', v: 60 },
              { name: '青苔綠', v: 140 },
              { name: '霧霾藍', v: 240 },
              { name: '薰衣草', v: 290 },
            ].map(s => (
              <button key={s.name}
                onClick={() => setTweak('hue', s.v)}
                style={{
                  padding: '6px 10px',
                  borderRadius: 999,
                  fontSize: 11,
                  background: `oklch(0.92 0.04 ${s.v})`,
                  color: `oklch(0.35 0.05 ${s.v})`,
                  border: '1px solid ' + `oklch(0.85 0.04 ${s.v})`,
                  cursor: 'pointer',
                }}>
                {s.name}
              </button>
            ))}
          </div>
        </TweakSection>
      </TweaksPanel>
    </React.Fragment>
  );
}

function FlyingPetal({ data }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    el.animate([
      { transform: `translate(${data.from.x}px, ${data.from.y}px) scale(1)`, opacity: 1 },
      { transform: `translate(${(data.from.x + data.to.x) / 2}px, ${data.from.y - 120}px) scale(0.8)`, opacity: 1, offset: 0.5 },
      { transform: `translate(${data.to.x}px, ${data.to.y}px) scale(0.2)`, opacity: 0 },
    ], { duration: 850, easing: 'cubic-bezier(0.45, 0, 0.55, 1)', fill: 'forwards' });
  }, [data]);
  return <div ref={ref} className="flying-petal" style={{ backgroundImage: `url(${data.img})` }}/>;
}

export default App;