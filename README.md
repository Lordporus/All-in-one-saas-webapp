# All-in-One SaaS Webapp

A full-featured SaaS marketing and product platform built with Next.js 16 and React 19. It covers everything from a polished public-facing landing page to authenticated product tools — leads management, an AI bot/receptionist feature, a courses section, and a user dashboard — all wired up to Supabase for auth and data.

The goal was to ship a production-grade SaaS frontend that didn't cut corners: proper auth flows (OTP, password reset, email sign-in), a real book-demo pipeline, and a clean component architecture that's easy to extend.

---

## Tech Stack

| Area | Choice |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion |
| UI Primitives | Radix UI, class-variance-authority |
| Auth / Backend | Supabase |
| Icons | Lucide React |

---

## Features

### Public Landing
- **Hero** — video background (`/public/webm`) with clear CTA
- **How It Works** — step-by-step walkthrough section
- **Features Deep Dive** — detailed product feature breakdown
- **Products Grid** — showcase of individual product offerings
- **Integrations Strip** — logos of supported integrations
- **Industries Served** — vertical-specific messaging
- **Testimonials** — social proof with real avatar images
- **FAQ** — expandable questions
- **Book a Demo** — modal form with full validation flow

### Auth
- Sign In / Sign Up modals
- OTP verification (`/verify-otp`)
- Forgot password + reset password flow (`/reset-password`, `/set-password`)
- Supabase session management via `AuthContext`

### Authenticated Product
- **Dashboard** — post-login home with key metrics
- **Leads** — filterable lead management table with pricing cards
- **AI Bot** — receptionist/chatbot tool with its own hero page
- **Courses** — course browser with `CourseCard` grid
- **Profile** — editable user profile page

### Other Pages
- `/about`, `/contact`, `/products`
- `/privacy`, `/terms`, `/refund-policy`

---

## Getting Started

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# then fill in your Supabase credentials

# Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment Variables

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

---

## Project Structure

```
src/
├── app/                        # Next.js App Router pages
│   ├── page.tsx                # Landing page (home)
│   ├── dashboard/              # Main authenticated dashboard
│   ├── leads/                  # Lead management tool
│   ├── bot/                    # AI bot / receptionist
│   ├── courses/                # Courses browser
│   ├── products/               # Products listing
│   ├── profile/                # User profile
│   ├── about/                  # About page
│   ├── contact/                # Contact page
│   ├── verify-otp/             # OTP verification
│   ├── reset-password/         # Password reset entry
│   ├── set-password/           # Set new password
│   └── api/route.ts            # API route handler
├── components/
│   ├── landing/                # All landing page sections
│   │   ├── Hero.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── FeaturesDeepDive.tsx
│   │   ├── ProductsGrid.tsx
│   │   ├── Testimonials.tsx
│   │   ├── FAQ.tsx
│   │   └── ...
│   ├── common/                 # Shared modals (SignIn, SignUp, BookDemo, ForgotPassword)
│   ├── auth/                   # CreateAccountModal
│   ├── leads/                  # FilterBar, PricingCard
│   ├── bot/                    # BotHero
│   ├── courses/                # CourseCard
│   ├── templates/              # AIReceptionistTemplate
│   ├── ui/                     # Button, FloatingOrbs, Reveal
│   ├── sections/               # LogoMarquee
│   ├── Navbar.tsx
│   └── Footer.tsx
├── context/
│   └── AuthContext.tsx         # Supabase auth state
├── hooks/
│   ├── useProfile.ts           # Fetch and update user profile
│   └── useHumanVerification.tsx
└── lib/
    ├── supabaseClient.ts       # Supabase client init
    └── utils.ts                # cn() and shared helpers
```

---

## Scripts

```bash
npm run dev      # Start dev server with hot reload
npm run build    # Production build
npm run start    # Start production server  
npm run lint     # ESLint check
```

---

## Deployment

Deploy to Vercel in one click. Set your `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` as environment variables in your project settings — everything else is zero-config.

---

## License

MIT
