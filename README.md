# S2 Signage Design Consultancy — Website

## ⚡ CONNECT FIREBASE (2 commands)

In the VS Code terminal (stop `npm run dev` with Ctrl+C first, or open a second terminal):

```bash
npm run login      # opens the browser — sign in with the Google account that owns the s2-signage project
npm run connect    # fetches your Firebase keys and fills in src/firebase-config.ts automatically
```

Then `npm run dev` and refresh the site — the yellow "not connected" bar disappears.

## 🚀 GO LIVE CHECKLIST (do these once)

1. **Create the Firebase project** — https://console.firebase.google.com → Add project → `s2-signage`.
2. **Register a Web app** (`</>` icon) → copy the 6 config values into
   **`src/firebase-config.ts`** (the only file you need to edit) and save.
   The yellow "not connected" bar disappears as soon as the values are correct.
3. **Build → Authentication** → Get started → enable **Email/Password** → *Users* tab →
   **Add user** (this is your admin login for `/admin/login`).
4. **Build → Firestore Database** → Create database → Production mode → region `asia-south1`.
5. *(Optional)* **Build → Storage** — only needed for PDF uploads. Logos and photos are
   stored in Firestore and work on the free Spark plan. If you enable Storage later
   (needs Blaze), run `npm run deploy:storage-rules`.
6. Put your project ID in `.firebaserc` (replace `YOUR_FIREBASE_PROJECT_ID`).
7. In this folder run:
   ```bash
   npm install
   npm install -g firebase-tools
   firebase login
   npm run deploy        # builds + uploads the site AND the Firestore rules
   ```
   You get a live URL like `https://s2-signage.web.app`.
   Check the connection any time at `/admin/login` — the "Firebase connection" box at the
   bottom shows green ticks when everything is set up, or tells you exactly which step is missing.
8. Open `https://<your-site>/admin/login`, sign in, go to **Projects** → click
   **"Import the 3 starter projects"**, then **Edit** each one and upload the
   Sumadhura / Anvita / Vasavi Atlantis logos. Changes show on the live site instantly.

After any code change later: `npm run deploy:hosting`.

### What the Admin dashboard (`/admin`) manages
- **Contact Info** — edit phone numbers, names, email, address and WhatsApp number shown on the site
- **Projects** — add / edit / delete, upload logo, photos and PDF, mark as *Featured* (home page)
- **Messages** — every Contact-form submission, with read/unread + delete
- **Uploads** — PDF/PPT files sent from the Portfolio page (publish / reject)
- **Testimonials** & **Clients** — shown on the home page

---

A full React + TypeScript + Firebase website for S2 Signage Design Consultancy, built from
your Figma reference (black/yellow brand, hero, about, services, project gallery with
before/after sliders, testimonials, contact form, and file upload for project presentations).

Tech stack: **React 18 + TypeScript + Vite + Tailwind CSS + React Router + Firebase
(Auth, Firestore, Storage)**.

---

## 1. Run it locally

```bash
npm install
cp .env.example .env      # then fill in your Firebase values (see step 2)
npm run dev                # http://localhost:5173
```

```bash
npm run build               # production build -> dist/
npm run preview             # preview the production build locally
```

---

## 2. Set up Firebase (step-by-step)

### 2.1 Create the project
1. Go to https://console.firebase.google.com → **Add project** → name it (e.g. `s2-signage`) → finish the wizard.
2. In the project, click the **Web** icon (`</>`) to register a web app, name it "S2 Signage Website".
3. Firebase will show you a config object (`apiKey`, `authDomain`, etc). Copy these into your `.env` file:

```
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

### 2.2 Enable Authentication (for the Admin dashboard)
1. Firebase Console → **Build → Authentication → Get started**.
2. Enable the **Email/Password** sign-in method.
3. Go to the **Users** tab → **Add user** → enter your admin email + password.
   This is the login you'll use at `/admin/login` on the live site.

### 2.3 Enable Firestore (database)
1. Firebase Console → **Build → Firestore Database → Create database**.
2. Choose **Production mode** and pick a region close to India (e.g. `asia-south1`).
3. Once created, go to the **Rules** tab and paste the contents of `firestore.rules`
   (already included in this project) → **Publish**.

This gives you 4 collections, created automatically the first time data is written:
- `projects` — portfolio/gallery items
- `testimonials` — client reviews
- `clients` — client/logo names shown in "Our Clients"
- `messages` — submissions from the Contact form
- `submissions` — PDF/PPT uploads from the Portfolio page, pending admin review

**The site works immediately even with empty collections** — it shows built-in sample
projects/testimonials until you add real ones, so you can launch first and fill in content later.

### 2.4 Enable Storage (for PDF/PPT uploads)
1. Firebase Console → **Build → Storage → Get started** → choose the same region as Firestore.
2. Go to the **Rules** tab → paste the contents of `storage.rules` → **Publish**.

### 2.5 Add your real content
Once logged into `/admin` on your live site, you can review and publish/reject uploaded
project files. To add or edit the actual **projects, testimonials, and client logos**
shown on the site, go to **Firestore Database → Data** in the Firebase Console and add
documents to the `projects`, `testimonials`, and `clients` collections. Field names to use
are in `src/types.ts` (e.g. a `projects` document needs `title`, `category`, `tags`,
`sector`, `description`, `beforeImage`, `afterImage`, `thumbnail`, and optionally `pdfUrl`
and `createdAt`).

> Tip: for `beforeImage`/`afterImage`/`thumbnail`, either paste an image URL or upload
> the image in **Storage → projects/** and use its download URL.

---

## 3. Deploy the site (Firebase Hosting)

```bash
npm install -g firebase-tools     # one-time
firebase login
firebase init hosting             # choose your project, public dir = dist, single-page app = Yes
npm run build
firebase deploy
```

You'll get a live URL like `https://s2-signage.web.app` immediately.

To also deploy the Firestore/Storage rules from this repo:
```bash
firebase deploy --only firestore:rules,storage:rules
```

---

## 4. Point your `.com` domain at the site

Once you've bought a domain (e.g. from GoDaddy, Namecheap, Google Domains, BigRock, etc.):

1. Firebase Console → **Hosting** → **Add custom domain**.
2. Enter your domain (e.g. `s2signage.com`) → Firebase will show you DNS records
   (usually an **A record** or **TXT record** for verification, then two **A records**).
3. Go to your domain registrar's DNS settings and add the records Firebase gives you.
4. Wait for DNS to propagate (can take a few hours up to 48 hours) and for Firebase to
   auto-provision an SSL certificate — you'll see a green checkmark in the Hosting tab
   when it's live.
5. Once connected, typing `s2signage.com` into Google/the browser will load your site
   directly, with HTTPS enabled automatically.

If you'd rather buy the domain **through Google** (Squarespace Domains, formerly Google
Domains customers are migrated there) or keep it simple, any registrar works the same way —
Firebase just needs the DNS records added.

---

## 5. Project structure

```
src/
  components/     Navbar, Footer, ProjectCard, BeforeAfterSlider, ContactForm,
                   UploadWidget, ProjectModal, TestimonialCard, ProtectedRoute...
  pages/          Home, About, Services, Projects, Portfolio, Gallery, Contact,
                   AdminLogin, AdminDashboard, NotFound
  context/        AuthContext.tsx (Firebase Auth state)
  lib/            firebase.ts (SDK init), data.ts (all Firestore/Storage calls)
  data/           seed.ts (fallback sample content shown before you add real data)
  types.ts        Shared TypeScript interfaces
firestore.rules   Firestore security rules
storage.rules     Storage security rules
firebase.json     Firebase Hosting + rules deploy config
```

## 6. What's already working end-to-end

- **Every nav link, button, and route** is wired — Home, About, Services, Projects,
  Portfolio (search + category filters), Gallery (before/after drag sliders + zoom
  lightbox), Contact (form writes to Firestore), Admin login + dashboard (protected route).
- **Contact form** saves messages to Firestore `messages` collection in real time.
- **Upload PDF / Upload PPT** buttons on the Portfolio page upload to Firebase Storage
  with a live progress bar, then create a `submissions` record for admin review.
- **Admin dashboard** (`/admin`, requires the login you created in step 2.2) lists
  submissions and contact messages, and lets you publish/reject uploads.
- **Fully responsive** — tested breakpoints for mobile, tablet, and desktop; mobile
  hamburger menu; responsive grids throughout.
- **Type-checked and production build verified** (`npm run build` succeeds with zero
  TypeScript errors).

## 7. Notes / next steps you may want

- Swap the placeholder Unsplash images and sample projects for your real project photos
  once uploaded to Firebase Storage.
- If you want visitors' uploaded PDFs to appear automatically as new portfolio cards
  (rather than needing you to manually create a `projects` doc), that's a small addition
  to the Admin "Publish" action — happy to wire that up if you want it.
- Consider adding Firebase Analytics (Console → Analytics) once the domain is live, to see
  traffic on the real `.com` domain.
