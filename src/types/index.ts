export interface MenuItem {
  name: string
  price: string
  desc: string
  add?: string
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

export interface MenuCategory {
  id: string
  label: string
  cards: MenuCard[]
  list?: MenuItem[]
  subSections?: { title: string; items: MenuItem[] }[]
}

export interface HoursRow {
  day: string
  time: string
  closed?: boolean
}
