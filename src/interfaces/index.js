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

export const TEMPLATES = [
  {
    id: 'tpl-user-profile',
    name: 'Kullanıcı Profili',
    description: 'İsim, e-posta, telefon, avatar ve şehir bilgilerinden oluşan temel kullanıcı şeması.',
    fields: [
      { label: 'İsim', type: 'name' },
      { label: 'E-posta', type: 'email' },
      { label: 'Telefon', type: 'phone' },
      { label: 'Avatar', type: 'avatar' },
      { label: 'Şehir', type: 'city' },
    ],
    recordCount: 50,
  },
  {
    id: 'tpl-product',
    name: 'Ürün (E-ticaret)',
    description: 'Ürün adı, fiyat, stok ve kategori alanlarıyla e-ticaret ürün şeması.',
    fields: [
      { label: 'Ürün Adı', type: 'name' },
      { label: 'Fiyat', type: 'number', min: 10, max: 5000 },
      { label: 'Stok', type: 'number', min: 0, max: 500 },
      { label: 'Kategori', type: 'enum', options: [
        { value: 'Elektronik', weight: 30 },
        { value: 'Giyim', weight: 25 },
        { value: 'Ev & Yaşam', weight: 20 },
        { value: 'Spor', weight: 15 },
        { value: 'Kitap', weight: 10 },
      ]},
    ],
    recordCount: 100,
  },
  {
    id: 'tpl-blog-post',
    name: 'Blog Yazısı',
    description: 'Başlık, yazar, tarih ve içerik alanlarıyla blog yazısı şeması.',
    fields: [
      { label: 'Başlık', type: 'sentence' },
      { label: 'Yazar', type: 'name' },
      { label: 'Yayın Tarihi', type: 'date' },
      { label: 'İçerik', type: 'sentence' },
    ],
    recordCount: 25,
  },
]

export const PROJECT_TEMPLATES = [
  {
    id: 'ptpl-osb-erp-lite',
    name: 'OsbErpLite',
    description: 'Birbirine referansla bağlı 10 şemadan oluşan ERP demo projesi. Department, Position, Employee, Warehouse, BusinessPartner, Product, PurchaseOrder, PurchaseOrderLine, SalesOrder, SalesOrderLine, StockMovement ve LeaveRequest şemalarını içerir.',
    schemaNames: [
      'Department', 'Position', 'Employee', 'Warehouse', 'BusinessPartner',
      'Product', 'PurchaseOrder', 'PurchaseOrderLine', 'SalesOrder', 'SalesOrderLine',
      'StockMovement', 'LeaveRequest',
    ],
    schemas: {
      Department: {
        recordCount: 8,
        fields: [
          { label: 'Name', type: 'name' },
          { label: 'ManagerId', type: 'reference', refSchemaName: 'Employee', nullable: true },
        ],
      },
      Position: {
        recordCount: 12,
        fields: [
          { label: 'Title', type: 'name' },
          { label: 'Level', type: 'number', min: 1, max: 10 },
        ],
      },
      Employee: {
        recordCount: 50,
        fields: [
          { label: 'FullName', type: 'name' },
          { label: 'NationalId', type: 'tcKimlikNo' },
          { label: 'DepartmentId', type: 'reference', refSchemaName: 'Department' },
          { label: 'PositionId', type: 'reference', refSchemaName: 'Position' },
          { label: 'ManagerId', type: 'reference', refSchemaName: 'Employee', nullable: true },
          { label: 'HireDate', type: 'date' },
          { label: 'Salary', type: 'number', min: 15000, max: 80000 },
          { label: 'Status', type: 'enum', options: [
            { value: 'Active', weight: 80 },
            { value: 'OnLeave', weight: 10 },
            { value: 'Resigned', weight: 7 },
            { value: 'Terminated', weight: 3 },
          ]},
        ],
      },
      Warehouse: {
        recordCount: 5,
        fields: [
          { label: 'Name', type: 'name' },
          { label: 'Location', type: 'turkishAddress' },
        ],
      },
      BusinessPartner: {
        recordCount: 30,
        fields: [
          { label: 'Name', type: 'turkishCompanyName' },
          { label: 'TaxNumber', type: 'vergiKimlikNo' },
          { label: 'Type', type: 'enum', options: [
            { value: 'Customer', weight: 40 },
            { value: 'Supplier', weight: 40 },
            { value: 'Both', weight: 20 },
          ]},
          { label: 'Email', type: 'email' },
          { label: 'Phone', type: 'turkishPhone' },
          { label: 'Address', type: 'turkishAddress' },
          { label: 'City', type: 'city' },
          { label: 'IsActive', type: 'boolean' },
        ],
      },
      Product: {
        recordCount: 40,
        fields: [
          { label: 'Name', type: 'name' },
          { label: 'SKU', type: 'uuid' },
          { label: 'UnitPrice', type: 'number', min: 5, max: 5000 },
          { label: 'StockQuantity', type: 'number', min: 0, max: 1000 },
          { label: 'WarehouseId', type: 'reference', refSchemaName: 'Warehouse' },
        ],
      },
      PurchaseOrder: {
        recordCount: 20,
        fields: [
          { label: 'SupplierId', type: 'reference', refSchemaName: 'BusinessPartner' },
          { label: 'OrderDate', type: 'date' },
          { label: 'Status', type: 'enum', options: [
            { value: 'Completed', weight: 60 },
            { value: 'Pending', weight: 25 },
            { value: 'Cancelled', weight: 15 },
          ]},
          { label: 'ApprovedByEmployeeId', type: 'reference', refSchemaName: 'Employee', nullable: true },
          { label: 'TotalAmount', type: 'number', min: 1000, max: 500000 },
        ],
      },
      PurchaseOrderLine: {
        recordCount: 60,
        fields: [
          { label: 'PurchaseOrderId', type: 'reference', refSchemaName: 'PurchaseOrder' },
          { label: 'ProductId', type: 'reference', refSchemaName: 'Product' },
          { label: 'Quantity', type: 'number', min: 1, max: 100 },
          { label: 'UnitPrice', type: 'number', min: 5, max: 5000 },
        ],
      },
      SalesOrder: {
        recordCount: 25,
        fields: [
          { label: 'CustomerId', type: 'reference', refSchemaName: 'BusinessPartner' },
          { label: 'OrderDate', type: 'date' },
          { label: 'Status', type: 'enum', options: [
            { value: 'Completed', weight: 55 },
            { value: 'Pending', weight: 30 },
            { value: 'Cancelled', weight: 15 },
          ]},
          { label: 'ApprovedByEmployeeId', type: 'reference', refSchemaName: 'Employee', nullable: true },
          { label: 'TotalAmount', type: 'number', min: 500, max: 300000 },
        ],
      },
      SalesOrderLine: {
        recordCount: 75,
        fields: [
          { label: 'SalesOrderId', type: 'reference', refSchemaName: 'SalesOrder' },
          { label: 'ProductId', type: 'reference', refSchemaName: 'Product' },
          { label: 'Quantity', type: 'number', min: 1, max: 50 },
          { label: 'UnitPrice', type: 'number', min: 5, max: 5000 },
        ],
      },
      StockMovement: {
        recordCount: 80,
        fields: [
          { label: 'ProductId', type: 'reference', refSchemaName: 'Product' },
          { label: 'Quantity', type: 'number', min: 1, max: 200 },
          { label: 'MovementType', type: 'enum', options: [
            { value: 'In', weight: 55 },
            { value: 'Out', weight: 45 },
          ]},
          { label: 'Date', type: 'date' },
          { label: 'Note', type: 'sentence' },
        ],
      },
      LeaveRequest: {
        recordCount: 30,
        fields: [
          { label: 'EmployeeId', type: 'reference', refSchemaName: 'Employee' },
          { label: 'StartDate', type: 'date' },
          { label: 'EndDate', type: 'date' },
          { label: 'Reason', type: 'sentence' },
          { label: 'Status', type: 'enum', options: [
            { value: 'Approved', weight: 60 },
            { value: 'Pending', weight: 25 },
            { value: 'Rejected', weight: 15 },
          ]},
          { label: 'ApprovedByEmployeeId', type: 'reference', refSchemaName: 'Employee', nullable: true },
        ],
      },
    },
    generationOrderNames: [
      'Department', 'Position', 'Warehouse', 'BusinessPartner',
      'Employee', 'Product',
      'PurchaseOrder', 'PurchaseOrderLine',
      'SalesOrder', 'SalesOrderLine',
      'StockMovement', 'LeaveRequest',
    ],
  },
]
