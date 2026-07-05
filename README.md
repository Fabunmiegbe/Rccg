# RCCG NewSong Parish — Website + Admin Dashboard

Full-stack church website. Next.js (App Router) + Tailwind CSS on the frontend,
Firebase (Firestore + Auth) on the backend. **Nothing is hardcoded** — every
piece of homepage copy, service times, announcements, departments, and form
submissions lives in Firestore and is editable from `/admin`.

## 1. Project Structure

```
rccg-newsong-parish/
├── src/
│   ├── app/
│   │   ├── page.jsx                 → Home (hero, service times, map, announcements)
│   │   ├── about/page.jsx
│   │   ├── departments/page.jsx     → public department list
│   │   ├── contact/page.jsx
│   │   ├── connect/page.jsx         → Visitor form + Department Join form
│   │   ├── admin/
│   │   │   ├── login/page.jsx
│   │   │   ├── page.jsx             → dashboard overview / metrics
│   │   │   ├── content/page.jsx     → CMS: edit homepage text, times, banner, announcements
│   │   │   ├── departments/page.jsx → CRUD departments
│   │   │   └── submissions/
│   │   │       ├── visitors/page.jsx
│   │   │       └── departments/page.jsx
│   │   └── layout.jsx
│   ├── components/                  → Navbar, Footer, AdminNav, ProtectedRoute, FormStatus
│   ├── context/AuthContext.js       → Firebase Auth wrapper
│   └── lib/
│       ├── firebase.js              → Firebase app init
│       └── firestore.js             → all reads/writes go through here
├── firestore.rules
└── package.json
```

## 2. Firestore Schema

| Collection              | Doc shape                                                                                  | Notes |
|--------------------------|----------------------------------------------------------------------------------------------|-------|
| `siteContent/homepage`   | `{ heroTagline, heroSubtext, heroImageUrl, ctaText, aboutText, address, mapEmbedUrl, serviceTimes: [{day,time,label}], announcements: [{title,date,body}] }` | Single document, edited from Admin → Homepage Content |
| `departments/{id}`       | `{ name, description, active, createdAt }`                                                    | Powers both the public dropdown and department list page |
| `visitorSubmissions/{id}`| `{ fullName, email, phone, address, howHeard, prayerRequest, createdAt }`                     | Created by the public Connect page |
| `departmentSubmissions/{id}` | `{ fullName, email, phone, department, reason, createdAt }`                              | Created by the public Connect page |

Security rules (`firestore.rules`) let the public site **read** site content
and departments, and **create** (but not read/edit) submissions. Only signed-in
admins can read submissions or write CMS content — see the file for the exact
rules.

## 3. Local Setup

1. **Create a Firebase project** at https://console.firebase.google.com
   - Enable **Firestore Database** (start in production mode).
   - Enable **Authentication → Email/Password** and add yourself as a user
     (Authentication → Users → Add user). This is your admin login.
   - In Project Settings → General → "Your apps", add a Web App and copy the config values.
2. Copy `.env.local.example` to `.env.local` and fill in the Firebase config values.
3. Install dependencies and run locally:
   ```bash
   npm install
   npm run dev
   ```
4. Deploy the Firestore rules (requires Firebase CLI):
   ```bash
   npm install -g firebase-tools
   firebase login
   firebase init firestore   # point it at this project, use the existing firestore.rules
   firebase deploy --only firestore:rules
   ```
5. Seed initial content: log in at `/admin/login`, then go to
   **Homepage Content** and **Departments** to enter your church's real text,
   service times, banner image, and departments. The site falls back to
   placeholder content until you do this, so nothing looks broken.

## 4. Deploying (matches your usual GitHub → Vercel workflow)

Since this is a full Next.js app (not a single HTML file), the flow is:

1. Push this whole `rccg-newsong-parish` folder to a **new GitHub repository**
   (GitHub's web "Add file → Upload files" works fine here too — just drag
   in the whole folder/zip and let GitHub commit it).
2. In Vercel: **New Project → Import** that GitHub repo. Vercel auto-detects
   Next.js, so you don't need to configure build settings.
3. In Vercel → Project → Settings → **Environment Variables**, add the same
   six `NEXT_PUBLIC_FIREBASE_*` values from your `.env.local`.
4. Deploy. Every future GitHub push auto-redeploys, same as your other projects.

**Important difference from your single-file HTML sites:** this project needs
`npm install` / a build step (Vercel does this automatically on deploy), so
you can't just drag one `index.html` file in — you need the whole folder
pushed to GitHub as a proper repo.

## 5. Banner / media images

For the hero banner image and any future photos, the CMS field just takes a
URL — so upload the image to **Cloudinary** (like you're already doing for
the drama ministry site) and paste the resulting URL into
Admin → Homepage Content → Banner Image URL.

## 6. Admin access

- Only emails you manually add in Firebase Authentication can log in — there's
  no public sign-up page, by design.
- To add a second admin (e.g. a co-pastor or media team lead), go to
  Firebase Console → Authentication → Users → Add user.
