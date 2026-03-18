'use client'

import { useState } from 'react'
import { MENU_CATEGORIES } from '@/data/menu'
import MenuCard from './MenuCard'
import type { MenuItem } from '@/types'

function MenuListItem({ item }: { item: MenuItem }) {
  return (
    <div className="menu-list-item">
      <div>
        <div className="menu-list-item__name">{item.name}</div>
        {item.desc && <div className="menu-list-item__desc">{item.desc}</div>}
        {item.add  && <div className="menu-list-item__add">{item.add}</div>}
      </div>
      <div className="menu-list-item__price">{item.price}</div>
    </div>
  )
}

export default function MenuSection() {
  const [activeId, setActiveId] = useState(MENU_CATEGORIES[0].id)
  const active = MENU_CATEGORIES.find(c => c.id === activeId)!

  return (
    <section className="menu-section" id="menu">
      <div className="menu-section__header">
        <div>
          <span className="section-tag">Our Menu</span>
          <h2 className="section-title">Explore <em>Every Dish</em></h2>
        </div>
        <div className="gold-line" style={{ margin: 0 }} />
      </div>

      {/* Tabs */}
      <div className="menu-tabs">
        {MENU_CATEGORIES.map(cat => (
          <button
            key={cat.id}
            className={`tab-btn ${activeId === cat.id ? 'tab-btn--active' : ''}`}
            onClick={() => setActiveId(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div className="menu-grid">
        {active.cards.map((card, i) => (
          <MenuCard key={i} card={card} />
        ))}
      </div>

      {/* List rows */}
      {active.list && active.list.length > 0 && (
        <div className="menu-list">
          {active.list.map((item, i) => (
            <MenuListItem key={i} item={item} />
          ))}
        </div>
      )}

      {/* Sub-sections (e.g. Sides, Sauces) */}
      {active.subSections?.map(sub => (
        <div key={sub.title}>
          <span className="menu-sub-title">{sub.title}</span>
          <div className="menu-list">
            {sub.items.map((item, i) => (
              <MenuListItem key={i} item={item} />
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}
