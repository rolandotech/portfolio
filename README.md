# Rolando M. Mendoza Jr. — Portfolio

A premium, award-winning developer portfolio built with React, Vite, Tailwind CSS, and Framer Motion.

## Tech Stack

- **React 19** — UI library
- **Vite** — Build tool
- **React Router** — Client-side routing
- **Tailwind CSS v4** — Utility-first styling
- **Framer Motion** — Animations & transitions
- **Lucide React** — Icon library
- **React Hook Form** — Form validation
- **React Email + Resend** — Contact form emails to Gmail
- **React Helmet Async** — SEO meta tags

## Features

- Dark theme with glassmorphism design
- Animated hero with typing effect, floating shapes, and parallax
- Skills with animated progress bars
- Experience timeline with scroll reveal
- Project cards with tilt effect, filtering, and modal
- Services showcase
- Testimonial slider
- Contact form with React Email + Resend (delivers to your Gmail)
- Loading screen, custom cursor, scroll progress bar
- Fully responsive (desktop, tablet, mobile)
- Lazy-loaded routes for performance
- SEO-friendly with React Helmet

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Contact Form Setup (Hostinger Mail)

The contact form sends messages through the Hostinger Mail API on a Vercel serverless route. The message is sent from your Hostinger mailbox.

1. In hPanel, open **Emails**, select the domain, then **Agentic Mail → API access**, and create a token.
2. Copy the mailbox resource ID for the address that should send the mail. The token setup lists the mailboxes it can use.
3. Copy `.env.example` to `.env.local`.
4. Add these variables:

```
HOSTINGER_MAIL_API_TOKEN=your_mail_api_token
HOSTINGER_MAILBOX_RESOURCE_ID=your_mailbox_resource_id
CONTACT_TO_EMAIL=you@yourdomain.com
```

5. Add the same variables in the Vercel project settings, then redeploy.
6. `CONTACT_TO_EMAIL` is the inbox that receives the form message. Use the same Hostinger address if you want it delivered to that mailbox.

**Local API testing:** Install Vercel CLI and run `vercel dev` instead of `npm run dev` so `/api/contact` works locally.

## Project Structure

```
src/
├── api/               # Vercel serverless contact endpoint
├── components/
│   ├── contact/       # Contact form
│   ├── experience/    # Timeline components
│   ├── hero/          # Hero section & floating elements
│   ├── layout/        # Navbar, Footer, Layout, Loading, Cursor
│   ├── projects/      # Project cards, filter, modal
│   ├── services/      # Service cards
│   ├── skills/        # Skill cards
│   ├── testimonials/  # Testimonial slider
│   └── ui/            # Reusable UI (Button, GlassCard, etc.)
├── data/              # Static content data
├── hooks/             # Custom React hooks
├── pages/             # Route pages
└── utils/             # Animation variants & constants
```

## License

MIT
