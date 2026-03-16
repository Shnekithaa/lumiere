# LUMIERE

A luxury e-commerce front-end experience built with React and Vite.

LUMIERE is designed as an editorial-meets-commerce storefront: smooth motion, immersive layouts, and premium product storytelling, paired with practical shopping interactions like cart, quick view, checkout flow, and account access.

## Highlights

- Elegant, component-driven storefront architecture
- Editorial sections for brand storytelling and campaign-style content
- Product browsing experience with quick-view and detail pages
- Cart flyout and checkout flow with Stripe integration
- Firebase-powered authentication foundation
- Responsive UI with custom interactions and motion

## Tech Stack

- React 19
- Vite 7
- React Router 7
- Framer Motion
- Firebase Auth
- Stripe (client-side integration)
- Tailwind CSS 4 (with Vite plugin)

## Project Structure

```
src/
	components/       # reusable UI building blocks
	pages/            # route-level pages
	context/          # app-wide state/providers
	config/           # service configuration (Firebase)
	assets/           # static app assets
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Shnekithaa/lumiere.git
cd lumiere
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a local env file from the template:

```bash
cp .env.example .env
```

Then replace the placeholder values in `.env` with your own Stripe and Firebase credentials.

### 4. Run the app

```bash
npm run dev
```

The app will run locally at the URL shown by Vite (typically `http://localhost:5173`).

## Available Scripts

- `npm run dev` - start development server
- `npm run build` - build production assets
- `npm run preview` - preview production build locally
- `npm run lint` - run ESLint checks

## Deployment

This project is ready for deployment on platforms like Vercel and includes a `vercel.json` configuration.

## Security Notes

- `.env` and environment-specific secret files are gitignored.
- `.env.example` intentionally contains placeholders only.
- Never commit private API keys or service-account files.

## Author

Created by Shnekithaa.
