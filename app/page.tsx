import Link from "next/link";

const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

const woods = [
  { name: "Premium Firewood", use: "Fireplaces & home heating", note: "Dry, seasoned and ready to burn", tone: "gold", image: "/products/premium-firewood.png", alt: "A large stack of dry seasoned split firewood" },
  { name: "Braaiwood", use: "Braais, potjies & entertaining", note: "Reliable heat with real local character", tone: "ember", image: "/products/braaiwood.png", alt: "Dry braaiwood beside a glowing brick braai" },
  { name: "Wood Bundles", use: "Quick top-ups & smaller fires", note: "Easy to collect and easy to store", tone: "pine", image: "/products/wood-bundle.png", alt: "A compact hand-tied bundle of dry firewood" },
];

function Brand({ compact = false }: { compact?: boolean }) {
  return <span className={compact ? "logo-lockup compact" : "logo-lockup"}><img src={asset("/houtekop-logo.jpg")} alt="Houtekop Firewood" /><span>HOUTEKOP<small>FIREWOOD</small></span></span>;
}

export default function Home() {
  return (
    <main>
      <header className="nav-shell">
        <nav className="nav" aria-label="Main navigation">
          <Link className="brand" href="/"><Brand /></Link>
          <div className="nav-links">
            <a href="#wood">Our wood</a><a href="#story">Our story</a><a href="#delivery">Delivery</a>
          </div>
          <Link className="button button-small" href="/order">Order wood <span>→</span></Link>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-grain" />
        <div className="hero-inner">
          <p className="eyebrow"><span /> Tokai, Cape Town · Est. 2013</p>
          <h1>Good fires start<br />with <em>good wood.</em></h1>
          <p className="hero-copy">Premium dry, seasoned firewood and braaiwood—selected for a clean, lasting burn and delivered with old-school service.</p>
          <div className="hero-actions">
            <Link className="button" href="/order">Place an order <span>→</span></Link>
            <a className="text-link" href="tel:+27713540917">Call us · 071 354 0917</a>
          </div>
          <div className="trust-row">
            <span><b>01</b> Dry & seasoned</span><span><b>02</b> Delivery available</span><span><b>03</b> Stacking available</span>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="sun" /><div className="mountain mountain-back" /><div className="mountain mountain-front" />
          <div className="log log-1" /><div className="log log-2" /><div className="log log-3" /><div className="log log-4" />
          <div className="hero-photo hero-photo-main"><img src={asset("/facebook/houtekop-yard.jpg")} alt="" /></div>
          <div className="hero-photo hero-photo-small"><img src={asset("/facebook/houtekop-stock.jpg")} alt="" /></div>
          <span className="stamp">PROUDLY<br />SOUTH AFRICAN</span>
        </div>
      </section>

      <section className="ticker" aria-label="Houtekop highlights"><span>DRY SEASONED WOOD</span><i>✦</i><span>COLLECT IN TOKAI</span><i>✦</i><span>DELIVERY & STACKING</span><i>✦</i><span>BRAAI READY</span></section>

      <section className="facebook-gallery" aria-labelledby="fire-knowhow">
        <div className="gallery-heading"><p className="eyebrow dark"><span /> From Houtekop</p><h2 id="fire-knowhow">Know your <em>firewood.</em></h2><p>Real advice, real stock and the same quality you’ll find at our Tokai yard.</p></div>
        <div className="gallery-grid">
          <figure className="gallery-feature"><img src={asset("/facebook/houtekop-yard.jpg")} alt="Houtekop stocked-up firewood announcement" /><figcaption><span>Always prepared</span><b>Stocked up and ready for your next fire.</b></figcaption></figure>
          <figure><img src={asset("/facebook/houtekop-stock.jpg")} alt="Houtekop Rooikrans firewood guide" /><figcaption><span>Wood guide</span><b>Rooikrans: long burn, high heat.</b></figcaption></figure>
          <figure><img src={asset("/facebook/houtekop-wood.jpg")} alt="Houtekop seasoned firewood guide" /><figcaption><span>Burn better</span><b>Why seasoned wood makes the difference.</b></figcaption></figure>
        </div>
        <a className="gallery-link" href="https://www.facebook.com/HouteKopFirewood/" target="_blank" rel="noreferrer">Follow Houtekop on Facebook <span>↗</span></a>
      </section>

      <section className="section products" id="wood">
        <div className="section-heading"><div><p className="eyebrow dark"><span /> What we stock</p><h2>Wood for every<br /><em>kind of fire.</em></h2></div><p>Whether it’s a winter fireplace, a Saturday braai or a slow Sunday potjie, we’ll help you choose the right wood for the moment.</p></div>
        <div className="product-grid">
          {woods.map((wood, i) => <article className={`product-card ${wood.tone}`} key={wood.name}><div className="wood-visual"><img src={asset(wood.image)} alt={wood.alt} /><span className="wood-shade" /><b>0{i + 1}</b></div><div className="card-copy"><p>{wood.use}</p><h3>{wood.name}</h3><span>{wood.note}</span><Link href="/order">Add to order →</Link></div></article>)}
        </div>
        <p className="price-note">Stock, wood types and pricing can change seasonally. Send an order request and we’ll confirm availability and the final price.</p>
      </section>

      <section className="story" id="story">
        <div className="story-visual"><div className="big-ring"><img src={asset("/houtekop-logo.jpg")} alt="Houtekop Firewood logo" /></div><span>QUALITY WOOD.<br /><b>QUALITY SERVICE.</b></span></div>
        <div className="story-copy"><p className="eyebrow light"><span /> The Houtekop way</p><h2>Built on quality.<br />Remembered for <em>service.</em></h2><p>Houtekop started with one clear goal: to supply the Western Cape with the best quality dry, seasoned firewood and braaiwood. Since 2013, we’ve grown into a trusted local name—one load, one fire and one happy customer at a time.</p><blockquote>“We don’t just sell firewood. We make sure you’re ready for the fire.”<cite>— The Houtekop team</cite></blockquote></div>
      </section>

      <section className="section delivery" id="delivery">
        <div className="delivery-copy"><p className="eyebrow dark"><span /> How it works</p><h2>From our yard<br />to <em>your fireplace.</em></h2><div className="steps"><div><b>1</b><span><strong>Choose your wood</strong>Tell us what you need and how much.</span></div><div><b>2</b><span><strong>We confirm</strong>We’ll confirm stock, total price and timing.</span></div><div><b>3</b><span><strong>Collect or get delivery</strong>Collect in Tokai, or ask about delivery and stacking.</span></div></div><Link className="button dark-button" href="/order">Start your order <span>→</span></Link></div>
        <aside className="visit-card"><p>VISIT THE YARD</p><h3>260 Main Road<br />Tokai / Kirstenhof</h3><a href="https://www.google.com/maps/search/?api=1&query=Houtekop+Firewood+Sales+260+Main+Road+Tokai" target="_blank" rel="noreferrer">Get directions ↗</a><hr /><p>CALL OR WHATSAPP</p><a className="phone" href="https://wa.me/27713540917" target="_blank" rel="noreferrer">071 354 0917</a><small>Delivery coverage and fees are confirmed per order.</small></aside>
      </section>

      <section className="final-cta"><Brand compact /><p>Ready when you are.</p><h2>Let’s get your fire sorted.</h2><Link className="button cream" href="/order">Order your wood <span>→</span></Link></section>
      <footer><Link className="brand footer-brand" href="/"><Brand /></Link><p>Premium dry seasoned firewood & braaiwood.<br />Proudly serving Cape Town since 2013.</p><div><a href="https://www.instagram.com/houtekop/" target="_blank" rel="noreferrer">Instagram</a><a href="https://www.facebook.com/HouteKopFirewood/" target="_blank" rel="noreferrer">Facebook</a><a href="https://wa.me/27713540917" target="_blank" rel="noreferrer">WhatsApp</a></div></footer>
    </main>
  );
}
