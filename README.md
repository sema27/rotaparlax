# Rota Parlax World Turizm

Rota Parlax World Turizm için hazırlanmış modern, responsive ve SEO uyumlu turizm web sitesi.

Site; Sakarya çıkışlı günübirlik ve konaklamalı turları listelemek, tur detaylarını göstermek, kullanıcıların filtreleme yapmasını sağlamak ve WhatsApp üzerinden hızlı rezervasyon/teklif talebi almak için geliştirilmiştir.

## Özellikler

- Modern React + Vite altyapısı
- Responsive tasarım
- Tur listeleme ve detay modalı
- Gelişmiş filtreleme paneli
- Popüler destinasyonlar bölümü
- Hakkımızda ve iletişim sayfaları
- WhatsApp yönlendirmeli iletişim ve teklif formları
- SEO meta etiketleri
- Open Graph ve Twitter kart desteği
- Sitemap, robots.txt ve manifest dosyaları
- Vercel deployment uyumu

## Kullanılan Teknolojiler

- React
- TypeScript
- Vite
- Tailwind CSS
- Motion
- Lucide React
- Vercel

## Proje Yapısı

```txt
.
├── public/
│   ├── tours/
│   ├── favicon.svg
│   ├── og-image.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   └── site.webmanifest
├── src/
│   ├── components/
│   ├── data/
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   └── types.ts
├── index.html
├── package.json
├── vite.config.ts
├── vercel.json
└── tsconfig.json
```

## Kurulum

Projeyi bilgisayarına klonla:

```bash
git clone REPO_URL
cd rotaparlax
```

Bağımlılıkları yükle:

```bash
npm install
```

Geliştirme sunucusunu başlat:

```bash
npm run dev
```

Tarayıcıda aç:

```txt
http://localhost:3000
```

## Build Alma

Projeyi production için derlemek:

```bash
npm run build
```

Derlenen dosyalar `dist/` klasörüne oluşturulur.

Production build’i lokal olarak önizlemek:

```bash
npm run preview
```

## Kontrol / Lint

TypeScript kontrolü için:

```bash
npm run lint
```

## Ortam Değişkenleri

Projede `.env.example` dosyası bulunmaktadır.

Gerekirse `.env.local` dosyası oluşturup aşağıdaki değişkenleri tanımlayabilirsiniz:

```env
GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
APP_URL="https://www.rotaparlax.com"
```

Not: Mevcut web sitesi temel işleyişinde WhatsApp yönlendirmeleri kullanmaktadır. Gemini API anahtarı yalnızca ilgili AI özellikleri aktif kullanılacaksa gereklidir.

## Deploy

Bu proje Vercel ile deploy edilmeye uygundur.

Vercel üzerinden deploy etmek için:

1. Projeyi GitHub reposuna yükleyin.
2. Vercel hesabınızdan yeni proje oluşturun.
3. GitHub reposunu seçip bağlayın.
4. Framework olarak Vite otomatik algılanacaktır.
5. Deploy işlemini başlatın.

## Canlı Site

```txt
https://www.rotaparlax.com
```

## Lisans

Bu proje Rota Parlax World Turizm için özel olarak hazırlanmıştır. İzinsiz ticari kullanım veya kopyalama yapılamaz.
