# SkillPath — Website Enhancement Assignment

A responsive multi-page React app built with reusable components and React Router, for
the Lenovo LEAP NextGen Scholar Program assignment.

**Concept:** SkillPath is a peer-to-peer skill-trading platform — you teach what you
know, learn what you don't, no money involved.

## Run it

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Structure

```
src/
  components/
    Navbar.jsx          shared nav, active-link highlighting, mobile toggle (useState)
    Footer.jsx           shared footer, nav links + contact info
    HeroSection.jsx       landing hero with animated SVG "path" graphic
    FeatureCard.jsx       reusable card (number/icon + title + description) — used on
                          both LandingPage ("How it works") and AboutPage ("Principles")
    TestimonialSection.jsx  maps an array of testimonials into cards
    CTABanner.jsx         reusable call-to-action band
  pages/
    LandingPage.jsx       Hero + FeatureCard steps + Testimonials + CTABanner + Footer
    AboutPage.jsx         mission copy + FeatureCard principles + Footer
    ContactPage.jsx       controlled form (Name/Email/Subject/Message) with validation
    NotFoundPage.jsx      custom 404 with link back home
  App.jsx                 route table
  main.jsx                 entry point, wraps App in BrowserRouter
```

## Routes

| Path        | Page          |
|-------------|---------------|
| `/`         | LandingPage   |
| `/about`    | AboutPage     |
| `/contact`  | ContactPage   |
| `*`         | NotFoundPage  |

## Contact form behavior

- Controlled inputs via a single `formData` object in `useState`
- `handleSubmit` calls `e.preventDefault()` — no page reload
- All four fields are required; email also gets a basic format check
- Per-field inline errors via an `errors` state object
- On success, the form is replaced with a confirmation message and a
  "Send another message" reset

## Concepts covered

React components · component reusability · props · `useState` · controlled forms ·
event handling · conditional rendering · React Router · page navigation · layout
composition · dynamic rendering (`.map()` over steps / testimonials / principles)
