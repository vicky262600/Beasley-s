export interface MenuItem {
  name: string
  price: string
  desc: string
  add?: string
  priceDouble?: string
  priceNote?: string
}

export interface MenuCard {
  image: string
  alt: string
  tag: string
  name: string
  price: string
  desc: string
  wide?: boolean
}

export interface DrinkItem {
  name: string
  size?: string
  price?: string
  price6oz?: string
  price9oz?: string
  priceBottle?: string
}

export interface DrinkSection {
  title: string
  columns: 'single' | 'wine'
  items: DrinkItem[]
}

export interface MenuCategory {
  id: string
  label: string
  cards: MenuCard[]
  list?: MenuItem[]
  subSections?: { title: string; items: MenuItem[] }[]
  drinkSections?: DrinkSection[]
  isDrinks?: boolean
}

export interface HoursRow {
  day: string
  time: string
  closed?: boolean
}
