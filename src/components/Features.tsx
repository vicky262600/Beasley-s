const FEATURES = [
  { icon: '🔥', title: 'Live Fire Grilling', desc: 'Meats kissed by open flame, marinated to perfection' },
  { icon: '🥂', title: 'Full Lounge Bar',    desc: 'Craft cocktails, local drafts & fine wines' },
  { icon: '🍽️', title: 'Eclectic Kitchen',  desc: 'From teriyaki to tandoori — globally inspired mains' },
  { icon: '🕔', title: 'Open Daily',         desc: 'Mon–Sat, 4 pm to 11 pm. Closed Sundays.' },
]

export default function Features() {
  return (
    <div className="features">
      {FEATURES.map((f) => (
        <div key={f.title} className="features__item">
          <span className="features__icon">{f.icon}</span>
          <div className="features__title">{f.title}</div>
          <p className="features__desc">{f.desc}</p>
        </div>
      ))}
    </div>
  )
}
