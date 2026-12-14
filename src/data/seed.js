import { uid } from '../utils/storage'

export const RESTAURANT = {
  name: 'The Food House',
  tagline: 'Good Food, Good Mood',
  location: 'My Town',
  currency: 'INR',
  currencySymbol: '₹',
  phone: '+91 98765 43210',
  address: 'Main Market Road, My Town',
  logo: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=200&h=200&fit=crop&auto=format&q=70',
  cover: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&h=700&fit=crop&auto=format&q=75',
}

export function buildSeed() {
  const categories = [
    { id: 'cat_starters', name: 'Starters', icon: 'Flame', sort: 1 },
    { id: 'cat_main', name: 'Main Course', icon: 'UtensilsCrossed', sort: 2 },
    { id: 'cat_biryani', name: 'Biryani', icon: 'CookingPot', sort: 3 },
    { id: 'cat_fast', name: 'Fast Food', icon: 'Sandwich', sort: 4 },
    { id: 'cat_bev', name: 'Beverages', icon: 'CupSoda', sort: 5 },
    { id: 'cat_dessert', name: 'Desserts', icon: 'IceCream', sort: 6 },
  ]

  const menu = [
    { id: uid('m'), name: 'Paneer Tikka', description: 'Smoky tandoori cottage cheese with mint chutney.', price: 220, categoryId: 'cat_starters', veg: true, available: true, image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=800&h=600&fit=crop&auto=format&q=70', bestseller: true },
    { id: uid('m'), name: 'Veg Manchurian', description: 'Crispy veggie balls tossed in spicy Indo-Chinese sauce.', price: 180, categoryId: 'cat_starters', veg: true, available: true, image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=800&h=600&fit=crop&auto=format&q=70', bestseller: false },
    { id: uid('m'), name: 'Chicken 65', description: 'Crispy, spicy South Indian fried chicken bites.', price: 260, categoryId: 'cat_starters', veg: false, available: true, image: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?w=800&h=600&fit=crop&auto=format&q=70', bestseller: true },
    { id: uid('m'), name: 'Butter Chicken', description: 'Tender chicken in rich, creamy tomato-butter gravy.', price: 320, categoryId: 'cat_main', veg: false, available: true, image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800&h=600&fit=crop&auto=format&q=70', bestseller: true },
    { id: uid('m'), name: 'Paneer Butter Masala', description: 'Soft paneer cubes in silky, buttery tomato gravy.', price: 280, categoryId: 'cat_main', veg: true, available: true, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=800&h=600&fit=crop&auto=format&q=70', bestseller: false },
    { id: uid('m'), name: 'Dal Tadka', description: 'Yellow lentils tempered with ghee, garlic and cumin.', price: 160, categoryId: 'cat_main', veg: true, available: true, image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&h=600&fit=crop&auto=format&q=70', bestseller: false },
    { id: uid('m'), name: 'Chicken Biryani', description: 'Aromatic basmati rice layered with spiced chicken.', price: 290, categoryId: 'cat_biryani', veg: false, available: true, image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&h=600&fit=crop&auto=format&q=70', bestseller: true },
    { id: uid('m'), name: 'Veg Biryani', description: 'Fragrant basmati rice with mixed vegetables and raita.', price: 220, categoryId: 'cat_biryani', veg: true, available: true, image: 'https://images.unsplash.com/photo-1645177628172-a94c30a5e082?w=800&h=600&fit=crop&auto=format&q=70', bestseller: false },
    { id: uid('m'), name: 'Mutton Biryani', description: 'Slow-cooked mutton with saffron basmati rice.', price: 360, categoryId: 'cat_biryani', veg: false, available: true, image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=800&h=600&fit=crop&auto=format&q=70', bestseller: false },
    { id: uid('m'), name: 'Margherita Pizza', description: 'Classic pizza with mozzarella, basil and tomato sauce.', price: 250, categoryId: 'cat_fast', veg: true, available: true, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&h=600&fit=crop&auto=format&q=70', bestseller: false },
    { id: uid('m'), name: 'Veg Burger', description: 'Crispy patty, fresh veggies and house sauce in a bun.', price: 140, categoryId: 'cat_fast', veg: true, available: true, image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=800&h=600&fit=crop&auto=format&q=70', bestseller: false },
    { id: uid('m'), name: 'French Fries', description: 'Golden, crispy fries with peri-peri seasoning.', price: 120, categoryId: 'cat_fast', veg: true, available: true, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800&h=600&fit=crop&auto=format&q=70', bestseller: false },
    { id: uid('m'), name: 'Masala Chai', description: 'Hot Indian spiced tea brewed with ginger and cardamom.', price: 40, categoryId: 'cat_bev', veg: true, available: true, image: 'https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?w=800&h=600&fit=crop&auto=format&q=70', bestseller: false },
    { id: uid('m'), name: 'Cold Coffee', description: 'Chilled creamy coffee blended with ice cream.', price: 120, categoryId: 'cat_bev', veg: true, available: true, image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&h=600&fit=crop&auto=format&q=70', bestseller: true },
    { id: uid('m'), name: 'Fresh Lime Soda', description: 'Refreshing sweet or salted lime soda, served chilled.', price: 80, categoryId: 'cat_bev', veg: true, available: true, image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=800&h=600&fit=crop&auto=format&q=70', bestseller: false },
    { id: uid('m'), name: 'Gulab Jamun', description: 'Soft milk dumplings soaked in warm saffron syrup (2 pcs).', price: 90, categoryId: 'cat_dessert', veg: true, available: true, image: 'https://images.unsplash.com/photo-1666190094762-2e8e5e6e8e2e?w=800&h=600&fit=crop&auto=format&q=70', bestseller: true },
  ]

  // fix gulab jamun image to a reliable one
  const gj = menu.find(m => m.name === 'Gulab Jamun')
  if (gj) gj.image = 'https://images.unsplash.com/photo-1605197584547-71c22f96a2b9?w=800&h=600&fit=crop&auto=format&q=70'

  const tables = [
    { id: 't1', name: 'Table 1', seats: 2, active: true },
    { id: 't2', name: 'Table 2', seats: 4, active: true },
    { id: 't3', name: 'Table 3', seats: 4, active: true },
    { id: 't4', name: 'Table 4', seats: 6, active: true },
    { id: 't5', name: 'Table 5', seats: 2, active: true },
  ]

  const now = Date.now()
  const ago = (min) => new Date(now - min * 60000).toISOString()
  // pick some item refs
  const byName = (n) => menu.find(m => m.name === n)
  const line = (name, qty) => {
    const it = byName(name)
    return { id: it.id, name: it.name, price: it.price, qty, veg: it.veg, image: it.image }
  }
  const calc = (items) => items.reduce((s, i) => s + i.price * i.qty, 0)

  const orders = [
    { id: uid('ord'), code: 'TB-1041', tableId: 't2', tableName: 'Table 2', customerName: 'Rahul', items: [line('Chicken Biryani', 2), line('Cold Coffee', 2)], total: calc([line('Chicken Biryani',2), line('Cold Coffee',2)]), status: 'completed', note: '', createdAt: ago(55), updatedAt: ago(10) },
    { id: uid('ord'), code: 'TB-1042', tableId: 't1', tableName: 'Table 1', customerName: 'Priya', items: [line('Paneer Tikka', 1), line('Masala Chai', 2)], total: calc([line('Paneer Tikka',1), line('Masala Chai',2)]), status: 'preparing', note: 'Less spicy please', createdAt: ago(18), updatedAt: ago(12) },
    { id: uid('ord'), code: 'TB-1043', tableId: 't4', tableName: 'Table 4', customerName: 'Amit', items: [line('Butter Chicken', 1), line('Veg Biryani', 1), line('Gulab Jamun', 2)], total: calc([line('Butter Chicken',1), line('Veg Biryani',1), line('Gulab Jamun',2)]), status: 'new', note: '', createdAt: ago(5), updatedAt: ago(5) },
  ]

  const settings = {
    restaurant: RESTAURANT,
    demoNote: 'This is a demo. Orders are saved in this browser only (LocalStorage) and do not sync across devices.',
  }

  return { categories, menu, tables, orders, settings }
}
