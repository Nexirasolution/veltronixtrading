// Creates the admin user, starter categories and sample products (from the Elitech brochure).
// Safe to re-run: existing records (matched by email / slug) are left untouched.
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const { MONGODB_URI, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
if (!MONGODB_URI || !ADMIN_EMAIL || !ADMIN_PASSWORD) { console.error('Set MONGODB_URI, ADMIN_EMAIL and ADMIN_PASSWORD in .env.local first.'); process.exit(1); }

await mongoose.connect(MONGODB_URI);
const db = mongoose.connection.db;
const now = new Date();
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const kv = (o) => Object.entries(o).map(([key, value]) => ({ key, value }));

// ---- admin ----
const email = ADMIN_EMAIL.toLowerCase().trim();
if (!(await db.collection('admins').findOne({ email }))) {
  await db.collection('admins').insertOne({ email, password: await bcrypt.hash(ADMIN_PASSWORD, 12), createdAt: now, updatedAt: now });
  console.log('✔ Admin created:', email);
} else console.log('• Admin already exists:', email);

// ---- categories ----
const catDefs = ['Single Use Data Loggers', 'Reusable Data Loggers', 'Real Time Data Loggers', 'Digital Thermometers', 'Thermo-Hygrometers', 'Infrared Thermometers', 'Pressure Instruments', 'Weighing Scales'];
const cat = {};
for (const [i, name] of catDefs.entries()) {
  const s = slug(name);
  const r = await db.collection('categories').findOneAndUpdate({ slug: s }, { $setOnInsert: { name, slug: s, description: '', image: '', order: i, createdAt: now, updatedAt: now } }, { upsert: true, returnDocument: 'after' });
  cat[name] = (r.value || r)._id;
}

// ---- products (specs from the Elitech brochure) ----
const products = [
  { name: 'RC 17 Series Single Use Data Logger', modelNo: 'RC 17 / RC 17N / RC 17R', c: 'Single Use Data Loggers', featured: true,
    short: 'Compact disposable USB temperature logger with IP67 protection, 16,000 readings and automatic PDF reports.',
    desc: 'RC 17 is a compact and portable disposable recorder with a built-in temperature sensor and USB A interface. It generates or exports PDF reports through the ElitechLog software and is widely used in the storage and transportation of food and drugs.',
    features: ['IP67 dust and water resistance', 'Up to 180 days of continuous logging', 'Automatic PDF report generation', 'Standard, NFC-enabled and foam-encased models'],
    models: [['RC 17', 'Standard model, USB port, CR2450 battery'], ['RC 17N', 'NFC-enabled, USB port + NFC'], ['RC 17R', 'Foam-encased, CR2032 battery, 18 months shelf life']],
    specs: { 'Temperature range': '-30°C ~ 70°C', 'Accuracy': '±0.5°C (-40°C ~ 85°C); ±1°C (others)', 'Resolution': '0.1°C', 'Memory capacity': '16,000 readings', 'Data interface': 'USB A', 'Battery life': '180 days (18 min interval)', 'Protection class': 'IP67', 'Software': 'ElitechLog' } },
  { name: 'LogEt 1 Series Single Use Data Logger', modelNo: 'LogEt 1 / LogEt 1 TH', c: 'Single Use Data Loggers', featured: true,
    short: 'Flagship disposable USB logger with LCD display, optional humidity sensing and 180-day battery life.',
    desc: 'LogEt 1 is a small and portable disposable recorder with a built-in temperature sensor, LCD screen and USB A interface. PDF reports can be generated automatically through the data center software.',
    features: ['Protection level up to IP67', 'Low-power design, 180-day record cycle', 'Automatic PDF reports', 'Manual special-event tagging'],
    models: [['LogEt 1', 'Built-in temperature sensor, IP67'], ['LogEt 1 TH', 'Built-in temperature and humidity, IP65']],
    specs: { 'Temperature range': '-30°C ~ 70°C', 'Temperature accuracy': '±0.5°C (-40°C ~ 85°C); ±1°C (others)', 'Humidity range (TH)': '0% ~ 100% RH', 'Humidity accuracy (TH)': '±3% RH (20~80% RH); ±5% RH (others)', 'Memory capacity': '16,000 readings', 'Battery': 'CR2450, 180 days (12 min interval)', 'Dimensions': '97×53×8 mm', 'Weight': '65 g' } },
  { name: 'LogEt 6 Dry Ice Data Logger', modelNo: 'LogEt 6 PT', c: 'Single Use Data Loggers',
    short: 'Probe-less disposable logger designed for ultra-low temperatures down to -85°C.',
    desc: 'LogEt 6 is equipped with an ultra-low temperature sensor as standard so the entire unit can record directly in a dry-ice environment. Supports PDF reports and shadow data.',
    features: ['Built-in ultra-low temperature sensor', 'Protection class IP65', 'Up to 30 days battery life in dry ice', 'Automatic secure PDF reports'],
    models: [['LogEt 6 PT', 'Internal temperature sensor']],
    specs: { 'Temperature range': '-85°C ~ 50°C', 'Accuracy': '±0.5°C (-40°C ~ 85°C); ±1°C (other)', 'Memory capacity': '16,000 readings', 'Battery': 'LS14250 lithium', 'Battery life': '30 days (5 min interval)', 'Dimensions': '100×46×19 mm', 'Weight': '60 g' } },
  { name: 'Tiny USB Ultra-compact Data Logger', modelNo: 'Tiny USB', c: 'Single Use Data Loggers',
    short: 'Ultra-small, ultra-light disposable USB logger with IP67 protection and 90-day battery life.',
    desc: 'Tiny USB is an ultra-small, portable one-time recorder with a built-in temperature sensor and USB A interface. Suitable for refrigerated boxes, trucks and containers.',
    features: ['Ultra-small, ultra-light and thin', 'Protection level up to IP67', '90-day long cycle record'],
    models: [['Tiny USB', 'Built-in temperature']],
    specs: { 'Temperature range': '-30°C ~ 70°C', 'Accuracy': '±0.5°C (-40°C ~ 85°C); ±1°C (others)', 'Memory capacity': '10,000 readings', 'Battery': 'CR2032', 'Battery life': '90 days (15 min interval)', 'Dimensions': '48×32×9 mm', 'Weight': '9.6 g' } },
  { name: 'RC 4Pro Reusable USB Data Logger', modelNo: 'RC 4 Pro / RC 4H Pro', c: 'Reusable Data Loggers', featured: true,
    short: 'Reusable Type-C logger with internal/external probe, 64,000 readings and GxP-compliant reports.',
    desc: 'RC 4Pro is a compact repeat-use data logger with an internal and external temperature sensor and a 2.5 mm interface for an external probe. Reports export as PDF/CSV. Suited to cold boxes, refrigerated vehicles, cold rooms and laboratories.',
    features: ['Complies with GxP requirements', 'Internal or external probe monitoring', '180-day long-term recording', 'PDF / CSV reports exported automatically'],
    models: [['RC 4 Pro', 'Internal + external temperature'], ['RC 4H Pro', 'Built-in temperature & humidity + external temperature']],
    specs: { 'Temperature range': 'Internal -30°C ~ 70°C; External -40°C ~ 85°C', 'Accuracy': '±0.5°C (-40°C ~ 85°C); ±1°C (other)', 'Humidity (4H Pro)': '0% ~ 100% RH, ±5% RH', 'Memory capacity': '64,000 readings', 'Data interface': 'Type-C', 'Battery': 'CR2450, 180 days (18 min interval)', 'Dimensions': '91.5×48×20 mm', 'Weight': '51.2 g' } },
  { name: 'Tlog 100 High-precision Reusable Data Logger', modelNo: 'Tlog 100 / Tlog B100', c: 'Reusable Data Loggers', featured: true,
    short: 'High-accuracy reusable logger with LCD, IP65 sealing and internal, external and ultra-low probe options.',
    desc: 'Tlog 100 offers high measurement accuracy and good sealing performance with an LCD screen and anti-accidental-touch buttons. Available in USB and Bluetooth versions with built-in, external and ultra-low temperature probes.',
    features: ['Sensirion SHT31 high-precision sensor', 'Nano-scale PTFE sensor protection', 'Button groove design prevents misoperation', 'USB, Bluetooth, dry-ice and liquid-nitrogen versions'],
    models: [['Tlog 100 T / E / H / EH', 'Built-in or external temperature, temperature & humidity'], ['Tlog 100 EC / EL', 'Ultra-low temperature probes (-100°C ~ 150°C / -200°C ~ 150°C)']],
    specs: { 'Temperature range': '-40°C ~ 85°C (standard)', 'Humidity accuracy': '±3% RH (25°C, 20~80% RH); ±5% RH (others)', 'Memory capacity': '32,000 readings', 'Battery': 'CR2450, 180 days (10 min interval)', 'Protection class': 'IP65', 'Dimensions': '115.5×47×16.2 mm', 'Weight': '70 g' } },
  { name: 'GSP 6Pro Magnetic Refrigerator Data Logger', modelNo: 'GSP 6Pro', c: 'Reusable Data Loggers',
    short: 'Bluetooth magnetic-back logger for refrigerators and cold rooms with 100,000-point memory.',
    desc: 'GSP 6Pro is a multi-use Bluetooth data logger with a main unit and probe. The magnetic back sticks to refrigerator shelves. Sound and light alarm, shadow data and up to 2 years of battery life.',
    features: ['Bluetooth app control, export and printing', 'Dual-channel temperature and humidity combinations', 'Battery or Type-C power supply', 'Sound and light alarm with shorter interval on over-limit'],
    models: [['THE', 'External temperature & humidity'], ['TE + THE', 'Dual-channel combinations'], ['GLE / GTDE', 'Single / double gel bottle probes'], ['TLE', 'External ultra-low temperature']],
    specs: { 'Temperature range': 'External -40°C ~ 85°C (TLE: -196°C ~ 150°C)', 'Memory capacity': '100,000 readings', 'Protection class': 'IP64', 'Communication': 'Type-C / Bluetooth', 'Dimensions': '118.8×64.6×19.6 mm', 'Weight': '170.6 g' } },
  { name: 'Glog 5 Real Time Data Logger (4G)', modelNo: 'Glog 5', c: 'Real Time Data Loggers',
    short: 'Disposable 4G real-time logger with GPS/LBS location for global cold chain shipments.',
    desc: 'Glog 5 is a disposable real-time recorder with global 4G communication. View temperature and location data in real time on the Elitech iCold platform. Supports flight mode, electronic fence and automatic PDF reports.',
    features: ['Multi-source sensing: temperature, humidity, light, vibration, position, CO₂', '24-hour remote data viewing', 'Flight mode / electronic fence', 'Shadow data protects data integrity'],
    models: [['T', 'Built-in temperature'], ['TH', 'Built-in temperature & humidity'], ['CO₂', 'External CO₂ + T&H probe'], ['TLE', 'External ultra-low temperature']],
    specs: { 'Temperature range': '-30°C ~ 70°C', 'Memory capacity': '32,000 readings', 'Battery life': '30 / 60 / 90 / 120 days', 'Communication': 'Type-C, 4G', 'Location': 'LBS / GPS', 'Protection class': 'IP65', 'Dimensions': '103×61.3×30 mm', 'Weight': '135 g' } },
];

let added = 0;
for (const [i, p] of products.entries()) {
  const s = slug(p.name);
  const r = await db.collection('products').updateOne({ slug: s }, { $setOnInsert: {
    name: p.name, slug: s, category: cat[p.c], brand: 'Elitech', modelNo: p.modelNo, shortDescription: p.short, description: p.desc,
    images: [], features: p.features, models: p.models.map(([name, details]) => ({ name, details })), specifications: kv(p.specs),
    brochureUrl: '', featured: !!p.featured, published: true, order: i, createdAt: now, updatedAt: now } }, { upsert: true });
  if (r.upsertedCount) added++;
}
console.log(`✔ Categories ready, ${added} sample product(s) added. Upload product images from the admin panel.`);
await mongoose.disconnect();
