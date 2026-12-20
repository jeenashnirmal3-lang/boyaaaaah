import qr1 from '../assets/qr1.jpg';
import qr2 from '../assets/qr2.jpg';
import qr3 from '../assets/qr3.jpg';
import qr4 from '../assets/qr4.jpg';

export type Category = 'all' | 'diamonds' | 'evo' | 'emotes' | 'passes';

export interface StoreItem {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<Category, 'all'>;
  categoryLabel: string;
  price: number;
  originalPrice: number;
  image: string;
  tag?: string;
}

export interface QrAsset {
  id: string;
  label: string;
  upiId: string;
  image: string;
}

export interface PlayerProfile {
  uid: string;
  name: string;
  level: number;
  region: string;
}

export interface OrderDetails {
  orderId: string;
  item: StoreItem;
  player: PlayerProfile;
  qr: QrAsset;
  completedAt: string;
}

export const STORE_ITEMS: StoreItem[] = [
  // Cheap Diamonds (starts at 1,000 Diamonds for ₹99)
  {
    id: 'dm-1000',
    name: '1,000 Diamonds',
    subtitle: 'Instant UID Top-Up · +100 Bonus',
    category: 'diamonds',
    categoryLabel: 'Diamonds',
    price: 102,
    originalPrice: 800,
    image: '/assets/items/1000_diamonds.jpg',
    tag: 'Most Popular',
  },
  {
    id: 'dm-2500',
    name: '2,500 Diamonds',
    subtitle: 'Instant UID Top-Up · +250 Bonus',
    category: 'diamonds',
    categoryLabel: 'Diamonds',
    price: 202,
    originalPrice: 1900,
    image: '/assets/items/2500_diamonds.jpg',
    tag: 'Best Value',
  },
  {
    id: 'dm-5600',
    name: '5,600 Diamonds',
    subtitle: 'Squad Event Pack · +560 Bonus',
    category: 'diamonds',
    categoryLabel: 'Diamonds',
    price: 402,
    originalPrice: 4000,
    image: '/assets/items/5600_diamonds.jpg',
  },
  {
    id: 'dm-10000',
    name: '10,000 Diamonds',
    subtitle: 'Mega Vault Pack · +1,000 Bonus',
    category: 'diamonds',
    categoryLabel: 'Diamonds',
    price: 702,
    originalPrice: 7500,
    image: '/assets/items/10000_diamonds.jpg',
  },

  // Evo Guns
  {
    id: 'evo-ak47',
    name: 'AK47 Evo Max',
    subtitle: 'Blue Flame Draco · Lv.7 Max Unlock',
    category: 'evo',
    categoryLabel: 'Evo Guns',
    price: 152,
    originalPrice: 699,
    image: '/assets/items/ak47_evo_max.jpg',
    tag: 'Evo Max',
  },
  {
    id: 'evo-mp40',
    name: 'MP40 Predatory Cobra',
    subtitle: 'Evo SMG Skin + Elimination Effect',
    category: 'evo',
    categoryLabel: 'Evo Guns',
    price: 182,
    originalPrice: 749,
    image: '/assets/items/mp40_predatory_cobra.jpg',
  },
  {
    id: 'evo-m1014',
    name: 'M1014 Green Flame Draco',
    subtitle: 'Evo Shotgun Unlock Pack',
    category: 'evo',
    categoryLabel: 'Evo Guns',
    price: 142,
    originalPrice: 620,
    image: '/assets/items/m1014_green_flame_draco.jpg',
  },
  {
    id: 'evo-scar',
    name: 'SCAR Megalodon Alpha',
    subtitle: 'Evo Rifle + Hit Marker Effect',
    category: 'evo',
    categoryLabel: 'Evo Guns',
    price: 162,
    originalPrice: 650,
    image: '/assets/items/scar_megalodon_alpha.jpg',
  },

  // Rare Free Fire Emotes (all ₹99)
  {
    id: 'em-lol',
    name: 'LOL',
    subtitle: 'Classic Squad Laugh Taunt Emote',
    category: 'emotes',
    categoryLabel: 'Rare Emotes',
    price: 102,
    originalPrice: 299,
    image: '/assets/items/lol_emote.jpg',
    tag: 'Fan Favorite',
  },
  {
    id: 'em-ffwc-throne',
    name: 'FFWC Throne',
    subtitle: '2019 World Cup Golden Throne Emote',
    category: 'emotes',
    categoryLabel: 'Rare Emotes',
    price: 102,
    originalPrice: 499,
    image: '/assets/items/ffwc_throne.jpg',
    tag: 'Ultra Rare',
  },
  {
    id: 'em-pirates-flag',
    name: "Pirate's Flag",
    subtitle: '2019 Pirate Top-Up Legendary Emote',
    category: 'emotes',
    categoryLabel: 'Rare Emotes',
    price: 102,
    originalPrice: 449,
    image: '/assets/items/pirates_flag.jpg',
    tag: 'OG Rare',
  },
  {
    id: 'em-tea-time',
    name: 'Tea Time',
    subtitle: 'Neon Chair & Tea Lobby Flex Emote',
    category: 'emotes',
    categoryLabel: 'Rare Emotes',
    price: 102,
    originalPrice: 399,
    image: '/assets/items/tea_time.jpg',
    tag: 'Rare',
  },
  {
    id: 'em-flowers-of-love',
    name: 'Flowers of Love',
    subtitle: '2019 Valentine Rose Proposal Emote',
    category: 'emotes',
    categoryLabel: 'Rare Emotes',
    price: 102,
    originalPrice: 399,
    image: '/assets/items/flowers_of_love.jpg',
    tag: '2019 OG',
  },
  {
    id: 'em-eat-my-dust',
    name: 'Eat My Dust',
    subtitle: 'Legendary Sports Car Entry Emote',
    category: 'emotes',
    categoryLabel: 'Rare Emotes',
    price: 102,
    originalPrice: 499,
    image: '/assets/items/eat_my_dust.jpg',
    tag: 'Legendary',
  },
  {
    id: 'em-doggie',
    name: 'Doggie',
    subtitle: 'Shiba Pet Celebration Dance Emote',
    category: 'emotes',
    categoryLabel: 'Rare Emotes',
    price: 102,
    originalPrice: 349,
    image: '/assets/items/doggie.jpg',
    tag: 'Rare',
  },

  // Memberships (Monthly & Yearly)
  {
    id: 'mem-monthly',
    name: 'Monthly Membership',
    subtitle: '2,600 Total Diamonds Over 30 Days',
    category: 'passes',
    categoryLabel: 'Membership',
    price: 152,
    originalPrice: 799,
    image: '/assets/items/monthly_membership.jpg',
    tag: '30 Days',
  },
  {
    id: 'mem-yearly',
    name: 'Yearly Membership',
    subtitle: '32,000 Total Diamonds Over 365 Days',
    category: 'passes',
    categoryLabel: 'Membership',
    price: 402,
    originalPrice: 4999,
    image: '/assets/items/yearly_membership.jpg',
    tag: '365 Days VIP',
  },
];

// Random QR pool from src/assets/qr1.jpg .. qr4.jpg
export const QR_CODES: QrAsset[] = [
  { id: 'qr1', label: 'QR #1', upiId: 'jeenash@ptyes', image: qr1 },
  { id: 'qr2', label: 'QR #2', upiId: 'jeenash@ptyes', image: qr2 },
  { id: 'qr3', label: 'QR #3', upiId: 'jeenash@ptyes', image: qr3 },
  { id: 'qr4', label: 'QR #4', upiId: 'jeenash@ptyes', image: qr4 },
];

export function getRandomQrCode(): QrAsset {
  const index = Math.floor(Math.random() * QR_CODES.length);
  return QR_CODES[index];
}

// Known sample Free Fire UIDs + deterministic FF IGN lookup for any valid 8-12 digit UID
const KNOWN_PLAYERS: Record<string, { name: string; level: number }> = {
  '1648293041': { name: 'IND_RAISTAR', level: 76 },
  '2039481726': { name: 'AJJU_BHAI94', level: 82 },
  '3847291045': { name: 'SHADOW_FF', level: 68 },
  '123456789': { name: 'GYAN_GAMING', level: 74 },
  '987654321': { name: 'DESI_GAMER', level: 71 },
  '1122334455': { name: 'TOXIC_KING', level: 65 },
};

const NAME_PREFIXES = ['IND', 'FF', 'PRO', 'DARK', 'VIP', 'ROYAL', 'ALPHA', 'APEX'];
const NAME_CORES = ['RAIDER', 'SNIPER', 'SHADOW', 'VIPER', 'HUNTER', 'PHANTOM', 'STRIKER', 'BLAZE'];

export function lookupFreeFireUid(uid: string): PlayerProfile {
  const cleanUid = uid.trim();
  if (KNOWN_PLAYERS[cleanUid]) {
    return {
      uid: cleanUid,
      name: KNOWN_PLAYERS[cleanUid].name,
      level: KNOWN_PLAYERS[cleanUid].level,
      region: 'India (IND)',
    };
  }

  let hash = 0;
  for (let i = 0; i < cleanUid.length; i++) {
    hash = (hash * 31 + cleanUid.charCodeAt(i)) >>> 0;
  }

  const prefix = NAME_PREFIXES[hash % NAME_PREFIXES.length];
  const core = NAME_CORES[(hash >> 3) % NAME_CORES.length];
  const suffix = cleanUid.slice(-2);
  const level = 48 + (hash % 36);

  return {
    uid: cleanUid,
    name: `${prefix}_${core}${suffix}`,
    level,
    region: 'India (IND)',
  };
}