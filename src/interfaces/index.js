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
]

export const TEMPLATES = []
