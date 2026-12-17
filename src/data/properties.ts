import type { Property, PropertyType, Purpose } from '../types/property'

interface Seed {
  n: string
  city: string
  lat: number
  lng: number
  type: PropertyType
  purpose: Purpose
  price: number
  bedrooms: number
  area: number
  street: string
}

const seeds: Seed[] = [
  { n: 'Pinheiros', city: 'São Paulo', lat: -23.5671, lng: -46.6902, type: 'apartamento', purpose: 'venda', price: 890000, bedrooms: 2, area: 72, street: 'Rua dos Pinheiros' },
  { n: 'Pinheiros', city: 'São Paulo', lat: -23.5635, lng: -46.6838, type: 'studio', purpose: 'aluguel', price: 3200, bedrooms: 1, area: 34, street: 'Rua Teodoro Sampaio' },
  { n: 'Vila Madalena', city: 'São Paulo', lat: -23.5535, lng: -46.6918, type: 'casa', purpose: 'venda', price: 1750000, bedrooms: 3, area: 180, street: 'Rua Harmonia' },
  { n: 'Vila Madalena', city: 'São Paulo', lat: -23.5502, lng: -46.6875, type: 'apartamento', purpose: 'aluguel', price: 4800, bedrooms: 2, area: 65, street: 'Rua Aspicuelta' },
  { n: 'Moema', city: 'São Paulo', lat: -23.6033, lng: -46.6653, type: 'apartamento', purpose: 'venda', price: 1250000, bedrooms: 3, area: 110, street: 'Alameda dos Arapanés' },
  { n: 'Moema', city: 'São Paulo', lat: -23.5987, lng: -46.6612, type: 'cobertura', purpose: 'venda', price: 3200000, bedrooms: 4, area: 240, street: 'Avenida Pavão' },
  { n: 'Itaim Bibi', city: 'São Paulo', lat: -23.5855, lng: -46.6785, type: 'apartamento', purpose: 'aluguel', price: 7500, bedrooms: 2, area: 80, street: 'Rua Tabapuã' },
  { n: 'Itaim Bibi', city: 'São Paulo', lat: -23.5818, lng: -46.6741, type: 'cobertura', purpose: 'aluguel', price: 18000, bedrooms: 3, area: 210, street: 'Rua João Cachoeira' },
  { n: 'Jardins', city: 'São Paulo', lat: -23.5674, lng: -46.6578, type: 'apartamento', purpose: 'venda', price: 2400000, bedrooms: 3, area: 150, street: 'Alameda Lorena' },
  { n: 'Jardins', city: 'São Paulo', lat: -23.5712, lng: -46.6519, type: 'studio', purpose: 'aluguel', price: 3900, bedrooms: 1, area: 38, street: 'Rua Oscar Freire' },
  { n: 'Brooklin', city: 'São Paulo', lat: -23.6172, lng: -46.6881, type: 'apartamento', purpose: 'venda', price: 780000, bedrooms: 2, area: 68, street: 'Rua Michigan' },
  { n: 'Brooklin', city: 'São Paulo', lat: -23.6125, lng: -46.6934, type: 'apartamento', purpose: 'aluguel', price: 4200, bedrooms: 1, area: 52, street: 'Avenida Portugal' },
  { n: 'Tatuapé', city: 'São Paulo', lat: -23.5405, lng: -46.5766, type: 'apartamento', purpose: 'venda', price: 560000, bedrooms: 2, area: 62, street: 'Rua Tuiuti' },
  { n: 'Tatuapé', city: 'São Paulo', lat: -23.5368, lng: -46.5712, type: 'casa', purpose: 'aluguel', price: 5500, bedrooms: 3, area: 140, street: 'Rua Serra de Japi' },
  { n: 'Santana', city: 'São Paulo', lat: -23.5024, lng: -46.6253, type: 'apartamento', purpose: 'venda', price: 490000, bedrooms: 2, area: 58, street: 'Rua Voluntários da Pátria' },
  { n: 'Santana', city: 'São Paulo', lat: -23.4988, lng: -46.6297, type: 'kitnet', purpose: 'aluguel', price: 1500, bedrooms: 1, area: 28, street: 'Rua Dr. César' },
  { n: 'Perdizes', city: 'São Paulo', lat: -23.5372, lng: -46.6804, type: 'apartamento', purpose: 'venda', price: 980000, bedrooms: 3, area: 95, street: 'Rua Cardoso de Almeida' },
  { n: 'Perdizes', city: 'São Paulo', lat: -23.5341, lng: -46.6762, type: 'apartamento', purpose: 'aluguel', price: 3600, bedrooms: 2, area: 70, street: 'Rua Ministro Godói' },
  { n: 'Vila Mariana', city: 'São Paulo', lat: -23.5894, lng: -46.6348, type: 'apartamento', purpose: 'venda', price: 720000, bedrooms: 2, area: 66, street: 'Rua Domingos de Morais' },
  { n: 'Vila Mariana', city: 'São Paulo', lat: -23.5851, lng: -46.6395, type: 'studio', purpose: 'venda', price: 410000, bedrooms: 1, area: 32, street: 'Rua Vergueiro' },
  { n: 'Lapa', city: 'São Paulo', lat: -23.5216, lng: -46.7047, type: 'casa', purpose: 'venda', price: 850000, bedrooms: 3, area: 160, street: 'Rua Guaicurus' },
  { n: 'Lapa', city: 'São Paulo', lat: -23.5183, lng: -46.7001, type: 'kitnet', purpose: 'aluguel', price: 1350, bedrooms: 1, area: 25, street: 'Rua Clemente Álvares' },
  { n: 'Higienópolis', city: 'São Paulo', lat: -23.5433, lng: -46.6575, type: 'apartamento', purpose: 'aluguel', price: 6200, bedrooms: 3, area: 120, street: 'Avenida Higienópolis' },
  { n: 'Higienópolis', city: 'São Paulo', lat: -23.5401, lng: -46.6533, type: 'cobertura', purpose: 'venda', price: 4100000, bedrooms: 4, area: 310, street: 'Rua Maranhão' },
  { n: 'Morumbi', city: 'São Paulo', lat: -23.6004, lng: -46.7201, type: 'casa', purpose: 'venda', price: 3800000, bedrooms: 5, area: 420, street: 'Avenida Morumbi' },
  { n: 'Campo Belo', city: 'São Paulo', lat: -23.6231, lng: -46.6704, type: 'apartamento', purpose: 'aluguel', price: 5100, bedrooms: 2, area: 85, street: 'Rua Vieira de Morais' },
  { n: 'Centro', city: 'São Paulo', lat: -23.5489, lng: -46.6388, type: 'studio', purpose: 'aluguel', price: 2100, bedrooms: 1, area: 30, street: 'Rua Barão de Itapetininga' },
  { n: 'Alphaville', city: 'Barueri', lat: -23.4969, lng: -46.8494, type: 'casa', purpose: 'venda', price: 2950000, bedrooms: 4, area: 350, street: 'Alameda Rio Negro' },
  { n: 'Centro', city: 'Santo André', lat: -23.6572, lng: -46.5327, type: 'apartamento', purpose: 'venda', price: 430000, bedrooms: 2, area: 60, street: 'Rua das Figueiras' },
  { n: 'Campestre', city: 'Santo André', lat: -23.6421, lng: -46.5482, type: 'casa', purpose: 'aluguel', price: 3800, bedrooms: 3, area: 130, street: 'Rua das Monções' },
  { n: 'Centro', city: 'Osasco', lat: -23.5329, lng: -46.7918, type: 'apartamento', purpose: 'aluguel', price: 2400, bedrooms: 2, area: 55, street: 'Avenida dos Autonomistas' },
  { n: 'Centro', city: 'Guarulhos', lat: -23.4628, lng: -46.5333, type: 'apartamento', purpose: 'venda', price: 365000, bedrooms: 2, area: 57, street: 'Rua Dom Pedro II' },
]

const typeLabels: Record<PropertyType, string> = {
  apartamento: 'Apartamento',
  casa: 'Casa',
  cobertura: 'Cobertura',
  studio: 'Studio',
  kitnet: 'Kitnet',
}

const amenityPool = [
  'Piscina',
  'Academia',
  'Churrasqueira',
  'Portaria 24h',
  'Varanda gourmet',
  'Pet friendly',
  'Salão de festas',
  'Playground',
  'Ar-condicionado',
  'Mobiliado',
  'Próximo ao metrô',
  'Lavanderia',
]

function amenitiesFor(index: number, type: PropertyType): string[] {
  const count = 3 + (index % 3)
  const list: string[] = []
  for (let i = 0; i < count; i++) {
    const item = amenityPool[(index * 3 + i * 5) % amenityPool.length]
    if (!list.includes(item)) list.push(item)
  }
  if (type === 'casa' && !list.includes('Quintal')) list.push('Quintal')
  return list
}

export const properties: Property[] = seeds.map((s, i) => {
  const label = typeLabels[s.type]
  const purposeLabel = s.purpose === 'venda' ? 'à venda' : 'para alugar'
  const rooms = s.bedrooms === 1 ? '1 quarto' : `${s.bedrooms} quartos`
  return {
    id: `imovel-${String(i + 1).padStart(2, '0')}`,
    title: `${label} com ${rooms} ${purposeLabel} em ${s.n}`,
    type: s.type,
    purpose: s.purpose,
    price: s.price,
    condoFee: s.type === 'casa' ? 0 : Math.round((s.purpose === 'venda' ? s.price * 0.0008 : s.price * 0.15) / 10) * 10,
    iptu: Math.round((s.purpose === 'venda' ? s.price * 0.0006 : s.area * 3) / 10) * 10,
    bedrooms: s.bedrooms,
    bathrooms: Math.max(1, Math.min(s.bedrooms + (i % 2), 5)),
    parking: s.type === 'kitnet' || s.type === 'studio' ? i % 2 : Math.min(s.bedrooms, 4),
    area: s.area,
    neighborhood: s.n,
    city: s.city,
    address: `${s.street}, ${100 + ((i * 37) % 1800)} — ${s.n}, ${s.city}`,
    lat: s.lat,
    lng: s.lng,
    description: `${label} de ${s.area} m² em ${s.n}, ${s.city}, com ${rooms} e ótima iluminação natural. A região oferece fácil acesso a transporte público, comércio, escolas e áreas de lazer. Imóvel pronto para morar, com acabamento de qualidade e documentação regularizada.`,
    amenities: amenitiesFor(i, s.type),
    featured: i % 7 === 0,
  }
})

export const neighborhoods: string[] = [...new Set(properties.map((p) => p.neighborhood))].sort((a, b) =>
  a.localeCompare(b, 'pt-BR'),
)
