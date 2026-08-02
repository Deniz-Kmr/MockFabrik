import { faker } from '@faker-js/faker/locale/tr'

function generateTcKimlikNo() {
  const digits = [faker.number.int({ min: 1, max: 9 })]
  for (let i = 1; i < 9; i++) digits.push(faker.number.int({ min: 0, max: 9 }))
  const oddSum = digits[0] + digits[2] + digits[4] + digits[6] + digits[8]
  const evenSum = digits[1] + digits[3] + digits[5] + digits[7]
  const d10 = ((oddSum * 7) - evenSum) % 10
  digits.push(d10 < 0 ? d10 + 10 : d10)
  const d11 = (digits.reduce((a, b) => a + b, 0)) % 10
  digits.push(d11)
  return digits.join('')
}

function generateVergiKimlikNo() {
  return Array.from({ length: 10 }, () => faker.number.int({ min: 0, max: 9 })).join('')
}

const COMPANY_SUFFIXES = [
  'Tekstil A.Ş.', 'Gıda San. Tic. Ltd. Şti.', 'İnşaat A.Ş.', 'Otomotiv San. Tic. A.Ş.',
  'Makina San. Ltd. Şti.', 'Bilişim A.Ş.', 'Lojistik Ltd. Şti.', 'Enerji A.Ş.',
  'Tarım Ürünleri San. Tic. Ltd. Şti.', 'Kimya San. A.Ş.', 'Mobilya San. Tic. Ltd. Şti.',
  'Elektrik Elektronik A.Ş.', 'Plastik San. Tic. Ltd. Şti.', 'Metal San. A.Ş.',
]

function generateTurkishCompanyName() {
  const name = faker.person.lastName()
  const suffix = COMPANY_SUFFIXES[Math.floor(Math.random() * COMPANY_SUFFIXES.length)]
  return `${name} ${suffix}`
}

function generateTurkishPhone() {
  const prefixes = ['501', '502', '503', '505', '506', '507', '530', '531', '532', '533', '534', '535', '536', '537', '538', '539', '540', '541', '542', '543', '544', '545', '546', '547', '548', '549', '551', '552', '553', '554', '555', '556', '557', '558', '559']
  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)]
  const rest = Array.from({ length: 7 }, () => faker.number.int({ min: 0, max: 9 })).join('')
  return `+90 ${prefix} ${rest.slice(0, 3)} ${rest.slice(3, 5)} ${rest.slice(5)}`
}

const TURKISH_CITIES = [
  'İstanbul', 'Ankara', 'İzmir', 'Bursa', 'Antalya', 'Adana', 'Konya', 'Gaziantep',
  'Kayseri', 'Mersin', 'Eskişehir', 'Diyarbakır', 'Samsun', 'Denizli', 'Trabzon',
  'Malatya', 'Erzurum', 'Sakarya', 'Manisa', 'Kocaeli',
]

const TURKISH_DISTRICTS = [
  'Merkez', 'Yıldırım', 'Osmangazi', 'Nilüfer', 'Çankaya', 'Keçiören', 'Mamak',
  'Kadıköy', 'Üsküdar', 'Beyoğlu', 'Şişli', 'Bornova', 'Karşıyaka', 'Seyhan',
  'Meram', 'Selçuklu', 'Şahinbey', 'Kocasinan', 'Akdeniz', 'Atakum',
]

const STREET_TYPES = ['Caddesi', 'Sokak', 'Bulvarı']

function generateTurkishAddress() {
  const city = TURKISH_CITIES[Math.floor(Math.random() * TURKISH_CITIES.length)]
  const district = TURKISH_DISTRICTS[Math.floor(Math.random() * TURKISH_DISTRICTS.length)]
  const streetType = STREET_TYPES[Math.floor(Math.random() * STREET_TYPES.length)]
  const streetName = faker.person.lastName()
  const no = faker.number.int({ min: 1, max: 120 })
  const daire = faker.number.int({ min: 1, max: 20 })
  return `${streetName} ${streetType} No:${no} D:${daire}, ${district}/${city}`
}

function weightedRandom(options) {
  if (!options || options.length === 0) return null
  const hasWeights = options.some((o) => o.weight != null && o.weight > 0)
  if (!hasWeights) {
    return options[Math.floor(Math.random() * options.length)].value
  }
  const totalWeight = options.reduce((sum, o) => sum + (o.weight ?? 0), 0)
  let rand = Math.random() * totalWeight
  for (const opt of options) {
    rand -= opt.weight ?? 0
    if (rand <= 0) return opt.value
  }
  return options[options.length - 1].value
}

const generators = {
  name: () => faker.person.fullName(),
  email: () => faker.internet.email(),
  number: (field) => faker.number.int({ min: field.min ?? 0, max: field.max ?? 100 }),
  date: () => faker.date.past({ years: 3 }).toISOString().split('T')[0],
  city: () => faker.location.city(),
  phone: () => generateTurkishPhone(),
  sentence: () => faker.lorem.sentence(),
  boolean: () => faker.datatype.boolean(),
  avatar: () => faker.image.avatar(),
  uuid: () => faker.string.uuid(),
  enum: (field) => weightedRandom(field.options),
  tcKimlikNo: () => generateTcKimlikNo(),
  vergiKimlikNo: () => generateVergiKimlikNo(),
  turkishCompanyName: () => generateTurkishCompanyName(),
  turkishPhone: () => generateTurkishPhone(),
  turkishAddress: () => generateTurkishAddress(),
  reference: (field) => `[REF:${field.refSchemaId ?? 'undefined'}]`,
}

const rawGenerators = {
  string: (field) => {
    const len = faker.number.int({ min: field.minLength ?? 1, max: field.maxLength ?? 50 })
    return faker.string.alphanumeric(len)
  },
  int: (field) => faker.number.int({ min: field.min ?? 0, max: field.max ?? 1000 }),
  decimal: (field) => {
    const val = faker.number.float({ min: field.min ?? 0, max: field.max ?? 10000, fractionDigits: field.precision ?? 2 })
    return parseFloat(val.toFixed(field.precision ?? 2))
  },
  bool: () => faker.datatype.boolean(),
  DateTime: (field) => {
    const from = field.dateFrom ? new Date(field.dateFrom) : new Date('2020-01-01')
    const to = field.dateTo ? new Date(field.dateTo) : new Date()
    return faker.date.between({ from, to }).toISOString().split('T')[0]
  },
  guid: () => faker.string.uuid(),
}

export function generateCustomField(field, smartMatch) {
  if (field.fillMode === 'raw' || !smartMatch || !smartMatch.matched) {
    const gen = rawGenerators[field.primitiveType]
    return gen ? gen(field) : null
  }
  return smartMatch.generator(field)
}

export function generateField(field, smartMatch) {
  if (field.isCustom) {
    return generateCustomField(field, smartMatch)
  }
  const gen = generators[field.type]
  if (!gen) return null
  return gen(field)
}

export function generateRecord(fields, matchFieldFn, recordIndex) {
  const record = {}

  const nameField = fields.find((f) => f.type === 'name')
  let firstName = null
  let lastName = null

  if (nameField) {
    const manuals = nameField.manualValues ?? []
    const applyAll = nameField.applyManualToAll && manuals.length > 0
    if (recordIndex != null && (applyAll || recordIndex < manuals.length)) {
      record[nameField.label] = manuals[recordIndex % manuals.length]
    } else {
      firstName = faker.person.firstName()
      lastName = faker.person.lastName()
      record[nameField.label] = `${firstName} ${lastName}`
    }
  }

  for (const field of fields) {
    if (field.type === 'name') continue

    const manuals = field.manualValues ?? []
    const applyAll = field.applyManualToAll && manuals.length > 0
    if (recordIndex != null && (applyAll || recordIndex < manuals.length)) {
      record[field.label] = manuals[recordIndex % manuals.length]
      continue
    }

    if (field.type === 'email' && firstName) {
      record[field.label] = faker.internet.email({ firstName, lastName })
    } else if (field.isCustom) {
      const smartMatch = matchFieldFn ? matchFieldFn(field.label, field.primitiveType) : null
      record[field.label] = generateCustomField(field, smartMatch)
    } else {
      record[field.label] = generateField(field)
    }
  }

  return record
}

export function generateRecords(fields, count, matchFieldFn) {
  return Array.from({ length: count }, (_, i) => generateRecord(fields, matchFieldFn, i))
}
