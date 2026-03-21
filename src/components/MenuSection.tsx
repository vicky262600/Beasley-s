'use client'

import { useState } from 'react'
import { ALL_MENU_CATEGORIES } from '@/data/menu'
import MenuCard from './MenuCard'
import type { MenuItem, MenuCategory } from '@/types'

// ── Generic list row (food & simple drinks) ──────────────────────────────────
function MenuListItem({ item }: { item: MenuItem }) {
  return (
    <div className="menu-list-item">
      <div>
        <div className="menu-list-item__name">{item.name}{item.priceNote && <span className="menu-list-item__note"> — {item.priceNote}</span>}</div>
        {item.desc && <div className="menu-list-item__desc">{item.desc}</div>}
        {item.add  && <div className="menu-list-item__add">{item.add}</div>}
      </div>
      <div className="menu-list-item__prices">
        {item.priceDouble ? (
          <>
            <span className="menu-list-item__price">{item.price}</span>
            <span className="menu-list-item__price-double">{item.priceDouble}</span>
          </>
        ) : (
          <span className="menu-list-item__price">{item.price}</span>
        )}
      </div>
    </div>
  )
}

// ── Drinks panel ─────────────────────────────────────────────────────────────
function DrinksPanel({ category }: { category: MenuCategory }) {
  const cocktailSection = category.subSections?.find(s => s.title === 'Cocktails')
  const otherSections   = category.subSections?.filter(s => s.title !== 'Cocktails') ?? []

  return (
    <div className="drinks-panel">
      <p className="drinks-panel__intro">
        Signature cocktails, wines, beers, and non-alcoholic favourites.
      </p>

      {/* Cocktails — full-width with single/double columns */}
      {cocktailSection && (
        <div className="drinks-section drinks-section--cocktails">
          <span className="drinks-section__title">{cocktailSection.title}</span>
          <div className="drinks-cocktail-header">
            <span />
            <span className="drinks-col-label">Single</span>
            <span className="drinks-col-label">Double</span>
          </div>
          <div className="drinks-cocktail-list">
            {cocktailSection.items.map((item, i) => (
              <div key={i} className="drinks-cocktail-item">
                <span className="drinks-cocktail-item__name">{item.name}</span>
                <span className="drinks-cocktail-item__price">{item.price}</span>
                <span className="drinks-cocktail-item__price">{item.priceDouble}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* All other drink sections in a responsive grid */}
      <div className="drinks-grid">
        {otherSections.map((section) => {
          const hasDualPrice = section.items.some(i => i.priceDouble)
          return (
            <div
              key={section.title}
              className={`drinks-section ${hasDualPrice ? 'drinks-section--wine' : 'drinks-section--simple'}`}
            >
              <span className="drinks-section__title">{section.title}</span>
              {hasDualPrice && (
                <div className="drinks-wine-header">
                  <span />
                  <span className="drinks-col-label">6 oz</span>
                  <span className="drinks-col-label">9 oz</span>
                </div>
              )}
              <div className="drinks-simple-list">
                {section.items.map((item, i) => (
                  <div key={i} className={`drinks-simple-item ${hasDualPrice ? 'drinks-simple-item--wine' : ''}`}>
                    <span className="drinks-simple-item__name">
                      {item.name}
                      {item.priceNote && <span className="drinks-simple-item__note"> {item.priceNote}</span>}
                    </span>
                    {hasDualPrice ? (
                      <>
                        <span className="drinks-simple-item__price">{item.price}</span>
                        <span className="drinks-simple-item__price">{item.priceDouble}</span>
                        {item.add && <span className="drinks-simple-item__bottle">{item.add}</span>}
                      </>
                    ) : (
                      <span className="drinks-simple-item__price">{item.price}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ── Main menu section ─────────────────────────────────────────────────────────
export default function MenuSection() {
  const [activeId, setActiveId] = useState(ALL_MENU_CATEGORIES[0].id)
  const active = ALL_MENU_CATEGORIES.find(c => c.id === activeId)!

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
        {ALL_MENU_CATEGORIES.map(cat => (
          <button
            key={cat.id}
            className={`tab-btn ${activeId === cat.id ? 'tab-btn--active' : ''}`}
            onClick={() => setActiveId(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Drinks panel */}
      {active.isDrinks ? (
        <DrinksPanel category={active} />
      ) : (
        <>
          {/* Food cards */}
          <div className="menu-grid">
            {active.cards.map((card, i) => (
              <MenuCard key={i} card={card} />
            ))}
          </div>

          {/* Food list rows */}
          {active.list && active.list.length > 0 && (
            <div className="menu-list">
              {active.list.map((item, i) => (
                <MenuListItem key={i} item={item} />
              ))}
            </div>
          )}

          {/* Sub-sections (Sides, Sauces) */}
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
        </>
      )}
    </section>
  )
}
