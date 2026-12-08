# Eren Uçan — Portfolyo

Junior front-end developer portfolyosu. Kişisel tanıtım, seçili işler, yetenekler, küçük deneyler ve iletişim tek sayfada; KozaNOVA Gayrimenkul için ayrı bir case study ve indirilebilir CV sayfası.

**Canlı:** https://erenstranze.github.io/portfolyo/

## Stack

- Next.js 16 (App Router, statik export)
- React 19
- TypeScript
- Tailwind CSS 4
- Motion
- Playwright (ekran görüntüsü ve CV PDF üretimi)

## Geliştirme

```bash
npm install
npm run dev
```

`http://localhost:3000` adresinde açılır.

## Komutlar

| Komut | Açıklama |
| --- | --- |
| `npm run dev` | Geliştirme sunucusu |
| `npm run build` | Statik siteyi `out/` klasörüne üretir |
| `npm run lint` | TypeScript tip kontrolü |
| `npm run cv` | CV sayfasından `public/cv/eren-ucan-cv.pdf` üretir (önce `npm run build` ve yerel sunucu gerekir) |
| `npm run og` | `public/og-image.png` sosyal paylaşım görselini yeniler |
| `npm run capture` | KozaNOVA ekran görüntülerini yakalar; `PREVIEW_URL` verilirse portfolyo görselini de yeniler |

Yerel üretim önizlemesi (base path olmadan):

```bash
npm run build
npx serve out
PREVIEW_URL=http://localhost:3000/ npm run cv
```

Ekran görüntüsü betikleri Google Chrome'un kurulu olmasını bekler.

## Yayın

Site GitHub Pages'e GitHub Actions ile yayınlanır (`.github/workflows/deploy.yml`). `main` dalına yapılan her push yeni bir sürüm yayınlar.

Yayın yolu otomatik hesaplanır:

- Depo adı `portfolyo` ise site `https://erenstranze.github.io/portfolyo/` altında yayınlanır ve `NEXT_PUBLIC_BASE_PATH=/portfolyo` olarak ayarlanır.
- Depo adı `erenstranze.github.io` ise kök adreste yayınlanır ve base path boş kalır.

GitHub deposunda **Settings → Pages → Source** ayarının **GitHub Actions** olduğundan emin olun. Farklı bir alan adı kullanılırsa `NEXT_PUBLIC_SITE_URL` ortam değişkeniyle canonical ve Open Graph adresleri güncellenebilir.

## İçerik

- `lib/site.ts` — kişisel bilgiler, yetenekler, projeler ve zaman çizelgesi
- `app/(site)/` — ana sayfa ve KozaNOVA case study
- `app/cv/` — CV sayfası
- `app/globals.css` — tasarım sistemi, responsive ve print stilleri
- `public/images/` — optimize edilmiş WebP görseller
- `scripts/` — ekran görüntüsü, OG görseli ve PDF üretim betikleri

Eski statik site `legacy/` klasöründe referans olarak duruyor.
