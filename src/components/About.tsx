'use client'

import { useReveal } from '@/hooks/useReveal'

export default function About() {
  const { ref, visible } = useReveal()

  return (
    <section className="about" id="about">
      <div className="about__text">
        <span className={`section-tag reveal ${visible ? 'reveal--visible' : ''}`}>Our Story</span>
        <h2 className={`section-title reveal reveal--d1 ${visible ? 'reveal--visible' : ''}`}>
          A Terrace <em>Tradition</em>
        </h2>
        <div className={`gold-line reveal reveal--d2 ${visible ? 'reveal--visible' : ''}`} />
        <p className={`reveal reveal--d2 ${visible ? 'reveal--visible' : ''}`}>
          Nestled in the heart of Terrace, BC at the Best Western, Beasley&apos;s Lounge &amp; Grill
          has long been a cornerstone of the community — a place where locals unwind, celebrate,
          and savour exceptional food.
        </p>
        <p className={`reveal reveal--d3 ${visible ? 'reveal--visible' : ''}`}>
          From open-fire kebabs and tandoori skewers to fragrant butter chicken,
          herb-crusted pasta, and juicy Angus burgers — all prepared fresh every evening.
        </p>
      </div>
      <div className={`about__visual reveal ${visible ? 'reveal--visible' : ''}`} ref={ref}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/CheddarBeefSliders.jpg"   alt="Mixed grill platter" className="about__img-main" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/Pestopasta.jpg"   alt="Pesto pasta"         className="about__img-accent" />
        <div className="about__badge">
          <span className="about__badge-num">★★★</span>
          <span className="about__badge-lbl">Local Favourite</span>
        </div>
      </div>
    </section>
  )
}
