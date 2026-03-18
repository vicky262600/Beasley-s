import Link from 'next/link'
import { HOURS } from '@/data/menu'

export default function Contact() {
  return (
    <section className="contact" id="contact">
      {/* Hours */}
      <div>
        <span className="section-tag">Hours</span>
        <h2 className="section-title">
          When to <em>Visit</em>
        </h2>
        <div className="gold-line" />
        <div className="hours-grid">
          {HOURS.map((row) => (
            <div key={row.day} className="hours-row">
              <span className="hours-row__day">{row.day}</span>
              <span className={`hours-row__time ${row.closed ? 'hours-row__time--closed' : ''}`}>
                {row.time}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Info */}
      <div>
        <span className="section-tag">Find Us</span>
        <h2 className="section-title">
          Come <em>Dine</em><br />With Us
        </h2>
        <div className="gold-line" />
        <div className="contact-info">
          <div className="contact-item">
            <span className="contact-item__icon">📍</span>
            <div className="contact-item__info">
              <strong className="contact-item__label">Address</strong>
              <Link
                href="https://maps.google.com/?q=4553+Greig+Ave+Terrace+BC"
                target="_blank"
                rel="noopener noreferrer"
              >
                4553 Greig Ave., Terrace, BC&nbsp;V8G 1M7
              </Link>
            </div>
          </div>
          <div className="contact-item">
            <span className="contact-item__icon">📞</span>
            <div className="contact-item__info">
              <strong className="contact-item__label">Phone &amp; Reservations</strong>
              <Link href="tel:+12506350083">+1 (250) 635-0083</Link>
            </div>
          </div>
          <div className="contact-item">
            <span className="contact-item__icon">🏨</span>
            <div className="contact-item__info">
              <strong className="contact-item__label">Location</strong>
              Inside Best Western, Terrace BC
            </div>
          </div>
          <div className="contact-item">
            <span className="contact-item__icon">✉️</span>
            <div className="contact-item__info">
              <strong className="contact-item__label">Private Events</strong>
              Birthdays, gatherings &amp; corporate dinners welcome
            </div>
          </div>
        </div>
        <div style={{ marginTop: '34px' }}>
          <Link href="tel:+12506350083" className="btn-primary">
            Call to Reserve &nbsp;·&nbsp; (250) 635-0083
          </Link>
        </div>
      </div>
    </section>
  )
}
