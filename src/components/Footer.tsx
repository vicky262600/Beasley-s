import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__logo">
        Beasley&apos;s <em>Lounge &amp; Grill</em>
      </div>
      <p className="footer__tagline">Good food. Good company. Great nights.</p>
      <div className="footer__links">
        <Link href="#about">About</Link>
        <Link href="#menu">Menu</Link>
        <Link href="#atmosphere">Atmosphere</Link>
        <Link href="tel:+12506350083">+1 (250) 635-0083</Link>
        <Link
          href="https://maps.google.com/?q=4553+Greig+Ave+Terrace+BC"
          target="_blank"
          rel="noopener noreferrer"
        >
          4553 Greig Ave, Terrace BC
        </Link>
      </div>
      <div className="gold-line" style={{ margin: '0 auto' }} />
      <p className="footer__bottom">
        &copy; {new Date().getFullYear()} Beasley&apos;s Lounge &amp; Grill &nbsp;&middot;&nbsp;
        4553 Greig Ave., Terrace, BC V8G 1M7 &nbsp;&middot;&nbsp; All Rights Reserved
      </p>
    </footer>
  )
}
