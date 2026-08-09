<div align="center">

<h1>MockFabrik</h1>

<p>
  Blok tabanli arayuzle sema tanimla, <strong>@faker-js/faker</strong> ile gercekci sahte veri uret,
  JSON / CSV / SQL formatlarinda disa aktar. %100 frontend, backend yok.
</p>

<p>
  <a href="https://deniz-kmr.github.io/MockFabrik/"><strong>Canli Demo</strong></a>
</p>

<p>
  <img src="https://img.shields.io/badge/React-18-149ECA?style=for-the-badge&logo=react&logoColor=white" alt="React 18" />
  <img src="https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Faker.js-9-2B8A3E?style=for-the-badge" alt="Faker.js" />
</p>

<p>
  <img src="https://img.shields.io/badge/Storage-LocalStorage-F59E0B?style=flat-square" alt="LocalStorage" />
  <img src="https://img.shields.io/badge/Router-HashRouter-CA4245?style=flat-square&logo=reactrouter&logoColor=white" alt="HashRouter" />
  <img src="https://img.shields.io/badge/DnD-dnd--kit-111827?style=flat-square" alt="dnd-kit" />
  <img src="https://img.shields.io/badge/Deploy-GitHub_Pages-222222?style=flat-square&logo=github&logoColor=white" alt="GitHub Pages" />
  <img src="https://img.shields.io/badge/License-MIT-16A34A?style=flat-square" alt="MIT License" />
</p>

</div>

---

## Proje Hakkinda

MockFabrik, gelistiricilerin blok tabanli bir arayuzle sema tanimlayip gercekci sahte veri urettigi,
uretilen veriyi kart gorunumunde sundugu ve JSON / CSV / SQL formatlarinda disa aktarabildigi
%100 frontend bir React uygulamasidir.

Backend yoktur, tum veri LocalStorage uzerinde saklanir ve GitHub Pages uzerinde statik olarak yayinlanir.

Temel kullanim alanlari:

- API endpoint testleri icin hizli mock veri uretimi
- Demo ve sunum icin gercekci ornek veri hazirlama
- Veritabani tablolarini doldurmak icin SQL INSERT uretimi
- Birbirine FK ile bagli coklu sema projeleri olusturma

## Ana Sayfa

<p align="center">
  <img
    src="docs/images/home.png"
    alt="MockFabrik ana sayfa"
    width="100%"
  />
</p>

## Sema Olusturucu

<p align="center">
  <img
    src="docs/images/builder-with-preview.png"
    alt="MockFabrik sema olusturucu ve canli onizleme"
    width="100%"
  />
</p>

Sema Olusturucu ile alanlari ekle, surukle-birak ile sirala ve canli onizlemede
uretilecek verinin nasil gorunecegini aninda gor.

Her alan icin manuel deger listesi tanimlanabilir: ilk N kayit kullanicinin
girdigi degerlerle, kalan kayitlar otomatik olarak uretilir.

## Alan Tipleri

<table>
  <tr>
    <td width="50%">
      <img
        src="docs/images/field-type-selector.png"
        alt="Hazir alan tipleri"
        width="100%"
      />
    </td>
    <td width="50%">
      <img
        src="docs/images/custom-field-editor.png"
        alt="Ozel alan editoru"
        width="100%"
      />
    </td>
  </tr>
</table>

**17 hazir alan tipi:** Isim, E-posta, Sayi, Tarih, Sehir, Telefon, Cumle,
Evet/Hayir, Avatar, UUID, Secenek Listesi, TC Kimlik No, Vergi Kimlik No,
Turkce Firma Adi, Turkce Telefon, Turkce Adres, Referans (FK)

**Ozel Alan (Custom Field):** Kendi alanini tanimla, primitive tip sec
(string, int, decimal, bool, DateTime, guid), Akilli veya Ham modda uret.
Akilli mod alan adina bakarak anlamsal deger uretir.

## Sonuc Gorunumu

<p align="center">
  <img
    src="docs/images/result-cards.png"
    alt="MockFabrik sonuc kartlari"
    width="100%"
  />
</p>

Uretilen veriler kart gorunumunde sunulur. Her kayit ayri bir kartta,
alan adlari ve degerleri duzgun hizalanmis sekilde goruntulenir.

## Export

<table>
  <tr>
    <td width="50%">
      <img
        src="docs/images/export-json.png"
        alt="MockFabrik JSON export"
        width="100%"
      />
    </td>
    <td width="50%">
      <img
        src="docs/images/export-csv.png"
        alt="MockFabrik CSV export"
        width="100%"
      />
    </td>
  </tr>
</table>

<p align="center">
  <img
    src="docs/images/export-sql.png"
    alt="MockFabrik SQL export"
    width="100%"
  />
</p>

Uc formatta disa aktarim:

| Format | Icerik |
|---|---|
| **JSON** | Pretty-print JSON dizisi |
| **CSV** | Baslik satiri + virgul ayirmali degerler |
| **SQL** | CREATE TABLE + INSERT INTO ifadeleri |

Her format icin kopyala ve dosya olarak indir butonlari bulunur.
Proje genelinde toplu export, FK sirasina uygun SQL uretir.

## Sablon Galerisi

<p align="center">
  <img
    src="docs/images/template-gallery.png"
    alt="MockFabrik sablon galerisi"
    width="100%"
  />
</p>

Hazir sema sablonlariyla hizlica basla:

- **Kullanici Profili** — isim, e-posta, telefon, avatar, sehir
- **Urun (E-ticaret)** — urun adi, fiyat, stok, kategori
- **Blog Yazisi** — baslik, yazar, tarih, icerik
- **Siparis** — musteri, tarih, tutar, durum, kargo
- **Calisan** — ad, e-posta, telefon, departman, maas, ise giris tarihi

## Bos Durum Yonetimi

<p align="center">
  <img
    src="docs/images/my-schemas.png"
    alt="MockFabrik semalarim bos durum"
    width="100%"
  />
</p>

Tum listeler bos oldugunda kullaniciyi yonlendiren mesajlar ve aksiyon butonlari gosterilir.

## Ozellikler

- **Sema Olusturucu** — surukle-birak ile alan siralama, 17 hazir alan tipi
- **Ozel Alan (Custom Field)** — kendi alanini tanimla, primitive tip sec, Akilli/Ham mod
- **Manuel Deger Listesi** — kismi manuel + kismi otomatik karma uretim
- **Secenekler ve Agirliklar** — enum alanlarda yuzdelik dagilim tanimla
- **Proje ve Coklu Sema** — birden fazla semayi grupla, FK bagimliliklariyla tutarli veri uret
- **Canli Onizleme** — daktilo efektiyle akan ornek veri
- **Export** — JSON, CSV, SQL (CREATE TABLE + INSERT) formatlari
- **Proje Genelinde Toplu Export** — tum semalarin verisini tek dosyada, FK sirasina uygun
- **Sablon Galerisi** — hazir sema sablonlariyla hizli baslangic
- **LocalStorage CRUD** — semalari ve projeleri kaydet, duzenle, sil

## Kullanilan Teknolojiler

| Alan | Teknoloji |
|---|---|
| UI | React 18 |
| Build Tool | Vite |
| Stil | Tailwind CSS |
| Veri Uretimi | @faker-js/faker |
| Surukle-Birak | @dnd-kit |
| Routing | react-router-dom (HashRouter) |
| Kalicilik | LocalStorage |
| Deploy | GitHub Pages |

## Proje Yapisi

```text
src/
├── components/
│   ├── SchemaBuilder/    FieldBlock, FieldTypeSelector, LivePreview, ...
│   ├── ProjectBuilder/   ProjectForm, SchemaOrderList
│   ├── ResultView/       CardGrid, JsonViewer, CsvView, SqlView, ExportPanel
│   ├── TemplateGallery/  TemplateCard
│   └── ui/               Button, Slider, Modal
├── pages/
│   ├── HomePage.jsx
│   ├── SchemaBuilderPage.jsx
│   ├── ResultPage.jsx
│   ├── ProjectResultPage.jsx
│   ├── MySchemasPage.jsx
│   ├── MyProjectsPage.jsx
│   └── TemplateGalleryPage.jsx
├── interfaces/           FIELD_TYPES, TEMPLATES sabitleri
├── hooks/                useLocalStorage, useSchemas, useProjects
└── utils/                fakerGenerators, exportFormatters, referenceResolver, smartFieldMatcher
```

## Yerel Kurulum

Gereksinimler: Node.js ve npm

```bash
git clone https://github.com/Deniz-Kmr/MockFabrik.git
cd MockFabrik
npm install
npm run dev
```

Tarayicida `http://localhost:5173/MockFabrik/` adresine git.

## NPM Komutlari

| Komut | Aciklama |
|---|---|
| `npm run dev` | Vite development sunucusunu baslatir |
| `npm run build` | Production build olusturur |
| `npm run preview` | Production build ciktisini yerel olarak sunar |

## Deploy

GitHub Pages uzerinde statik olarak yayinlanir.
`vite.config.js` icinde `base: '/MockFabrik/'` ayarlidir.

## Lisans

MIT

---

<div align="center">

Developed by <strong>Deniz Celik</strong>

</div>
