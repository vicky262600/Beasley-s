import Link from 'next/link'

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero__bg" />
      <div className="hero__strip">
        <div className="hero__strip-img" style={{ backgroundImage: "url('/HotChickenWings.jpg')" }} />
        <div className="hero__strip-img" style={{ backgroundImage: "url('/bar.jpeg')" }} />
        <div className="hero__strip-img" style={{ backgroundImage: "url('/Pestopasta.jpg')" }} />
      </div>
      <div className="hero__content">
        <span className="hero__eyebrow">4553 Greig Ave., Terrace, BC</span>
        <h1 className="hero__title">
          Beasley&apos;s
          <em>Lounge &amp; Grill</em>
        </h1>
        <p className="hero__sub">Where bold flavours meet warm hospitality</p>
        <div className="hero__divider" />
        <div className="hero__ctas">
          <Link href="#menu" className="btn-primary">Explore Menu</Link>
          <Link href="tel:+12506350083" className="btn-outline">Call Us</Link>
        </div>
      </div>
      <div className="hero__scroll">
        <span>Scroll</span>
        <div className="hero__scroll-line" />
      </div>
    </section>
  )
}
