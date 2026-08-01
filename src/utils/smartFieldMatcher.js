import { faker } from '@faker-js/faker/locale/tr'

function normalize(name) {
  return name
    .toLowerCase()
    .replace(/ı/g, 'i')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/[_\-\s.]/g, '')
}

const COMPANY_SUFFIXES = [
  'Tekstil A.Ş.', 'Gıda San. Tic. Ltd. Şti.', 'İnşaat A.Ş.', 'Otomotiv San. Tic. A.Ş.',
  'Makina San. Ltd. Şti.', 'Bilişim A.Ş.', 'Lojistik Ltd. Şti.', 'Enerji A.Ş.',
  'Tarım Ürünleri San. Tic. Ltd. Şti.', 'Kimya San. A.Ş.',
]

const TURKISH_PHONE_PREFIXES = [
  '501', '502', '503', '505', '506', '507', '530', '531', '532', '533',
  '534', '535', '536', '537', '538', '539', '541', '542', '543', '544',
  '545', '546', '547', '548', '549', '551', '552', '553', '554', '555',
]

const TURKISH_CITIES = [
  'İstanbul', 'Ankara', 'İzmir', 'Bursa', 'Antalya', 'Adana', 'Konya',
  'Gaziantep', 'Kayseri', 'Mersin', 'Eskişehir', 'Diyarbakır', 'Samsun',
  'Denizli', 'Trabzon', 'Malatya', 'Erzurum', 'Sakarya', 'Manisa', 'Kocaeli',
]

const STATUSES_TR = ['Aktif', 'Pasif', 'Beklemede', 'Tamamlandı', 'İptal']

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

function genTurkishPhone() {
  const prefix = pick(TURKISH_PHONE_PREFIXES)
  const rest = Array.from({ length: 7 }, () => faker.number.int({ min: 0, max: 9 })).join('')
  return `+90 ${prefix} ${rest.slice(0, 3)} ${rest.slice(3, 5)} ${rest.slice(5)}`
}

function genTurkishCompany() {
  return `${faker.person.lastName()} ${pick(COMPANY_SUFFIXES)}`
}

function genTurkishAddress() {
  const city = pick(TURKISH_CITIES)
  const street = faker.person.lastName()
  const types = ['Caddesi', 'Sokak', 'Bulvarı']
  return `${street} ${pick(types)} No:${faker.number.int({ min: 1, max: 120 })}, ${city}`
}

const PATTERNS = [
  {
    keys: ['name', 'isim', 'ad', 'adsoyad', 'fullname', 'firstname', 'lastname', 'adi', 'soyadi', 'adisoyadi', 'personfullname'],
    compatibleTypes: ['string'],
    generator: () => faker.person.fullName(),
  },
  {
    keys: ['company', 'firma', 'sirket', 'companyname', 'firmaadi', 'sirketadi', 'isletme'],
    compatibleTypes: ['string'],
    generator: () => genTurkishCompany(),
  },
  {
    keys: ['email', 'eposta', 'mail', 'emailaddress', 'epostaadres', 'epostaadres'],
    compatibleTypes: ['string'],
    generator: () => faker.internet.email(),
  },
  {
    keys: ['phone', 'telefon', 'gsm', 'cep', 'mobile', 'phonenumber', 'telefonno', 'cepno', 'mobiltelefon'],
    compatibleTypes: ['string'],
    generator: () => genTurkishPhone(),
  },
  {
    keys: ['city', 'sehir', 'il', 'cityname'],
    compatibleTypes: ['string'],
    generator: () => faker.location.city(),
  },
  {
    keys: ['address', 'adres', 'konum', 'location', 'adresbildrm', 'fulladres', 'fulladdress'],
    compatibleTypes: ['string'],
    generator: () => genTurkishAddress(),
  },
  {
    keys: ['title', 'baslik', 'unvan', 'position', 'pozisyon', 'gorev', 'jobtitle', 'gorevunvani'],
    compatibleTypes: ['string'],
    generator: () => faker.person.jobTitle(),
  },
  {
    keys: ['description', 'aciklama', 'note', 'not', 'yorum', 'comment', 'detay', 'detail', 'notes', 'notlar'],
    compatibleTypes: ['string'],
    generator: () => faker.lorem.sentence(),
  },
  {
    keys: ['status', 'durum', 'state'],
    compatibleTypes: ['string'],
    generator: () => pick(STATUSES_TR),
  },
  {
    keys: ['sku', 'code', 'kod', 'stokkkodu', 'urunkodu', 'productcode'],
    compatibleTypes: ['string'],
    generator: () => faker.string.alphanumeric(8).toUpperCase(),
  },
  {
    keys: ['country', 'ulke'],
    compatibleTypes: ['string'],
    generator: () => faker.location.country(),
  },
  {
    keys: ['url', 'website', 'websitesi', 'link', 'siteadresi'],
    compatibleTypes: ['string'],
    generator: () => faker.internet.url(),
  },
  {
    keys: ['username', 'kullaniciadi'],
    compatibleTypes: ['string'],
    generator: () => faker.internet.username(),
  },
  {
    keys: ['salary', 'maas', 'ucret', 'wage'],
    compatibleTypes: ['int', 'decimal'],
    generator: (field) => {
      const steps = faker.number.int({ min: 57, max: 300 })
      const val = steps * 500
      if (field.primitiveType === 'decimal') {
        return parseFloat(val.toFixed(field.precision ?? 2))
      }
      return val
    },
  },
  {
    keys: ['price', 'fiyat', 'tutar', 'amount', 'totalprice', 'totalamount', 'unitprice', 'birimfiyat', 'toplam'],
    compatibleTypes: ['int', 'decimal'],
    generator: (field) => {
      if (field.primitiveType === 'decimal') {
        const val = faker.number.float({ min: 1, max: 50000, fractionDigits: field.precision ?? 2 })
        return parseFloat(val.toFixed(field.precision ?? 2))
      }
      return faker.number.int({ min: 1, max: 50000 })
    },
  },
  {
    keys: ['quantity', 'miktar', 'adet', 'count', 'stockquantity', 'stokmiktari', 'stokadedi'],
    compatibleTypes: ['int', 'decimal'],
    generator: (field) => faker.number.int({ min: field.min ?? 1, max: field.max ?? 500 }),
  },
  {
    keys: ['age', 'yas'],
    compatibleTypes: ['int'],
    generator: (field) => faker.number.int({ min: field.min ?? 18, max: field.max ?? 65 }),
  },
  {
    keys: ['level', 'seviye', 'kademe'],
    compatibleTypes: ['int'],
    generator: (field) => faker.number.int({ min: field.min ?? 1, max: field.max ?? 10 }),
  },
  {
    keys: ['date', 'tarih', 'startdate', 'enddate', 'baslangic', 'bitis', 'baslangictarihi', 'bitistarhi', 'orderdate', 'hiredate', 'isegiristarihi', 'createdat', 'updatedat'],
    compatibleTypes: ['DateTime'],
    generator: (field) => {
      const from = field.dateFrom ? new Date(field.dateFrom) : new Date('2020-01-01')
      const to = field.dateTo ? new Date(field.dateTo) : new Date()
      return faker.date.between({ from, to }).toISOString().split('T')[0]
    },
  },
  {
    keys: ['reason', 'sebep', 'neden', 'gerekce'],
    compatibleTypes: ['string'],
    generator: () => faker.lorem.sentence(),
  },
]

const BOOL_PREFIXES = ['is', 'has', 'can', 'should', 'will', 'aktif', 'aktifmi', 'isactive', 'isdeleted', 'iscurrent']

export function matchField(label, primitiveType) {
  const normalized = normalize(label)

  for (const pattern of PATTERNS) {
    if (!pattern.compatibleTypes.includes(primitiveType)) continue
    for (const key of pattern.keys) {
      if (normalized === key) {
        return { matched: true, generator: pattern.generator, matchedKey: key }
      }
    }
  }

  let bestMatch = null
  let bestKeyLen = 0
  for (const pattern of PATTERNS) {
    if (!pattern.compatibleTypes.includes(primitiveType)) continue
    for (const key of pattern.keys) {
      if (key.length > bestKeyLen && (normalized.endsWith(key) || normalized.startsWith(key))) {
        bestMatch = { matched: true, generator: pattern.generator, matchedKey: key }
        bestKeyLen = key.length
      }
    }
  }
  if (bestMatch) return bestMatch

  if (primitiveType === 'bool') {
    for (const prefix of BOOL_PREFIXES) {
      if (normalized === prefix || normalized.startsWith(prefix)) {
        return { matched: true, generator: () => faker.datatype.boolean(), matchedKey: prefix }
      }
    }
    return { matched: true, generator: () => faker.datatype.boolean(), matchedKey: 'bool_default' }
  }

  if (primitiveType === 'guid' && (normalized === 'id' || normalized.endsWith('id'))) {
    return { matched: true, generator: () => faker.string.uuid(), matchedKey: 'id' }
  }

  return { matched: false }
}
