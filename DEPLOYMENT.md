# Running & Deploying Ashiq's Portfolio

## 1. Customizing Your Content

All editable personal details, statistics, project showcases, social URLs, CV PDF path, and contact form endpoint live in a single file:

- `src/data/portfolio.ts`

### Optional Contact Form Endpoint
By default, `contactFormEndpoint` is empty so visitors never see a fake submission confirmation—validated messages open directly in their email client or WhatsApp. To enable direct form submissions, create a free form endpoint (e.g., Formspree or Web3Forms) and paste the URL into `contactFormEndpoint` inside `src/data/portfolio.ts`.

### Optional PDF Resume
Place your PDF resume in `public/Ashiqur_Rahman_CV.pdf` and set `cvPdfUrl: '/Ashiqur_Rahman_CV.pdf'` in `src/data/portfolio.ts`.

---

## 2. Local Development

```bash
npm install
npm run dev
```

Build and preview production output locally:

```bash
npm run build
npm run preview
```

---

## 3. Free Deployment on Cloudflare Pages

This project builds to a static `dist/` directory with zero server or localhost dependencies.

### Option A: Connect via Git (Recommended)
1. Push this repository to GitHub or GitLab.
2. Open **Cloudflare Dashboard -> Workers & Pages -> Create -> Pages -> Connect to Git**.
3. Select your repository and configure the build settings:
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. Click **Save and Deploy**. Every push to `main` automatically deploys.

### Option B: Direct CLI Upload with Wrangler
```bash
npm run build
npx wrangler pages deploy dist --project-name=ashiq-portfolio
```
