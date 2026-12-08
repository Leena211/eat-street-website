export const business = {
  name: 'EAT STREET by Heritage',
  description: 'A multi-brand food court in Nagpur bringing different food experiences together under one roof. From gourmet samosas and Tibetan momos to rolls, shawarma, Punjabi favourites and refreshing coffee, visitors can explore a variety of flavours in one destination.',
  tagline: 'One destination. Endless cravings.',
  address: 'Koradi Road, near Poonam Chambers, Chaoni, Nagpur, Maharashtra, India.',
  hours: 'Monday to Sunday, 11:30 AM to 12:00 midnight.',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Eat+Street+by+Heritage+Koradi+Road+Nagpur',
}

const stall = (id, name, line, bg, ink, accent, icon) => ({ id, name, line, bg, ink, accent, icon })

export const stalls = [
  stall('awesamosa', 'Awesamosa', 'Gourmet samosas', '#f4c430', '#173f8a', '#c62828', '🥟'),
  stall('rolls', 'Kathi Rolls', 'Non-vegetarian rolls', '#F7EBDD', '#a51d1d', '#a51d1d', '🌯'),
  stall('momo', "Gurung's Momo", 'Tibetan momos', '#161616', '#ffd21f', '#ffd21f', '🥟'),
  stall('eataly', 'Eataly Cafe', 'Coffee and refreshments', '#355D46', '#F7EBDD', '#E9B949', '☕'),
  stall('paratha', 'Parathas & Shawarma Junction', 'Stuffed parathas and shawarma', '#a9531f', '#F7EBDD', '#E9B949', '🫓'),
  stall('pavbhaji', 'Sardarji Pav Bhaji', 'Pav bhaji and Punjabi food', '#E96D39', '#24201D', '#F7EBDD', '🍛'),
]

const makeItems = (stallId, category, rows, defaultImage) =>
  rows.map(([id, name, price, diet = 'vegetarian', tags = [], image = defaultImage, note]) => ({
    id,
    stall: stallId,
    category,
    name,
    price,
    diet,
    veg: diet === 'vegetarian',
    tags,
    image,
    ...(note ? { note } : {}),
  }))

const samosas = makeItems('awesamosa', 'Vegetarian Samosas', [
  ['awesamosa-awesome-samosa', 'Awesome Samosa', 60, 'vegetarian', ['quick']],
  ['awesamosa-veg-keema-samosa', 'Veg Keema Samosa', 100],
  ['awesamosa-bhuna-paneer-samosa', 'Bhuna Paneer Samosa', 100],
  ['awesamosa-butter-paneer-samosa', 'Butter Paneer Samosa', 100],
  ['awesamosa-palak-paneer-samosa', 'Palak Paneer Samosa', 100],
  ['awesamosa-chilly-paneer-samosa', 'Chilly Paneer Samosa', 100, 'vegetarian', ['spicy']],
  ['awesamosa-mushroom-tikka-samosa', 'Mushroom Tikka Samosa', 100],
], 'samosa')

const nonVegSamosas = makeItems('awesamosa', 'Non-Vegetarian Samosas', [
  ['awesamosa-mutton-keema-samosa', 'Mutton Keema Samosa', 140, 'non-vegetarian'],
  ['awesamosa-bhuna-mutton-samosa', 'Bhuna Mutton Samosa', 140, 'non-vegetarian'],
  ['awesamosa-butter-chicken-samosa', 'Butter Chicken Samosa', 120, 'non-vegetarian'],
  ['awesamosa-chicken-saag-samosa', 'Chicken Saag Samosa', 120, 'non-vegetarian'],
  ['awesamosa-chicken-kali-mirch-samosa', 'Chicken Kali Mirch Samosa', 120, 'non-vegetarian'],
  ['awesamosa-chilly-chicken-samosa', 'Chilly Chicken Samosa', 120, 'non-vegetarian', ['spicy']],
], 'samosa')

const awesamosaDrinks = makeItems('awesamosa', 'Beverages', [
  ['awesamosa-mineral-water', 'Mineral Water', 30],
  ['awesamosa-assorted-drink', 'Assorted Drink', 25],
  ['awesamosa-red-bull', 'Red Bull', 125],
  ['awesamosa-diet-coke', 'Diet Coke', 65],
], 'coffee')

const rolls = makeItems('rolls', 'Egg Rolls', [
  ['rolls-egg-bhurji-roll', 'Egg Bhurji Roll / Egg Roll', 130, 'non-vegetarian', ['quick']],
], 'kathi-roll')

const chickenRolls = makeItems('rolls', 'Chicken Rolls', [
  ['rolls-chicken-tikka-kathi-roll', 'Chicken Tikka Kathi Roll', 200, 'non-vegetarian'],
  ['rolls-chilly-chicken-kathi-roll', 'Chilly Chicken Kathi Roll', 200, 'non-vegetarian', ['spicy']],
  ['rolls-chicken-saoji-kathi-roll', 'Chicken Saoji Kathi Roll', 200, 'non-vegetarian', ['spicy']],
  ['rolls-chicken-cheese-spinach-roll', 'Chicken Cheese & Spinach Roll', 200, 'non-vegetarian'],
  ['rolls-butter-chicken-kathi-roll', 'Butter Chicken Kathi Roll', 200, 'non-vegetarian'],
  ['rolls-chicken-lahsooni-malai-tikka-roll', 'Chicken Lahsooni Malai Tikka Roll', 200, 'non-vegetarian'],
  ['rolls-chicken-reshmi-seekh-roll', 'Chicken Reshmi Seekh Roll', 200, 'non-vegetarian'],
  ['rolls-chicken-kali-mirch-kathi-roll', 'Chicken Kali Mirch Kathi Roll', 200, 'non-vegetarian'],
  ['rolls-chicken-teriyaki-kathi-roll', 'Chicken Teriyaki Kathi Roll', 200, 'non-vegetarian'],
  ['rolls-chicken-achari-kathi-roll', 'Chicken Achari Kathi Roll', 200, 'non-vegetarian'],
  ['rolls-chicken-keema-kathi-roll', 'Chicken Keema Kathi Roll', 200, 'non-vegetarian'],
  ['rolls-chicken-saagwala-kathi-roll', 'Chicken Saagwala Kathi Roll', 200, 'non-vegetarian'],
  ['rolls-chicken-seekh-kebab-kathi-roll', 'Chicken Seekh Kebab Kathi Roll', 200, 'non-vegetarian'],
], 'kathi-roll')

const muttonRolls = makeItems('rolls', 'Mutton Rolls', [
  ['rolls-mutton-gilafi-kathi-roll', 'Mutton Gilafi Kathi Roll', 210, 'non-vegetarian'],
  ['rolls-bhuna-mutton-kathi-roll', 'Bhuna Mutton Kathi Roll', 210, 'non-vegetarian'],
  ['rolls-mutton-keema-kathi-roll', 'Mutton Keema Kathi Roll', 210, 'non-vegetarian'],
  ['rolls-mutton-tikka-kathi-roll', 'Mutton Tikka Kathi Roll', 210, 'non-vegetarian'],
  ['rolls-mutton-saag-wala-kathi-roll', 'Mutton Saag Wala Kathi Roll', 210, 'non-vegetarian'],
], 'kathi-roll')

const fishRolls = makeItems('rolls', 'Fish Rolls', [
  ['rolls-fish-finger-kathi-roll', 'Fish Finger Kathi Roll', 210, 'non-vegetarian'],
  ['rolls-chilly-fish-kathi-roll', 'Chilly Fish Kathi Roll', 210, 'non-vegetarian', ['spicy']],
], 'kathi-roll')

const momoFillings = [
  { id: 'veg', name: 'Veg', diet: 'vegetarian' },
  { id: 'paneer', name: 'Paneer', diet: 'vegetarian' },
  { id: 'chicken', name: 'Chicken', diet: 'non-vegetarian' },
  { id: 'cheese', name: 'Cheese', diet: 'vegetarian' },
  { id: 'mushroom', name: 'Mushroom', diet: 'vegetarian' },
  { id: 'mixed', name: 'Mixed', diet: 'non-vegetarian' },
]

const momoPreparations = [
  { id: 'steam', name: 'Steam Momo', prices: [160, 220, 220, 300, 300, 300] },
  { id: 'fried', name: 'Fried Momo', prices: [220, 270, 270, 320, 320, 320] },
  { id: 'kurkure', name: 'Kurkure Momo', prices: [230, 280, 280, 340, 340, 340] },
  { id: 'tandoori', name: 'Tandoori Momo', prices: [280, 320, 320, 370, 370, 370] },
  { id: 'chilly', name: 'Chilly Momo', prices: [270, 320, 320, 370, 370, 370], tags: ['spicy'] },
  { id: 'jhole', name: 'Jhole Momo', prices: [220, 270, 270, 320, 320, 340] },
  { id: 'makhani', name: 'Makhani Momo', prices: [300, 300, 300, 340, 340, 340] },
  { id: 'afghani', name: 'Afghani Momo', prices: [220, 300, 300, 340, 340, 340] },
  { id: 'korean', name: 'Korean Momo', prices: [270, 300, 300, 370, 370, 370] },
]

const momos = momoPreparations.flatMap((preparation) =>
  momoFillings.map((filling, index) => ({
    id: `momo-${preparation.id}-${filling.id}`,
    stall: 'momo',
    category: 'Tibetan Momos',
    name: `Tibetan ${filling.name} ${preparation.name} (8 pcs)`,
    price: preparation.prices[index],
    diet: filling.diet,
    veg: filling.diet === 'vegetarian',
    tags: preparation.tags || [],
    image: preparation.id === 'tandoori' ? 'tandoori-momos' : 'momos',
    type: 'momo',
    preparationId: preparation.id,
    preparation: preparation.name,
    fillingId: filling.id,
    filling: filling.name,
  })),
)

const eligibleCoffeeIds = new Set([
  'eataly-frappuccino',
  'eataly-mocha-frappe',
  'eataly-espresso',
  'eataly-americano',
  'eataly-cappuccino',
  'eataly-latte',
  'eataly-mocha',
])

const frappe = makeItems('eataly', 'Frappe / Cold Coffee', [
  ['eataly-classic-cold-coffee', 'Classic Cold Coffee', 135, 'vegetarian', ['refresh', 'quick']],
  ['eataly-frappuccino', 'Frappuccino', 150],
  ['eataly-mocha-frappe', 'Mocha Frappe', 160],
  ['eataly-oreo-frappe', 'Oreo Frappe', 180],
  ['eataly-brownie-frappe', 'Brownie Frappe', 180],
  ['eataly-lotus-biscoffe-frappe', 'Lotus Biscoffe Frappe', 200],
], 'frappe')

const coffee = makeItems('eataly', 'Coffee & Espresso', [
  ['eataly-espresso', 'Espresso', 80],
  ['eataly-americano', 'Americano', 110],
  ['eataly-cappuccino', 'Cappuccino', 130],
  ['eataly-latte', 'Latte', 140],
  ['eataly-mocha', 'Mocha', 150],
], 'coffee')

const coldBrews = makeItems('eataly', 'Cold Brews', [
  ['eataly-iced-cold-brew', 'Iced Cold Brew', 130, 'vegetarian', ['refresh']],
  ['eataly-tonic-cold-brew', 'Tonic Cold Brew', 170, 'vegetarian', ['refresh']],
  ['eataly-ginger-ale-cold-brew', 'Ginger Ale Cold Brew', 180, 'vegetarian', ['refresh']],
  ['eataly-vietnamese-cold-brew', 'Vietnamese Cold Brew', 180, 'vegetarian', ['refresh']],
  ['eataly-cranberry-cold-brew', 'Cranberry Cold Brew', 160, 'vegetarian', ['refresh']],
  ['eataly-fruity-fezy-cold-brew', 'Fruity Fezy Cold Brew', 170, 'vegetarian', ['refresh']],
  ['eataly-blueberry-cold-brew', 'Blueberry Cold Brew', 170, 'vegetarian', ['refresh']],
  ['eataly-orange-cold-brew', 'Orange Cold Brew', 180, 'vegetarian', ['refresh']],
  ['eataly-hibiscus-cold-brew', 'Hibiscus Cold Brew', 180, 'vegetarian', ['refresh'], 'coffee', 'Name partially obscured in the source photograph; confirm before publishing.'],
], 'coffee')

const parathas = makeItems('paratha', 'Parathas — Thali Style', [
  ['paratha-aloo-achari-paratha', 'Aloo Achari Paratha', 225],
  ['paratha-aloo-pyaaz-paratha', 'Aloo Pyaaz Paratha', 225, 'vegetarian', ['comfort']],
  ['paratha-paneer-punch-paratha', 'Paneer Punch Paratha', 240],
  ['paratha-paneer-aloo-paratha', 'Paneer Aloo Paratha', 240],
  ['paratha-gobi-paratha', 'Gobi Paratha', 240],
  ['paratha-gobi-aloo-paratha', 'Gobi Aloo Paratha', 240],
  ['paratha-mix-paratha', 'Mix Paratha', 240],
  ['paratha-pizza-style-paratha', 'Pizza Style Paratha', 250],
], 'paratha')

const parathaBeverages = makeItems('paratha', 'Cold Beverages', [
  ['paratha-lassi', 'Lassi', 89, 'vegetarian', ['refresh']],
  ['paratha-lassi-ice-cream', 'Lassi with Ice Cream (Vanilla/Mango)', 125, 'vegetarian', ['refresh']],
  ['paratha-flavoured-lassi', 'Flavoured Lassi', 99, 'vegetarian', ['refresh']],
  ['paratha-buttermilk', 'Buttermilk (Plain/Masala)', 75, 'vegetarian', ['refresh']],
], 'lassi')

const vegetarianShawarma = makeItems('paratha', 'Vegetarian Shawarma', [
  ['paratha-veg-peri-peri-soya-shawarma', 'Veg Peri Peri Soya Shawarma', 159, 'vegetarian', ['spicy']],
  ['paratha-peri-peri-cheesy-soya-shawarma', 'Peri Peri Cheesy Soya Shawarma', 169, 'vegetarian', ['spicy', 'cheesy']],
  ['paratha-veg-cheesy-french-fries', 'Veg Cheesy French Fries', 199, 'vegetarian', ['cheesy']],
  ['paratha-paneer-tandoori-shawarma', 'Paneer Tandoori Shawarma', 229, 'vegetarian', [], 'shawarma'],
  ['paratha-paneer-cheese-tandoori', 'Paneer Cheese Tandoori', 239, 'vegetarian', ['cheesy'], 'shawarma'],
  ['paratha-paneer-achari-shawarma', 'Paneer Achari Shawarma', 239, 'vegetarian', [], 'shawarma'],
  ['paratha-paneer-makhani-shawarma', 'Paneer Makhani Shawarma', 239, 'vegetarian', [], 'shawarma'],
], 'shawarma')

const nonVegetarianShawarma = makeItems('paratha', 'Non-Vegetarian Shawarma', [
  ['paratha-chicken-classic-shawarma', 'Chicken Classic Shawarma', 229, 'non-vegetarian'],
  ['paratha-chicken-peri-peri-shawarma', 'Chicken Peri-Peri Shawarma', 229, 'non-vegetarian', ['spicy']],
  ['paratha-chicken-tandoori-tadka-shawarma', 'Chicken Tandoori Tadka Shawarma', 249, 'non-vegetarian'],
  ['paratha-chicken-makhni-magic-shawarma', 'Chicken Makhni Magic Shawarma', 249, 'non-vegetarian'],
  ['paratha-chicken-egg-fry-shawarma', 'Chicken Egg Fry Shawarma', 259, 'non-vegetarian'],
  ['paratha-open-shawarma-platter', 'Open Shawarma Platter', 299, 'non-vegetarian'],
], 'shawarma')

const pavBhaji = makeItems('pavbhaji', 'Pav Bhaji', [
  ['pavbhaji-amul-pav-bhaji', 'Amul Pav Bhaji', 189, 'vegetarian', ['comfort']],
  ['pavbhaji-amul-jain-pav-bhaji', 'Amul Jain Pav Bhaji', 209, 'vegetarian'],
  ['pavbhaji-masala-pav-bhaji', 'Masala Pav Bhaji', 209, 'vegetarian', ['spicy']],
  ['pavbhaji-cheese-pav-bhaji', 'Cheese Pav Bhaji', 259, 'vegetarian', ['cheesy']],
  ['pavbhaji-khadi-pav-bhaji', 'Khadi Pav Bhaji', 189, 'vegetarian'],
  ['pavbhaji-saoji-pav-bhaji', 'Saoji Pav Bhaji', 209, 'vegetarian', ['spicy']],
], 'pav-bhaji')

const punjabi = makeItems('pavbhaji', 'Punjabi Specials', [
  ['pavbhaji-chole-bhature', 'Chole Bhature', 199, 'vegetarian', ['comfort']],
  ['pavbhaji-chole-kulche', 'Chole Kulche', 189, 'vegetarian'],
  ['pavbhaji-extra-chole', 'Extra Chole', 59, 'vegetarian'],
], 'pav-bhaji')

const pulav = makeItems('pavbhaji', 'Pulav', [
  ['pavbhaji-tawa-pulav', 'Tawa Pulav', 169],
  ['pavbhaji-jain-pulav', 'Jain Pulav', 169],
  ['pavbhaji-paneer-pulav', 'Paneer Pulav', 199],
  ['pavbhaji-cheese-pulav', 'Cheese Pulav', 219],
], 'pulav')

const pavBhajiBeverages = makeItems('pavbhaji', 'Lassi and Beverages', [
  ['pavbhaji-lassi', 'Lassi', 99, 'vegetarian', ['refresh']],
  ['pavbhaji-rose-lassi', 'Rose Lassi', 119, 'vegetarian', ['refresh']],
  ['pavbhaji-mango-lassi', 'Mango Lassi', 119, 'vegetarian', ['refresh']],
  ['pavbhaji-buttermilk', 'Buttermilk', 89, 'vegetarian', ['refresh']],
], 'lassi')

const extras = makeItems('pavbhaji', 'Extras', [
  ['pavbhaji-papad', 'Papad', 30],
  ['pavbhaji-pav-single', 'Pav Single', 20],
  ['pavbhaji-pav-double', 'Pav Double', 40],
  ['pavbhaji-amul-butter', 'Amul Butter', 50],
  ['pavbhaji-cheese', 'Cheese', 70],
  ['pavbhaji-masala-pav', 'Masala Pav', 80],
  ['pavbhaji-cheese-masala-pav', 'Cheese Masala Pav', 109],
], 'pav-bhaji')

const baseItems = [
  ...samosas,
  ...nonVegSamosas,
  ...awesamosaDrinks,
  ...rolls,
  ...chickenRolls,
  ...muttonRolls,
  ...fishRolls,
  ...momos,
  ...frappe,
  ...coffee,
  ...coldBrews,
  ...parathas,
  ...parathaBeverages,
  ...vegetarianShawarma,
  ...nonVegetarianShawarma,
  ...pavBhaji,
  ...punjabi,
  ...pulav,
  ...pavBhajiBeverages,
  ...extras,
]

export const flavourAddOns = [
  { id: 'hazelnut', name: 'Hazelnut', price: 30 },
  { id: 'cinnamon', name: 'Cinnamon', price: 30 },
  { id: 'vanilla', name: 'Vanilla', price: 30 },
  { id: 'salted-caramel', name: 'Salted Caramel', price: 30 },
  { id: 'irish', name: 'Irish', price: 30 },
]

const addOnVariants = baseItems
  .filter((item) => eligibleCoffeeIds.has(item.id))
  .flatMap((item) =>
    flavourAddOns.map((addOn) => ({
      ...item,
      id: `${item.id}-with-${addOn.id}`,
      name: `${item.name} (${addOn.name})`,
      price: item.price + addOn.price,
      baseId: item.id,
      addOnId: addOn.id,
      addOnName: addOn.name,
    })),
  )

const addOnIdsByBaseId = Object.fromEntries(
  baseItems
    .filter((item) => eligibleCoffeeIds.has(item.id))
    .map((item) => [item.id, addOnVariants.filter((variant) => variant.baseId === item.id).map((variant) => variant.id)]),
)

export const menuItems = baseItems.map((item) => ({
  ...item,
  ...(addOnIdsByBaseId[item.id] ? { addOnIds: addOnIdsByBaseId[item.id] } : {}),
}))

export const dishes = menuItems
export const trayCatalog = [...menuItems, ...addOnVariants]
export const menuItemById = Object.fromEntries(menuItems.map((item) => [item.id, item]))
export const trayItemById = Object.fromEntries(trayCatalog.map((item) => [item.id, item]))
export const formatINR = (amount) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount)

export const categoryNotes = {
  'Parathas — Thali Style': 'Thalis include complimentary Dal Makhani or Chole, with pickle, papad and curd.',
  'Flavour Add-ons': 'Flavour add-ons cost ₹30 each and are available with Frappuccino, Mocha Frappe, and Coffee & Espresso drinks.',
}

export const combos = [
  { id: 'quick-bite', name: 'Quick Bite', itemIds: ['awesamosa-awesome-samosa', 'eataly-classic-cold-coffee'], image: 'samosa' },
  { id: 'desi-comfort', name: 'Desi Comfort', itemIds: ['pavbhaji-amul-pav-bhaji', 'pavbhaji-lassi'], image: 'pav-bhaji' },
  { id: 'momo-mood', name: 'Momo Mood', itemIds: ['momo-fried-chicken', 'eataly-classic-cold-coffee'], image: 'momos' },
  { id: 'roll-refresh', name: 'Roll & Refresh', itemIds: ['rolls-chicken-tikka-kathi-roll', 'pavbhaji-mango-lassi'], image: 'kathi-roll' },
  { id: 'punjabi-feast', name: 'Punjabi Feast', itemIds: ['pavbhaji-chole-bhature', 'pavbhaji-mango-lassi'], image: 'food-fest' },
  { id: 'street-food-trio', name: 'Street Food Trio', itemIds: ['awesamosa-awesome-samosa', 'pavbhaji-amul-pav-bhaji', 'eataly-classic-cold-coffee'], image: 'paratha' },
]

export const reviews = [
  { reviewer: 'Srushti Tabhane', summary: 'Appreciated the variety of popular food brands under one roof and the availability of non-vegetarian samosas.' },
  { reviewer: 'Anna Shy', summary: 'Enjoyed the comfortable atmosphere, cleanliness, delicious food and attentive staff.' },
  { reviewer: 'Shabbir G', summary: 'Enjoyed having different food options in one place.' },
  { reviewer: 'Nilima Basu', summary: 'Enjoyed the Manchow soup, pav bhaji and fries.' },
  { reviewer: 'Nitin Budhadev', summary: 'Raised concerns about pricing and the counter-based ordering experience.' },
  { reviewer: 'Abhishek Choudhrie', summary: 'Raised concerns about serving times and consistency of food preparation.' },
]

export const gallery = [
  ['venue-interior', 'Interior dining space at EAT STREET by Heritage'],
  ['venue-exterior', 'The EAT STREET by Heritage entrance'],
  ['ambience', 'Food counters and shared dining at EAT STREET by Heritage'],
  ['venue-seating', 'Guests dining in the EAT STREET by Heritage seating area'],
]
