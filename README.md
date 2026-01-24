# Diro Pilates UI

Aplikasi booking untuk studio pilates yang dibangun dengan Next.js 16 dan React 19.

## Tech Stack

- **Framework**: Next.js 16.1.4
- **UI Library**: React 19
- **Styling**: Tailwind CSS 4
- **Icons**: Lucide React
- **Date Utilities**: date-fns
- **Notifications**: React Hot Toast

## Struktur Folder

```
src/
├── app/
│   ├── booking/         # Halaman booking kelas
│   ├── layout.tsx       # Layout utama aplikasi
│   └── page.tsx         # Landing page
├── components/
│   ├── booking/         # Komponen untuk fitur booking
│   ├── layout/          # Header, Footer
│   ├── section/         # Section landing page (Hero, Features, dll)
│   └── ui/              # Komponen UI reusable (Button, Input, dll)
├── data/                # Data statis
└── lib/                 # Utility functions
```

## Cara Menjalankan

### Prasyarat

- Node.js 18+
- pnpm

### Setup

1. Clone repository ini
2. Install dependencies:
   ```bash
   pnpm install
   ```
3. Copy file environment:
   ```bash
   cp .env.example .env
   ```
4. Sesuaikan `NEXT_PUBLIC_API_URL` di `.env` jika diperlukan

### Development

```bash
pnpm dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

### Production Build

```bash
pnpm build
pnpm start
```

## Environment Variables

| Variable              | Deskripsi       | Default                     |
| --------------------- | --------------- | --------------------------- |
| `NEXT_PUBLIC_API_URL` | URL backend API | `http://localhost:8080/api` |

## Scripts

| Script       | Deskripsi                      |
| ------------ | ------------------------------ |
| `pnpm dev`   | Menjalankan development server |
| `pnpm build` | Build untuk production         |
| `pnpm start` | Menjalankan production server  |
| `pnpm lint`  | Menjalankan ESLint             |
