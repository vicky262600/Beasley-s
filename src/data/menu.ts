import type { MenuCategory, HoursRow } from '@/types'

export const MENU_CATEGORIES: MenuCategory[] = [
  // ─── STARTERS ──────────────────────────────────────────────────────────────
  {
    id: 'starters',
    label: 'Starters',
    cards: [
      {
        image: '/HotChickenWings.jpg',
        alt: 'Hot Chicken Wings',
        tag: 'Starters',
        name: 'Hot Chicken Wings',
        price: '$16.99',
        desc: 'Crunchy chicken wings in hot sauce, evenly coated. Mild or hot — tangy & spicy.',
      },
      {
        image: '/CheddarBeefSliders.jpg',
        alt: 'Cheddar Beef Sliders',
        tag: 'Starters',
        name: 'Cheddar Beef Sliders',
        price: '$17.95',
        desc: '3 smashed certified Angus beef mini burgers with cheddar, lettuce, tomato, red pepper relish, Dijon mustard & mayonnaise.',
      },
      {
        image: '/PrawnTacos.jpg',
        alt: 'Prawn Tacos',
        tag: 'Starters',
        name: 'Prawn Tacos',
        price: '$17.99',
        desc: '2 prawn pieces in crisp panko-coated chipotle sauce with shredded cabbage, carrot & strawberry-mango salsa. With sea-salted fries & ketchup.',
      },
      {
        image: '/CrispyDryRibs.jpg',
        alt: 'Crispy Dry Ribs',
        tag: 'Starters',
        name: 'Crispy Dry Ribs',
        price: '$17.99',
        desc: 'Deep-fried pork ribs with sea salt & cracked pepper.',
        wide: true,
      },
    ],
    list: [
      { name: 'Fish Tacos', price: '$16.49', desc: '2 codfish pieces with shredded cabbage, carrot, tartar sauce & strawberry-mango salsa on a grilled tortilla. With sea-salted fries & ketchup.' },
      { name: 'Pepper Chicken Wings', price: '$16.99', desc: 'Crunchy deep-fried chicken wings with seasonal salt & cracked pepper.' },
      { name: 'Thai Chilli Chicken Wings', price: '$16.99', desc: 'Crunchy deep-fried chicken wings pan-toasted with Thai sweet chili sauce.' },
      { name: 'Healthy Flatbread', price: '$13.99', desc: 'Flatbread with basil pesto sauce, caramelized onion, baby spinach & feta cheese, topped with balsamic reduction & cherry tomatoes.' },
      { name: 'Calamari', price: '$17.99', desc: 'Crispy deep-fried calamari served with tzatziki dipping sauce.' },
      { name: 'Yam Fries', price: '$9.95', desc: 'Yam sweet fries served with chipotle sauce.' },
    ],
  },

  // ─── ENTRÉES ───────────────────────────────────────────────────────────────
  {
    id: 'entrees',
    label: 'Entrées',
    cards: [
      {
        image: '/ButterChicken.jpeg',
        alt: 'Butter Chicken',
        tag: 'Entrées',
        name: 'Butter Chicken',
        price: '$19.99',
        desc: 'Chicken breast cooked in a tomato, cream & cashew base sauce. Served with white rice & Raita.',
      },
      {
        image: '/BeefStir-Fry.jpg.jpg',
        alt: 'Beef Stir-Fry with Vegetables',
        tag: 'Entrées',
        name: 'Beef Stir-Fry w/ Vegetables',
        price: '$22.95',
        desc: 'Asian stir-fry beef & vegetables with colourful sweet bell pepper, Napa cabbage, bok choy & peanut sauce. Served with white rice.',
      },
      {
        image: '/RibEyeAAASteak.jpg',
        alt: 'Rib Eye AAA Steak',
        tag: 'Entrées',
        name: 'Rib Eye AAA Steak',
        price: '$34.95',
        desc: '8 oz rib eye steak — perfect centre cut from the eye of the rib, cooked to perfection. Served with potato wedges & green salad.',
      },
      {
        image: '/Pestopasta.jpg',
        alt: 'Fettuccine Pesto',
        tag: 'Entrées',
        name: 'Fettuccine Pesto',
        price: '$20.99',
        desc: 'Fettuccini pasta in house-made pesto cream sauce with mushroom, cherry tomato, spinach & parmesan. Served with char-grill chicken 3 oz & focaccia garlic bread.',
        wide: true,
      },
    ],
    list: [
      { name: 'Thai Chicken Curry', price: '$20.49', desc: 'Slow-cooked chicken with vegetables & Thai basil in a red curry paste & coconut milk. Served with white rice.', add: 'Add Prawns +$6.95' },
      { name: 'Fish and Chips', price: '$17.95', desc: 'Fried fish in crispy batter, served with chips, tartar sauce & ketchup on the side.' },
      { name: 'Pasta Bolognese', price: '$18.99', desc: 'Slow-cooked minced beef with spaghetti Bolognese & San Marzano tomato sauce, topped with parmesan. Served with garlic bread.', add: 'Add chicken +$5.95 or prawns +$6.95' },
      { name: 'Asian Stir-Fry Vegetables', price: '$18.99', desc: 'Stir-fried vegetables, colourful peppers & bok choy tossed in a peanut sauce. Served with white rice.', add: 'Add chicken +$4.95 or prawns +$5.95' },
    ],
  },

  // ─── BURGERS & SANDWICHES ──────────────────────────────────────────────────
  {
    id: 'burgers',
    label: 'Burgers & Sandwiches',
    cards: [
      {
        image: '/ChickenChipotleWrap.jpg',
        alt: 'Chicken Chipotle Wrap',
        tag: 'Sandwiches',
        name: 'Chicken Chipotle Wrap',
        price: '$18.99',
        desc: 'Chicken breast strips wrapped in grilled tortilla with colourful peppers, onions & black beans. Served with chipotle sauce & sea-salted fries.',
      },
      {
        image: '/ChickenQuesadillas.jpg',
        alt: 'Chicken Quesadillas',
        tag: 'Sandwiches',
        name: 'Chicken Quesadillas',
        price: '$17.99',
        desc: 'Grilled Cajun chicken melted in cheese in a soft grilled tortilla with colourful peppers, onion, cilantro & black beans. With fries, ketchup & sour cream.',
      },
      {
        image: '/burger.jpeg',
        alt: 'Cheddar Bacon Burger',
        tag: 'Burgers',
        name: 'Cheddar Bacon Burger',
        price: '$19.99',
        desc: 'Certified Angus beef patty with aged cheddar, smoked bacon, lettuce, tomato, red relish, mayo & pickled cucumber. With sea-salted fries & ketchup.',
      },
      {
        image: '/Burger.jpg',
        alt: 'Garden Burger',
        tag: 'Burgers',
        name: 'Garden Burger',
        price: '$17.99',
        desc: 'Grilled veggie patty with aged cheddar, lettuce, avocado, tomato, pesto & mayo. Served with sea-salted fries & ketchup.',
        wide: true,
      },
    ],
    list: [
      { name: 'Cajun Chicken Sandwich', price: '$18.99', desc: 'Blackened Cajun chicken, cheese, lettuce, tomato, red relish, mayo & mozzarella. Served with sea-salted fries & ketchup.' },
      { name: 'Pesto Chicken Sandwich', price: '$18.99', desc: 'Grilled pesto chicken breast, lettuce, pesto mayo, sliced tomato & mozzarella. Served with sea-salted fries & ketchup.' },
      { name: 'Grilled Chicken Sandwich', price: '$19.99', desc: 'Grilled chicken breast, lettuce, mayo, sliced tomato, red relish, bacon & mozzarella. Served with sea-salted fries & ketchup.' },
      { name: 'BW Burger', price: '$18.95', desc: 'Certified Angus beef patty with sautéed mushrooms, lettuce, tomato, aged cheddar, red relish, mayo, pickled cucumber & mustard. With sea-salted fries & ketchup.' },
    ],
  },

  // ─── PIZZAS & GREENS ───────────────────────────────────────────────────────
  {
    id: 'pizzas',
    label: 'Pizzas & Greens',
    cards: [
      {
        image: '/Dinein.jpeg',
        alt: 'Margherita Pizza',
        tag: 'Pizzas',
        name: 'Margherita Pizza',
        price: '$14.99',
        desc: 'Baked in the oven, topped with pizza sauce, mozzarella cheese & oregano.',
      },
      {
        image: '/CajunSantaFeSalad.jpg',
        alt: 'Cajun Santa Fe Salad',
        tag: 'Greens',
        name: 'Cajun Santa Fe Salad',
        price: '$20.99',
        desc: 'Cajun chicken grilled with peanut lime vinaigrette, black beans, dates, avocado, feta cheese & topped with tortilla strips.',
      },
      {
        image: '/RaincoastGreens.jpg',
        alt: 'Raincoast Greens',
        tag: 'Greens',
        name: 'Raincoast Greens',
        price: '$17.99',
        desc: 'Fresh greens, avocado, tomatoes, feta cheese, spicy pecans, cucumber, egg & lemon-thyme vinaigrette.',
      },
    ],
    list: [
      { name: 'Caesar Salad', price: '$14.99', desc: 'Crispy romaine lettuce with shredded parmesan, focaccia garlic croutons & house-prepped Caesar dressing.', add: 'Add blackened Cajun chicken +$5.99 or prawns +$6.99' },
      { name: 'Greek Salad', price: '$15.49', desc: 'Tomatoes, cucumber, sweet peppers, black olives, feta, onion, lettuce & our Greek dressing.', add: 'Add blackened Cajun chicken +$5.99 or prawns +$6.99' },
    ],
  },

  // ─── DESSERTS ──────────────────────────────────────────────────────────────
  {
    id: 'desserts',
    label: 'Desserts',
    cards: [
      {
        image: '/Pestopasta.jpg',
        alt: 'Chocolate Lava Cake',
        tag: 'Desserts',
        name: 'Chocolate Lava Cake',
        price: '$11.95',
        desc: 'Molten dark chocolate cake with vanilla Tahitian flavor. Served with one scoop of ice cream on the side.',
      },
      {
        image: '/Dinein.jpeg',
        alt: 'Tiramisu',
        tag: 'Desserts',
        name: 'Tiramisu',
        price: '$10.99',
        desc: 'Espresso-soaked ladyfingers with cocoa & mascarpone cheese.',
      },
      {
        image: '/Burger.jpg',
        alt: 'New York Cheesecake',
        tag: 'Desserts',
        name: 'New York Cheesecake',
        price: '$10.99',
        desc: 'Chocolate cookie crust cheesecake served with mixed berries coulis.',
      },
    ],
    list: [
      { name: 'Ice Cream Bowl — Vanilla',    price: '$6.95', desc: '2 scoops of vanilla ice cream.' },
      { name: 'Ice Cream Bowl — Strawberry', price: '$6.95', desc: '2 scoops of strawberry ice cream.' },
    ],
    subSections: [
      {
        title: 'Sides',
        items: [
          { name: 'Green Salad Side Bowl',  price: '$5.99', desc: '' },
          { name: 'Caesar Salad Side Bowl', price: '$5.99', desc: '' },
          { name: 'White Rice Bowl',        price: '$4.99', desc: '' },
          { name: 'Tomato Salsa',           price: '$1.95', desc: '' },
        ],
      },
      {
        title: 'Sauces & Dressings',
        items: [
          { name: 'Mayonnaise',        price: '$1.49', desc: '' },
          { name: 'Sour Cream',        price: '$1.49', desc: '' },
          { name: 'Chipotle Sauce',    price: '$1.49', desc: '' },
          { name: 'Greek Dressing',    price: '$1.95', desc: '' },
          { name: 'Caesar Dressing',   price: '$1.95', desc: '' },
          { name: 'Balsamic Dressing', price: '$1.50', desc: '' },
        ],
      },
    ],
  },
]

export const HOURS: HoursRow[] = [
  { day: 'Monday',    time: '4 – 11 pm' },
  { day: 'Tuesday',   time: '4 – 11 pm' },
  { day: 'Wednesday', time: '4 – 11 pm' },
  { day: 'Thursday',  time: '4 – 11 pm' },
  { day: 'Friday',    time: '4 – 11 pm' },
  { day: 'Saturday',  time: '4 – 11 pm' },
  { day: 'Sunday',    time: 'Closed', closed: true },
]

export const MARQUEE_ITEMS = [
  'Rib Eye AAA Steak',
  'Butter Chicken',
  'Cheddar Beef Sliders',
  'Chocolate Lava Cake',
  'Cheddar Bacon Burger',
  'Fettuccine Pesto',
  'Prawn Tacos',
  'Thai Chicken Curry',
  'Fish & Chips',
  'Open Mon–Sat · 4–11 pm',
]

// ─── DRINKS ────────────────────────────────────────────────────────────────
export const DRINKS_CATEGORY: MenuCategory = {
  id: 'drinks',
  label: 'Drinks',
  isDrinks: true,
  cards: [],
  subSections: [
    {
      title: "Cocktails",
      items: [
        { name: "Beasley's Coffee",  price: '$8.75',  priceDouble: '$11.99', desc: '' },
        { name: 'Terrace Kahlua',    price: '$9.49',  priceDouble: '$11.99', desc: '' },
        { name: 'Sea Breeze',        price: '$8.75',  priceDouble: '$12.75', desc: '' },
        { name: 'Caesar',            price: '$8.99',  priceDouble: '$11.99', desc: '' },
        { name: 'Long Island Iced Tea', price: '$8.75', priceDouble: '$13.99', desc: '' },
        { name: 'Zest Vodka',        price: '$8.75',  priceDouble: '$11.99', desc: '' },
        { name: 'Margarita',         price: '$9.99',  priceDouble: '$19.99', desc: '' },
        { name: "Bailey's",          price: '$9.99',  priceDouble: '$12.75', desc: '' },
        { name: 'Bellini',           price: '$8.75',  priceDouble: '$12.75', desc: '' },
        { name: 'Cosmopolitan',      price: '$12.99', priceDouble: '$19.99', desc: '' },
        { name: 'Holy Water',        price: '$8.75',  priceDouble: '$11.75', desc: '' },
        { name: 'Lemon Drop',        price: '$9.99',  priceDouble: '$19.99', desc: '' },
        { name: 'Mai-Tai',           price: '$9.99',  priceDouble: '$19.99', desc: '' },
        { name: 'Mojito',            price: '$8.99',  priceDouble: '$12.99', desc: '' },
        { name: 'Old Fashion',       price: '$9.99',  priceDouble: '$19.99', desc: '' },
        { name: 'Shirley Temple',    price: '$7.99',  priceDouble: '$11.99', desc: '' },
      ],
    },
    {
      title: "Martini's",
      items: [
        { name: 'Apple-Tini',    price: '$12.99', priceNote: '1.5 oz', desc: '' },
        { name: 'Cosmopolitan',  price: '$12.99', priceNote: '1.5 oz', desc: '' },
        { name: 'Orange Julius', price: '$12.99', priceNote: '2 oz',   desc: '' },
        { name: 'Lemon Splash',  price: '$12.99', priceNote: '2 oz',   desc: '' },
        { name: 'Lola',          price: '$12.99', priceNote: '2 oz',   desc: '' },
        { name: 'The Perfect',   price: '$12.99', priceNote: '2 oz',   desc: '' },
      ],
    },
    {
      title: 'Domestic Beers — 341ML',
      items: [
        { name: 'Budweiser',           price: '$6.99', desc: '' },
        { name: 'Bud Light',           price: '$6.99', desc: '' },
        { name: 'Canadian Molsen',     price: '$6.99', desc: '' },
        { name: 'Coors Light',         price: '$6.99', desc: '' },
        { name: 'Kokanee',             price: '$6.99', desc: '' },
        { name: 'Alexander Keith',     price: '$6.99', desc: '' },
        { name: 'Sleeman Honey Brown', price: '$6.99', desc: '' },
      ],
    },
    {
      title: 'Imported Beers',
      items: [
        { name: 'Corona',               price: '$7.99', priceNote: '330ML', desc: '' },
        { name: 'Miller Genuine Draft', price: '$7.99', priceNote: '355ML', desc: '' },
        { name: 'Stella Artois',        price: '$7.99', priceNote: '330ML', desc: '' },
        { name: 'Heineken',             price: '$7.99', priceNote: '330ML', desc: '' },
        { name: 'Guinness Can',         price: '$7.99', priceNote: '440ML', desc: '' },
      ],
    },
    {
      title: 'Draft Beers',
      items: [
        { name: 'Pint',    price: '$5.99',  priceNote: '16oz', desc: '' },
        { name: 'Pitcher', price: '$19.99', priceNote: '48oz', desc: '' },
      ],
    },
    {
      title: 'Ciders — 335ML',
      items: [
        { name: 'White Claw', price: '$6.99', desc: '' },
        { name: 'Nude',       price: '$6.99', desc: '' },
        { name: 'Smirnoff',   price: '$6.99', desc: '' },
      ],
    },
    {
      title: 'Red Wines',
      items: [
        { name: 'Jackson Triggs Shiraz',          price: '$8.99', priceDouble: '$12.99', add: 'Bottle $27.99', desc: '' },
        { name: 'Jackson Triggs Merlot',          price: '$8.99', priceDouble: '$12.99', add: 'Bottle $27.99', desc: '' },
        { name: 'Inniskillin Pinot Noir',         price: '$8.99', priceDouble: '$12.99', add: 'Bottle $27.99', desc: '' },
        { name: 'Inniskillin Cabernet Sauvignon', price: '$8.99', priceDouble: '$12.99', add: 'Bottle $27.99', desc: '' },
        { name: 'House Wine (Red)',               price: '$7.99', priceDouble: '$11.99', desc: '' },
      ],
    },
    {
      title: 'White Wines',
      items: [
        { name: 'Jackson Triggs Riesling Gewurztraminer', price: '$8.99', priceDouble: '$12.99', add: 'Bottle $27.99', desc: '' },
        { name: 'Inniskillin Pinot Grigio',               price: '$8.99', priceDouble: '$12.99', add: 'Bottle $27.99', desc: '' },
        { name: 'Chardonnay',                             price: '$8.99', priceDouble: '$12.99', add: 'Bottle $27.99', desc: '' },
        { name: 'House Wine (White)',                     price: '$7.99', priceDouble: '$11.99', desc: '' },
      ],
    },
    {
      title: 'Cold Beverages',
      items: [
        { name: 'Coca Cola',            price: '$3.49', desc: '' },
        { name: 'Diet Coke',            price: '$3.49', desc: '' },
        { name: 'Sprite',               price: '$3.49', desc: '' },
        { name: 'Canada Dry Ginger Ale', price: '$3.49', desc: '' },
        { name: 'Soda Water',           price: '$3.49', desc: '' },
        { name: 'Tonic Water',          price: '$3.49', desc: '' },
        { name: 'Nestea Iced Tea',      price: '$3.49', desc: '' },
        { name: 'Root Beer',            price: '$3.49', desc: '' },
      ],
    },
    {
      title: 'Hot Beverages',
      items: [
        { name: 'Coffee',        price: '$3.45', desc: '' },
        { name: 'Tea',           price: '$3.25', desc: '' },
        { name: 'Herbal Tea',    price: '$3.20', desc: '' },
        { name: 'Hot Chocolate', price: '$4.45', desc: '' },
      ],
    },
  ],
}

export const ALL_MENU_CATEGORIES = [...MENU_CATEGORIES, DRINKS_CATEGORY]
