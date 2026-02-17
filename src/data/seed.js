const today = new Date()
const fmt = (d) => d.toISOString().split('T')[0]
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x }
const subDays = (d, n) => addDays(d, -n)

export const PLANS = [
  { id: 'basico', name: 'Básico', price: 8000 },
  { id: 'completo', name: 'Completo', price: 12000 },
  { id: 'premium', name: 'Premium', price: 18000 },
]

export const PAYMENT_METHODS = ['Efectivo', 'Transferencia', 'Tarjeta']

const member = (id, name, plan, expOffset) => ({
  id,
  name,
  plan,
  phone: `11 ${Math.floor(3000 + Math.random() * 6999)}-${Math.floor(1000 + Math.random() * 8999)}`,
  email: `${name.split(' ')[0].toLowerCase()}@gmail.com`,
  joinDate: fmt(subDays(today, 90 + Math.floor(Math.random() * 200))),
  expirationDate: fmt(addDays(today, expOffset)),
  createdAt: new Date().toISOString(),
})

export const SEED_MEMBERS = [
  member('m1',  'Lucas Fernández',   'premium',  12),
  member('m2',  'Valentina Ruiz',    'completo', 28),
  member('m3',  'Matías González',   'basico',   -5),
  member('m4',  'Camila Torres',     'premium',  3),
  member('m5',  'Ezequiel López',    'completo', -12),
  member('m6',  'Lucía Martínez',    'basico',   18),
  member('m7',  'Nicolás Sánchez',   'premium',  22),
  member('m8',  'Florencia Díaz',    'completo', -2),
  member('m9',  'Agustín Romero',    'basico',   -18),
  member('m10', 'Pilar Álvarez',     'premium',  7),
  member('m11', 'Tomás Herrera',     'completo', 14),
  member('m12', 'Julieta Castro',    'basico',   -30),
  member('m13', 'Facundo Morales',   'premium',  1),
  member('m14', 'Sofía Gómez',       'completo', 25),
  member('m15', 'Rodrigo Vargas',    'basico',   -8),
]

const payment = (id, memberId, method, amount, daysAgo, note = '') => ({
  id,
  memberId,
  method,
  amount,
  date: fmt(subDays(today, daysAgo)),
  note,
  createdAt: subDays(today, daysAgo).toISOString(),
})

export const SEED_PAYMENTS = [
  // Today
  payment('p1',  'm1',  'Efectivo',      18000, 0, 'Renovación mensual'),
  payment('p2',  'm2',  'Transferencia', 12000, 0),
  payment('p3',  'm4',  'Efectivo',      18000, 0, 'Pago en recepción'),
  payment('p4',  'm6',  'Tarjeta',        8000, 0),

  // This week
  payment('p5',  'm7',  'Transferencia', 18000, 2),
  payment('p6',  'm10', 'Efectivo',      18000, 3),
  payment('p7',  'm11', 'Transferencia', 12000, 4),
  payment('p8',  'm13', 'Efectivo',      18000, 5),
  payment('p9',  'm14', 'Tarjeta',       12000, 6),

  // Earlier this month
  payment('p10', 'm2',  'Efectivo',      12000, 10),
  payment('p11', 'm6',  'Transferencia',  8000, 15),
  payment('p12', 'm7',  'Efectivo',      18000, 18),
  payment('p13', 'm1',  'Transferencia', 18000, 20),
  payment('p14', 'm4',  'Tarjeta',       18000, 22),
  payment('p15', 'm14', 'Efectivo',      12000, 25),
]

export const SEED_CLOSED_BOXES = []
