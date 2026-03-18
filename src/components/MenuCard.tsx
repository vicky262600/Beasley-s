import type { MenuCard as MenuCardType } from '@/types'

interface Props {
  card: MenuCardType
}

export default function MenuCard({ card }: Props) {
  return (
    <div className={`menu-card ${card.wide ? 'menu-card--wide' : ''}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={card.image}
        alt={card.alt}
        className="menu-card__img"
      />
      <div className="menu-card__overlay">
        <span className="menu-card__tag">{card.tag}</span>
        <div className="menu-card__name">{card.name}</div>
        <div className="menu-card__price">{card.price}</div>
        <p className="menu-card__desc">{card.desc}</p>
      </div>
    </div>
  )
}
