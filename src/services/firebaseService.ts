import { initializeApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  getDocs,
  getDoc,
  getDocFromServer,
  doc,
  setDoc,
  deleteDoc,
  query,
  orderBy,
  limit,
} from 'firebase/firestore';
import firebaseConfigData from '../../firebase-applet-config.json';
import { BrokerConfig, Property, Development, LandingPage, Lead } from '../types';

let db: ReturnType<typeof getFirestore> | null = null;
try {
  const app = initializeApp(firebaseConfigData);
  const databaseId = firebaseConfigData.firestoreDatabaseId;
  db = databaseId ? getFirestore(app, databaseId) : getFirestore(app);
} catch (e) {
  console.warn('Firebase init warning:', e);
}

export async function testFirestoreConnection(): Promise<void> {
  if (!db) return;
  try {
    await withTimeout(getDocFromServer(doc(db, 'test', 'connection')), 1500);
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.warn('Firestore offline mode active, using local state fallback.');
    }
  }
}

void testFirestoreConnection();

export { db };

export const DEFAULT_BROKER_PHOTO =
  'https://i.postimg.cc/PrHHbJTT/Retrato-profissional-no-escritorio-imobiliario-(2).png';

export const GENERATED_PROPERTY_PHOTOS = {
  skyline: '/src/assets/images/maringa_hero_skyline_1798545840280.jpg',
  exterior: '/src/assets/images/maringa_luxury_house_ext_1798545840958.jpg',
  living: '/src/assets/images/maringa_modern_living_1798545841151.jpg',
  terrace: '/src/assets/images/maringa_penthouse_terrace_1798545842909.jpg',
  pool: '/src/assets/images/maringa_condo_pool_1798545842048.jpg',
  portrait: DEFAULT_BROKER_PHOTO,
};

export const INSTAGRAM_PROFILE = {
  handle: '@leonardoroncolato.corretor',
  url: 'https://www.instagram.com/leonardoroncolato.corretor/',
  threadsUrl: 'https://www.threads.net/@leonardoroncolato.corretor',
  facebookLabel: 'Leonardo Roncolatto',
  facebookUrl: 'https://www.facebook.com/search/top?q=Leonardo%20Roncolatto%20Maringa',
  displayName: 'Leonardo Roncolato | Vendas de Imóveis Maringá',
  category: 'Serviço imobiliário',
  postsCount: 183,
  followersCount: 619,
  followingCount: 727,
  whatsappRaw: '44988680676',
  highlights: [
    {
      id: 'consultoria',
      label: 'Consultoria',
      title: 'Consultoria Imobiliária',
      description: 'Análise técnica de compra, venda, financiamento e documentação para adquirir seu imóvel com total segurança em Maringá e região.',
      image: GENERATED_PROPERTY_PHOTOS.skyline,
    },
    {
      id: 'lr',
      label: 'L.R',
      title: 'Bastidores & Café com o Corretor',
      description: 'A rotina real no mercado imobiliário maringaense, análises de IPTU, tendências de valorização e dicas diretas para compradores.',
      image: GENERATED_PROPERTY_PHOTOS.portrait,
    },
    {
      id: 'imoveis',
      label: 'Imóveis Disp.',
      title: 'Imóveis Disponíveis',
      description: 'Seleção atualizada de residências em condomínio, apartamentos de alto padrão, terrenos e oportunidades de investimento.',
      image: GENERATED_PROPERTY_PHOTOS.exterior,
    },
    {
      id: 'resultados',
      label: 'Resultados',
      title: 'Chaves Entregues & Resultados',
      description: 'Histórias reais de famílias e investidores que realizaram negócios transparentes e seguros com assessoria ponta a ponta.',
      image: GENERATED_PROPERTY_PHOTOS.pool,
    },
  ],
};

// Default Broker Configuration strictly aligned with @leonardoroncolato.corretor
export const DEFAULT_CONFIG: BrokerConfig = {
  name: 'Leonardo Roncolato',
  commercialName: 'Leonardo Roncolato | Vendas de Imóveis Maringá',
  creci: 'CRECI F-57139',
  experience: 'Venda de imóveis e investimentos seguros em Maringá-PR e região',
  bio: 'Especialista na venda de imóveis em Maringá-PR e Sarandi, ajudo famílias e investidores a adquirirem seu próximo patrimônio com clareza, segurança documental e atendimento próximo de verdade. Do primeiro café à entrega das chaves, cada negócio é conduzido com transparência, estratégia e foco total nos seus resultados.',
  phone: '(44) 98868-0676',
  whatsappConfirmed: true,
  email: 'contato@leonardoroncolato.com.br',
  address: 'Maringá - PR e Região',
  instagram: '@leonardoroncolato.corretor',
  instagramUrl: 'https://www.instagram.com/leonardoroncolato.corretor/',
  cities: ['Maringá', 'Sarandi', 'Região Metropolitana'],
  brokerPhoto: DEFAULT_BROKER_PHOTO,
  logoUrl: '',
  signatureUrl: '',
  entryVideoUrl: '',
  entryPosterUrl: GENERATED_PROPERTY_PHOTOS.skyline,
  theme: {
    primaryColor: '#0A1628',
    accentColor: '#C49A52',
    fontHeading: 'Plus Jakarta Sans',
  },
  watermark: {
    enabled: true,
    position: 'bottom-right',
    opacity: 0.25,
    size: 0.15,
    margin: 0.04,
  },
};

const CONFIG_DOC_ID = 'leonardo_config';
const STORAGE_KEYS = {
  config: 'leonardo_config_v2',
  properties: 'leonardo_properties_v2',
  developments: 'leonardo_developments_v2',
  landingPages: 'leonardo_landing_pages_v2',
  leads: 'leonardo_leads_v2',
};

// Curated Maringá-PR showcase portfolio (replaces legacy Gramado demo)
export const SHOWCASE_PROPERTIES: Property[] = [
  {
    id: 'lr_prop_101',
    code: 'LR-101',
    title: 'Residência Contemporânea em Condomínio Fechado',
    purpose: 'venda',
    type: 'casa',
    price: 2680000,
    city: 'Maringá',
    neighborhood: 'Zona 08 / Condomínio Alto Padrão',
    showAddress: true,
    areaBuilt: 342,
    areaTotal: 480,
    bedrooms: 4,
    suites: 4,
    bathrooms: 5,
    parkingSpaces: 4,
    condoFee: 980,
    iptu: 3600,
    description:
      'Residência térrea e sobrado contemporâneo com fachada em concreto branco e brises de madeira natural em condomínio fechado de alto padrão em Maringá. Living integrado com pé-direito duplo, amplas esquadrias em alumínio preto, área gourmet completa e piscina com prainha iluminada em meio ao paisagismo tropical.',
    features: [
      'Pé-direito Duplo',
      'Piscina com Prainha Aquecida',
      'Espaço Gourmet Integrado',
      'Energia Fotovoltaica Preparada',
      'Esquadrias Automatizadas',
      'Garagem Coberta para 4 Veículos',
    ],
    differentials: [
      'Condomínio com Portaria 24h',
      'Localização Estratégica em Maringá',
      'Documentação 100% Regularizada',
      'Alto Potencial de Valorização',
    ],
    status: 'publicado',
    featured: true,
    order: 1,
    photos: [
      {
        id: 'lr101_p1',
        originalUrl: GENERATED_PROPERTY_PHOTOS.exterior,
        publicUrl: GENERATED_PROPERTY_PHOTOS.exterior,
        watermarked: false,
        isCover: true,
        order: 0,
      },
      {
        id: 'lr101_p2',
        originalUrl: GENERATED_PROPERTY_PHOTOS.living,
        publicUrl: GENERATED_PROPERTY_PHOTOS.living,
        watermarked: false,
        isCover: false,
        order: 1,
      },
      {
        id: 'lr101_p3',
        originalUrl: GENERATED_PROPERTY_PHOTOS.pool,
        publicUrl: GENERATED_PROPERTY_PHOTOS.pool,
        watermarked: false,
        isCover: false,
        order: 2,
      },
      {
        id: 'lr101_p4',
        originalUrl: GENERATED_PROPERTY_PHOTOS.skyline,
        publicUrl: GENERATED_PROPERTY_PHOTOS.skyline,
        watermarked: false,
        isCover: false,
        order: 3,
      },
    ],
    videoUrl: '',
    createdAt: '2026-12-20T10:00:00.000Z',
    updatedAt: '2026-12-20T10:00:00.000Z',
  },
  {
    id: 'lr_prop_204',
    code: 'LR-204',
    title: 'Apartamento Panorâmico Frente ao Parque do Ingá',
    purpose: 'venda',
    type: 'apartamento',
    price: 1890000,
    city: 'Maringá',
    neighborhood: 'Zona 01 / Parque do Ingá',
    showAddress: true,
    areaBuilt: 196,
    areaTotal: 285,
    bedrooms: 3,
    suites: 3,
    bathrooms: 4,
    parkingSpaces: 3,
    condoFee: 1250,
    iptu: 2900,
    description:
      'Apartamento de alto padrão com vista definitiva para o verde do Parque do Ingá e skyline de Maringá. Varanda gourmet ampla em mármore, living em conceito aberto com piso travertino, suíte máster com closet planejado e acabamento refinado pronto para morar com total segurança.',
    features: [
      'Varanda Gourmet Panorâmica',
      'Vista Definitiva para o Verde',
      '3 Suítes Amplas',
      'Piso em Mármore Travertino',
      'Climatização Embutida',
      '3 Vagas Privativas',
    ],
    differentials: [
      'Ao Lado do Parque do Ingá',
      'Lazer Completo no Edifício',
      'Elevador Social Privativo',
      'Excelente Liquidez Patrimonial',
    ],
    status: 'publicado',
    featured: false,
    order: 2,
    photos: [
      {
        id: 'lr204_p1',
        originalUrl: GENERATED_PROPERTY_PHOTOS.terrace,
        publicUrl: GENERATED_PROPERTY_PHOTOS.terrace,
        watermarked: false,
        isCover: true,
        order: 0,
      },
      {
        id: 'lr204_p2',
        originalUrl: GENERATED_PROPERTY_PHOTOS.living,
        publicUrl: GENERATED_PROPERTY_PHOTOS.living,
        watermarked: false,
        isCover: false,
        order: 1,
      },
      {
        id: 'lr204_p3',
        originalUrl: GENERATED_PROPERTY_PHOTOS.skyline,
        publicUrl: GENERATED_PROPERTY_PHOTOS.skyline,
        watermarked: false,
        isCover: false,
        order: 2,
      },
    ],
    videoUrl: '',
    createdAt: '2026-12-18T10:00:00.000Z',
    updatedAt: '2026-12-18T10:00:00.000Z',
  },
  {
    id: 'lr_prop_308',
    code: 'LR-308',
    title: 'Sobrado de Alto Padrão com Lazer Resort Privativo',
    purpose: 'venda',
    type: 'casa',
    price: 1450000,
    city: 'Maringá',
    neighborhood: 'Zona 03 / Vila Operária',
    showAddress: true,
    areaBuilt: 248,
    areaTotal: 360,
    bedrooms: 3,
    suites: 3,
    bathrooms: 4,
    parkingSpaces: 3,
    iptu: 1950,
    description:
      'Projeto arquitetônico inteligente unindo localização consolidada próxima à Catedral de Maringá, acabamento de primeira linha e área externa com deck, piscina e espaço gourmet ideal para receber família e amigos. Aceita financiamento e análise de permuta.',
    features: [
      'Área Gourmet com Ilha',
      'Piscina com Deck de Madeira',
      'Suíte Máster com Sacada',
      'Lavabo Social',
      'Rebaixamento em Gesso e LED',
    ],
    differentials: [
      'Região Nobre e Arborizada',
      'Aceita Financiamento Bancário',
      'Pronto para Escritura Imediata',
      'Ótimo Custo por m² na Região',
    ],
    status: 'publicado',
    featured: false,
    order: 3,
    photos: [
      {
        id: 'lr308_p1',
        originalUrl: GENERATED_PROPERTY_PHOTOS.pool,
        publicUrl: GENERATED_PROPERTY_PHOTOS.pool,
        watermarked: false,
        isCover: true,
        order: 0,
      },
      {
        id: 'lr308_p2',
        originalUrl: GENERATED_PROPERTY_PHOTOS.exterior,
        publicUrl: GENERATED_PROPERTY_PHOTOS.exterior,
        watermarked: false,
        isCover: false,
        order: 1,
      },
      {
        id: 'lr308_p3',
        originalUrl: GENERATED_PROPERTY_PHOTOS.terrace,
        publicUrl: GENERATED_PROPERTY_PHOTOS.terrace,
        watermarked: false,
        isCover: false,
        order: 2,
      },
    ],
    videoUrl: '',
    createdAt: '2026-12-15T10:00:00.000Z',
    updatedAt: '2026-12-15T10:00:00.000Z',
  },
];

function withTimeout<T>(promise: Promise<T>, ms = 1500): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error('Firestore timeout')), ms)
    ),
  ]);
}

function isLegacyGramadoAsset(url?: string): boolean {
  if (!url) return false;
  return (
    url.includes('gramado_') ||
    url.includes('canela_') ||
    url.includes('unsplash.com') ||
    url.includes('brwM6qrm')
  );
}

function isLegacyBrokerPhoto(url?: string): boolean {
  if (!url) return true;
  return (
    isLegacyGramadoAsset(url) ||
    url.includes('leonardo_roncolato_portrait_')
  );
}

function normalizePropertyPhotos(props: Property[]): Property[] {
  return props
    .filter((p) => p.code !== 'DA-777' && p.id !== 'test_prop_777')
    .map((p, idx) => {
      if (p.photos?.some((ph) => isLegacyGramadoAsset(ph.publicUrl))) {
        const fallback = SHOWCASE_PROPERTIES[idx % SHOWCASE_PROPERTIES.length];
        return { ...p, photos: fallback.photos };
      }
      return p;
    });
}

export function getInitialConfig(): BrokerConfig {
  try {
    const local = localStorage.getItem(STORAGE_KEYS.config);
    if (local) {
      const parsed = JSON.parse(local);
      return {
        ...DEFAULT_CONFIG,
        ...parsed,
        brokerPhoto:
          parsed?.brokerPhoto && !isLegacyBrokerPhoto(parsed.brokerPhoto)
            ? parsed.brokerPhoto
            : DEFAULT_BROKER_PHOTO,
      };
    }
  } catch (e) {}
  return DEFAULT_CONFIG;
}

export function getInitialProperties(): Property[] {
  try {
    const local = localStorage.getItem(STORAGE_KEYS.properties);
    if (local) {
      const parsed = JSON.parse(local);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const normalized = normalizePropertyPhotos(parsed);
        if (normalized.length > 0) return normalized;
      }
    }
  } catch (e) {}
  return SHOWCASE_PROPERTIES;
}

export async function fetchConfig(): Promise<BrokerConfig> {
  try {
    if (!db) throw new Error('Firestore not initialized');
    const docRef = doc(db, 'settings', CONFIG_DOC_ID);
    const snap = await withTimeout(getDoc(docRef), 1500);
    if (snap.exists()) {
      const data = snap.data() as BrokerConfig;
      const merged: BrokerConfig = {
        ...DEFAULT_CONFIG,
        ...data,
        brokerPhoto:
          data?.brokerPhoto && !isLegacyBrokerPhoto(data.brokerPhoto)
            ? data.brokerPhoto
            : DEFAULT_BROKER_PHOTO,
      };
      localStorage.setItem(STORAGE_KEYS.config, JSON.stringify(merged));
      return merged;
    } else {
      void withTimeout(setDoc(docRef, DEFAULT_CONFIG, { merge: true }), 1500).catch(
        () => {}
      );
      return DEFAULT_CONFIG;
    }
  } catch (err) {
    return getInitialConfig();
  }
}

export async function saveConfig(config: BrokerConfig): Promise<void> {
  localStorage.setItem(STORAGE_KEYS.config, JSON.stringify(config));
  try {
    if (db) {
      const docRef = doc(db, 'settings', CONFIG_DOC_ID);
      await withTimeout(setDoc(docRef, config, { merge: true }), 1500);
    }
  } catch (err) {
    console.warn('Config saved locally (offline mode):', err);
  }
}

// PROPERTIES
export async function fetchProperties(): Promise<Property[]> {
  try {
    if (!db) throw new Error('Firestore not initialized');
    const q = query(collection(db, 'properties'), orderBy('createdAt', 'desc'), limit(100));
    const snapshot = await withTimeout(getDocs(q), 1500);
    const props = snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Property));
    const normalized = normalizePropertyPhotos(props);

    if (normalized.length === 0) {
      return SHOWCASE_PROPERTIES;
    }
    localStorage.setItem(STORAGE_KEYS.properties, JSON.stringify(normalized));
    return normalized;
  } catch (err) {
    return getInitialProperties();
  }
}

export async function saveProperty(
  property: Omit<Property, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }
): Promise<string> {
  const now = new Date().toISOString();
  const id = property.id || 'lr_prop_' + Math.random().toString(36).substring(2, 9);
  const fullProperty: Property = {
    ...property,
    id,
    createdAt: property.id ? (property as any).createdAt || now : now,
    updatedAt: now,
  };

  try {
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.properties) || '[]');
    const base = Array.isArray(existing) && existing.length > 0 ? existing : SHOWCASE_PROPERTIES;
    const idx = base.findIndex((p: Property) => p.id === id);
    const updated =
      idx >= 0 ? base.map((p: Property, i: number) => (i === idx ? fullProperty : p)) : [fullProperty, ...base];
    localStorage.setItem(STORAGE_KEYS.properties, JSON.stringify(updated));
  } catch (e) {}

  try {
    if (db) {
      const docRef = doc(db, 'properties', id);
      await withTimeout(setDoc(docRef, fullProperty, { merge: true }), 1500);
    }
  } catch (err) {
    console.warn('Property saved locally (offline mode):', err);
  }

  return id;
}

export async function deleteProperty(id: string): Promise<void> {
  try {
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.properties) || '[]');
    const filtered = existing.filter((p: Property) => p.id !== id);
    localStorage.setItem(STORAGE_KEYS.properties, JSON.stringify(filtered));
  } catch (e) {}

  try {
    if (db) {
      await withTimeout(deleteDoc(doc(db, 'properties', id)), 1500);
    }
  } catch (err) {
    console.warn('Property deleted locally (offline mode):', err);
  }
}

// DEVELOPMENTS
export async function fetchDevelopments(): Promise<Development[]> {
  try {
    if (!db) throw new Error('Firestore not initialized');
    const q = query(collection(db, 'developments'), orderBy('createdAt', 'desc'));
    const snapshot = await withTimeout(getDocs(q), 1500);
    return snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Development));
  } catch (err) {
    const local = localStorage.getItem(STORAGE_KEYS.developments);
    if (local) {
      try {
        return JSON.parse(local);
      } catch (e) {}
    }
    return [];
  }
}

export async function saveDevelopment(
  dev: Omit<Development, 'id' | 'createdAt'> & { id?: string }
): Promise<string> {
  const now = new Date().toISOString();
  const id = dev.id || 'lr_dev_' + Math.random().toString(36).substring(2, 9);
  const fullDev = { ...dev, id, createdAt: now };

  try {
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.developments) || '[]');
    const idx = existing.findIndex((d: Development) => d.id === id);
    if (idx >= 0) existing[idx] = fullDev;
    else existing.unshift(fullDev);
    localStorage.setItem(STORAGE_KEYS.developments, JSON.stringify(existing));
  } catch (e) {}

  try {
    if (db) {
      await withTimeout(setDoc(doc(db, 'developments', id), fullDev, { merge: true }), 1500);
    }
  } catch (err) {}

  return id;
}

export async function deleteDevelopment(id: string): Promise<void> {
  try {
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.developments) || '[]');
    localStorage.setItem(
      STORAGE_KEYS.developments,
      JSON.stringify(existing.filter((d: Development) => d.id !== id))
    );
  } catch (e) {}

  try {
    if (db) await withTimeout(deleteDoc(doc(db, 'developments', id)), 1500);
  } catch (err) {}
}

// LANDING PAGES
export async function fetchLandingPages(): Promise<LandingPage[]> {
  try {
    if (!db) throw new Error('Firestore not initialized');
    const snapshot = await withTimeout(getDocs(collection(db, 'landingPages')), 1500);
    return snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as LandingPage));
  } catch (err) {
    const local = localStorage.getItem(STORAGE_KEYS.landingPages);
    if (local) {
      try {
        return JSON.parse(local);
      } catch (e) {}
    }
    return [];
  }
}

export async function saveLandingPage(
  lp: Omit<LandingPage, 'id' | 'createdAt'> & { id?: string }
): Promise<string> {
  const now = new Date().toISOString();
  const id = lp.id || 'lr_lp_' + Math.random().toString(36).substring(2, 9);
  const fullLp = { ...lp, id, views: 0, leadsCount: 0, createdAt: now };

  try {
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.landingPages) || '[]');
    const idx = existing.findIndex((l: LandingPage) => l.id === id);
    if (idx >= 0) existing[idx] = fullLp;
    else existing.unshift(fullLp);
    localStorage.setItem(STORAGE_KEYS.landingPages, JSON.stringify(existing));
  } catch (e) {}

  try {
    if (db) {
      await withTimeout(setDoc(doc(db, 'landingPages', id), fullLp, { merge: true }), 1500);
    }
  } catch (err) {}

  return id;
}

export async function deleteLandingPage(id: string): Promise<void> {
  try {
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.landingPages) || '[]');
    localStorage.setItem(
      STORAGE_KEYS.landingPages,
      JSON.stringify(existing.filter((l: LandingPage) => l.id !== id))
    );
  } catch (e) {}

  try {
    if (db) await withTimeout(deleteDoc(doc(db, 'landingPages', id)), 1500);
  } catch (err) {}
}

// LEADS
export async function fetchLeads(): Promise<Lead[]> {
  try {
    if (!db) throw new Error('Firestore not initialized');
    const q = query(collection(db, 'leads'), orderBy('createdAt', 'desc'));
    const snapshot = await withTimeout(getDocs(q), 1500);
    return snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Lead));
  } catch (err) {
    const local = localStorage.getItem(STORAGE_KEYS.leads);
    if (local) {
      try {
        return JSON.parse(local);
      } catch (e) {}
    }
    return [];
  }
}

export async function saveLead(
  lead: Omit<Lead, 'id' | 'createdAt' | 'status'>
): Promise<string> {
  const now = new Date().toISOString();
  const id = 'lead_' + Math.random().toString(36).substring(2, 9);
  const fullLead: Lead = { ...lead, id, status: 'novo', createdAt: now };

  try {
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.leads) || '[]');
    existing.unshift(fullLead);
    localStorage.setItem(STORAGE_KEYS.leads, JSON.stringify(existing));
  } catch (e) {}

  try {
    if (db) {
      await withTimeout(
        setDoc(
          doc(db, 'leads', id),
          { ...lead, id, status: 'novo', createdAt: now },
          { merge: true }
        ),
        1500
      );
    }
  } catch (err) {}

  return id;
}

export async function updateLeadStatus(
  id: string,
  status: Lead['status'],
  notes?: string
): Promise<void> {
  try {
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.leads) || '[]');
    const idx = existing.findIndex((l: Lead) => l.id === id);
    if (idx >= 0) {
      existing[idx].status = status;
      if (notes !== undefined) existing[idx].notes = notes;
      localStorage.setItem(STORAGE_KEYS.leads, JSON.stringify(existing));
    }
  } catch (e) {}

  try {
    if (db) {
      await withTimeout(
        setDoc(
          doc(db, 'leads', id),
          { status, ...(notes !== undefined ? { notes } : {}) },
          { merge: true }
        ),
        1500
      );
    }
  } catch (err) {}
}
