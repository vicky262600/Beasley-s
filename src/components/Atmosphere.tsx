export default function Atmosphere() {
  return (
    <section className="atmosphere" id="atmosphere">
      <div className="atmosphere__inner">
        <div className="atmosphere__text">
          <span className="section-tag">The Space</span>
          <h2 className="section-title">
            Warm Elegance<br /><em>Every Night</em>
          </h2>
          <div className="gold-line" />
          <p>
            Step into a space made for lingering — a curved bar anchoring the room,
            plush seating for conversation, soft amber lighting setting the mood
            for the evening ahead.
          </p>
          <p>
            Whether it&apos;s a casual weeknight drink or a full celebratory dinner,
            Beasley&apos;s sets the perfect scene every time.
          </p>
        </div>
        <div className="atmosphere__gallery">
          {/* eslint-disable @next/next/no-img-element */}
          <img src="/lounge.jpg"   alt="Lounge interior" className="atmosphere__gallery-img atmosphere__gallery-img--wide" />
          <img src="/bar.jpeg"      alt="Bar area"        className="atmosphere__gallery-img" />
          <img src="/Dinein.jpeg" alt="Great food"      className="atmosphere__gallery-img" />
          {/* eslint-enable @next/next/no-img-element */}
        </div>
      </div>
    </section>
  )
}
