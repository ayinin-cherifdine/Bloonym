export interface Article {
  id: string;
  title: string;
  category: string;
  content: string;
  summary: string;
}

export interface Expert {
  id: string;
  name: string;
  domain: string;
  specialty: string;
  available: boolean;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  stock: number;
  variants?: ProductVariant[];
}

export interface ProductVariant {
  id: string;
  brand: string;
  type?: string;
  price: number;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface Order {
  id: string;
  items: { productId: string; quantity: number; name: string; price: number }[];
  total: number;
  code: string;
  distributor: string;
  date: string;
  used: boolean;
}

export const ARTICLES: Article[] = [
  {
    id: '1',
    title: 'Les Méthodes de Contraception',
    category: 'Contraception',
    summary: 'Guide complet sur les différentes méthodes contraceptives disponibles.',
    content: 'La contraception permet de prévenir une grossesse non désirée. Il existe plusieurs méthodes : le préservatif (masculin et féminin), la pilule contraceptive, le stérilet (DIU), l\'implant, le patch, l\'anneau vaginal, et les méthodes naturelles. Chaque méthode a ses avantages et inconvénients. Le préservatif est la seule méthode qui protège également contre les IST.'
  },
  {
    id: '2',
    title: 'La Pilule du Lendemain',
    category: 'Contraception',
    summary: 'Tout savoir sur la contraception d\'urgence.',
    content: 'La pilule du lendemain est une contraception d\'urgence à prendre après un rapport non protégé ou en cas d\'échec contraceptif. Elle doit être prise le plus tôt possible, idéalement dans les 24 heures, mais peut être efficace jusqu\'à 72 heures (voire 120 heures pour certaines). Elle ne remplace pas une contraception régulière et peut causer des effets secondaires temporaires comme des nausées.'
  },
  {
    id: '3',
    title: 'Les IST : Prévention et Dépistage',
    category: 'IST',
    summary: 'Comprendre les infections sexuellement transmissibles.',
    content: 'Les IST (Infections Sexuellement Transmissibles) se transmettent lors de rapports sexuels non protégés. Les plus courantes sont : chlamydia, gonorrhée, syphilis, herpès génital, VIH/SIDA, HPV. La prévention passe par l\'utilisation du préservatif. Le dépistage est important car beaucoup d\'IST sont asymptomatiques. Des tests réguliers sont recommandés en cas de partenaires multiples.'
  },
  {
    id: '4',
    title: 'Le Consentement',
    category: 'Relations',
    summary: 'L\'importance du consentement dans les relations.',
    content: 'Le consentement doit être libre, éclairé et enthousiaste. Il peut être retiré à tout moment. Un "oui" hésitant n\'est pas un consentement. L\'absence de "non" ne signifie pas "oui". Une personne sous l\'influence de drogues ou d\'alcool ne peut pas consentir. Le consentement à un acte ne signifie pas consentement à tous les actes.'
  },
  {
    id: '5',
    title: 'Première Fois : Ce qu\'il Faut Savoir',
    category: 'Relations',
    summary: 'Conseils pour une première expérience sexuelle.',
    content: 'La première fois doit être un choix personnel, sans pression. Il est normal d\'être nerveux. La communication avec son partenaire est essentielle. Utiliser un préservatif est indispensable. La douleur n\'est pas systématique si on prend son temps. Il n\'y a pas d\'âge "normal" pour la première fois. Le respect et le consentement mutuel sont primordiaux.'
  },
  {
    id: '6',
    title: 'Cycle Menstruel et Fertilité',
    category: 'Santé',
    summary: 'Comprendre le cycle menstruel féminin.',
    content: 'Le cycle menstruel dure en moyenne 28 jours mais peut varier. L\'ovulation se produit généralement au milieu du cycle. Les menstruations durent 3 à 7 jours. Des irrégularités sont normales, surtout à l\'adolescence. La fertilité est maximale pendant l\'ovulation. Il est possible de tomber enceinte même pendant les règles. Un cycle irrégulier ne signifie pas forcément un problème de santé.'
  }
];

export const EXPERTS: Expert[] = [
  { id: '1', name: 'Dr. Sophie Martin', domain: 'Sexologie', specialty: 'Relations et Intimité', available: true },
  { id: '2', name: 'Dr. Jean Dupont', domain: 'IST', specialty: 'Prévention et Dépistage', available: true },
  { id: '3', name: 'Dr. Marie Laurent', domain: 'Gynécologie', specialty: 'Santé Reproductive', available: true },
  { id: '4', name: 'Dr. Pierre Dubois', domain: 'Santé Mentale', specialty: 'Bien-être Émotionnel', available: false },
  { id: '5', name: 'Dr. Claire Bernard', domain: 'Contraception', specialty: 'Méthodes Contraceptives', available: true },
  { id: '6', name: 'Dr. Lucas Moreau', domain: 'Santé Mentale', specialty: 'Anxiété et Stress', available: true }
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Préservatifs',
    category: 'Protection',
    price: 8.99,
    description: 'Protection contre les IST et grossesses',
    stock: 50,
    variants: [
      { id: '1-1', brand: 'Durex', type: 'Masculin', price: 8.99 },
      { id: '1-2', brand: 'Durex', type: 'Féminin', price: 11.99 },
      { id: '1-3', brand: 'Trojan', type: 'Masculin', price: 9.99 },
      { id: '1-4', brand: 'Trojan', type: 'Féminin', price: 12.99 },
      { id: '1-5', brand: 'LifeStyles', type: 'Masculin', price: 8.49 },
      { id: '1-6', brand: 'LifeStyles', type: 'Féminin', price: 11.49 }
    ]
  },
  {
    id: '2',
    name: 'Kit de Dépistage IST',
    category: 'Dépistage',
    price: 29.99,
    description: 'Test complet à usage unique',
    stock: 30
  },
  {
    id: '3',
    name: 'Lubrifiant Intime',
    category: 'Bien-être',
    price: 9.99,
    description: 'À base d\'eau, compatible préservatif',
    stock: 40,
    variants: [
      { id: '3-1', brand: 'AstroGlide', type: '50ml', price: 9.99 },
      { id: '3-2', brand: 'AstroGlide', type: '150ml', price: 14.99 },
      { id: '3-3', brand: 'KY Jelly', type: '50ml', price: 8.99 },
      { id: '3-4', brand: 'KY Jelly', type: '150ml', price: 13.99 }
    ]
  },
  {
    id: '4',
    name: 'Test de Grossesse',
    category: 'Dépistage',
    price: 6.99,
    description: 'Résultat en 3 minutes',
    stock: 35
  }
];

export const DISTRIBUTORS = [
  { id: '1', name: 'Distributeur Centre-Ville', address: '15 Rue de la République', city: 'Paris 11e' },
  { id: '2', name: 'Distributeur Campus Nord', address: '8 Avenue des Étudiants', city: 'Lyon 7e' },
  { id: '3', name: 'Distributeur Gare Centrale', address: '3 Place de la Gare', city: 'Marseille 1er' },
  { id: '4', name: 'Distributeur Quartier Est', address: '22 Boulevard Gambetta', city: 'Toulouse 31000' }
];

export interface PartnerAd {
  id: string;
  name: string;
  image: string;
  link?: string;
}

export interface PrivateExpertAd {
  id: string;
  name: string;
  specialty: string;
  image: string;
  description: string;
}

export const PARTNER_ADS: PartnerAd[] = [
  {
    id: '1',
    name: 'Durex - Protection Fiable',
    image: 'https://images.pexels.com/photos/3852193/pexels-photo-3852193.jpeg?auto=compress&cs=tinysrgb&w=800',
    link: '#'
  },
  {
    id: '2',
    name: 'Trojan - Confiance Garantie',
    image: 'https://images.pexels.com/photos/4031867/pexels-photo-4031867.jpeg?auto=compress&cs=tinysrgb&w=800',
    link: '#'
  }
];

export const PRIVATE_EXPERT_ADS: PrivateExpertAd[] = [
  {
    id: '1',
    name: 'Dr. Amélie Rousseau',
    specialty: 'Consultation Privée - Sexologie',
    image: 'https://images.pexels.com/photos/3808050/pexels-photo-3808050.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Consultations individuelles approfondies'
  },
  {
    id: '2',
    name: 'Dr. Thomas Leclerc',
    specialty: 'Consultation Privée - Santé Reproductive',
    image: 'https://images.pexels.com/photos/8460506/pexels-photo-8460506.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Suivi personnalisé et conseils adaptés'
  }
];

export function getCurrentUser(): string | null {
  return localStorage.getItem('bloonym_user');
}

export function setCurrentUser(username: string): void {
  localStorage.setItem('bloonym_user', username);
}

export function logout(): void {
  localStorage.removeItem('bloonym_user');
}

export function getFavorites(username: string): string[] {
  const key = `bloonym_favorites_${username}`;
  const favorites = localStorage.getItem(key);
  return favorites ? JSON.parse(favorites) : [];
}

export function toggleFavorite(username: string, articleId: string): void {
  const favorites = getFavorites(username);
  const key = `bloonym_favorites_${username}`;

  if (favorites.includes(articleId)) {
    const updated = favorites.filter(id => id !== articleId);
    localStorage.setItem(key, JSON.stringify(updated));
  } else {
    favorites.push(articleId);
    localStorage.setItem(key, JSON.stringify(favorites));
  }
}

export function getCart(): CartItem[] {
  const cart = localStorage.getItem('bloonym_cart');
  return cart ? JSON.parse(cart) : [];
}

export function addToCart(productId: string): void {
  const cart = getCart();
  const existing = cart.find(item => item.productId === productId);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ productId, quantity: 1 });
  }

  localStorage.setItem('bloonym_cart', JSON.stringify(cart));
}

export function updateCartQuantity(productId: string, quantity: number): void {
  const cart = getCart();
  const item = cart.find(item => item.productId === productId);

  if (item) {
    item.quantity = quantity;
    localStorage.setItem('bloonym_cart', JSON.stringify(cart));
  }
}

export function removeFromCart(productId: string): void {
  const cart = getCart().filter(item => item.productId !== productId);
  localStorage.setItem('bloonym_cart', JSON.stringify(cart));
}

export function clearCart(): void {
  localStorage.removeItem('bloonym_cart');
}

export function saveOrder(order: Order): void {
  const orders = getOrders();
  orders.push(order);
  localStorage.setItem('bloonym_orders', JSON.stringify(orders));
}

export function getOrders(): Order[] {
  const orders = localStorage.getItem('bloonym_orders');
  return orders ? JSON.parse(orders) : [];
}

export function generateOrderCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 8; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}
