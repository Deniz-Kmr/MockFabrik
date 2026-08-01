export const FIELD_TYPES = [
  {
    type: 'name',
    label: 'İsim',
    icon: 'Aa',
    defaultConfig: {},
  },
  {
    type: 'email',
    label: 'E-posta',
    icon: '@',
    defaultConfig: {},
  },
  {
    type: 'number',
    label: 'Sayı',
    icon: '#',
    defaultConfig: { min: 0, max: 100 },
  },
  {
    type: 'date',
    label: 'Tarih',
    icon: '📅',
    defaultConfig: {},
  },
  {
    type: 'city',
    label: 'Şehir',
    icon: '🏙',
    defaultConfig: {},
  },
  {
    type: 'phone',
    label: 'Telefon',
    icon: '📞',
    defaultConfig: {},
  },
  {
    type: 'sentence',
    label: 'Cümle',
    icon: '¶',
    defaultConfig: {},
  },
  {
    type: 'boolean',
    label: 'Evet/Hayır',
    icon: '⊘',
    defaultConfig: {},
  },
  {
    type: 'avatar',
    label: 'Avatar',
    icon: '👤',
    defaultConfig: {},
  },
  {
    type: 'uuid',
    label: 'UUID',
    icon: '{}',
    defaultConfig: {},
  },
  {
    type: 'enum',
    label: 'Seçenek Listesi',
    icon: '☰',
    defaultConfig: { options: [{ value: 'Seçenek 1', weight: null }, { value: 'Seçenek 2', weight: null }] },
  },
  {
    type: 'tcKimlikNo',
    label: 'TC Kimlik No',
    icon: '🪪',
    defaultConfig: {},
  },
  {
    type: 'vergiKimlikNo',
    label: 'Vergi Kimlik No',
    icon: '🧾',
    defaultConfig: {},
  },
  {
    type: 'turkishCompanyName',
    label: 'Türkçe Firma Adı',
    icon: '🏢',
    defaultConfig: {},
  },
  {
    type: 'turkishPhone',
    label: 'Türkçe Telefon',
    icon: '📱',
    defaultConfig: {},
  },
  {
    type: 'turkishAddress',
    label: 'Türkçe Adres',
    icon: '📍',
    defaultConfig: {},
  },
  {
    type: 'reference',
    label: 'Referans (FK)',
    icon: '🔗',
    defaultConfig: { refSchemaId: null },
  },
]

export const PRIMITIVE_TYPES = [
  {
    value: 'string',
    label: 'String',
    icon: 'Aa',
    defaultConfig: { minLength: 1, maxLength: 50 },
  },
  {
    value: 'int',
    label: 'Int',
    icon: '#',
    defaultConfig: { min: 0, max: 1000 },
  },
  {
    value: 'decimal',
    label: 'Decimal',
    icon: '#.#',
    defaultConfig: { min: 0, max: 10000, precision: 2 },
  },
  {
    value: 'bool',
    label: 'Bool',
    icon: '⊘',
    defaultConfig: {},
  },
  {
    value: 'DateTime',
    label: 'DateTime',
    icon: '📅',
    defaultConfig: { dateFrom: null, dateTo: null },
  },
  {
    value: 'guid',
    label: 'GUID',
    icon: '{}',
    defaultConfig: {},
  },
]

export const TEMPLATES = []

export const PROJECT_TEMPLATES = []
