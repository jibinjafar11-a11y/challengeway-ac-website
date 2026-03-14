# Challenge Way AC - Next.js Website

A deployable Next.js website for Challenge Way Air Conditioning & Refrigeration Maintenance LLC.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build for production

```bash
npm install
npm run build
npm run start
```

## Deploy

### Vercel
1. Create a new Vercel project.
2. Upload this folder or connect a Git repository.
3. Framework preset: Next.js.
4. Deploy.

### Netlify
1. Create a new site from Git or upload the project.
2. Build command: `npm run build`
3. Publish directory: `.next`

## Notes
- Update contact details or service copy in `app/page.tsx`.
- Replace the metadata in `app/layout.tsx` with your final production SEO text.
