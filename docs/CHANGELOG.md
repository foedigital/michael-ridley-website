# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

---

## [Unreleased]

### Added
- Nothing yet

### Changed
- Nothing yet

### Fixed
- Nothing yet

---

## [2025-12-19] - Session: Phases 4-9 Complete

**Session Focus:** Complete all remaining pages and polish

### Added
- `src/components/TourDates.tsx` - Full tour dates list:
  - Displays all dates from JSON data
  - Date formatting with formatDateFull utility
  - Ticket buttons with sold-out state
  - Empty state message
- `src/components/RequestShow.tsx` - "Want Me in Your City?" form:
  - City and email inputs
  - Loading and success states
  - Form validation
- `src/components/PodcastCard.tsx` - Reusable podcast card:
  - Artwork, title, description, schedule
  - Platform buttons (Spotify, Apple, YouTube)
  - Platform-specific button colors
- `src/components/ContactForm.tsx` - Contact form:
  - Name, email, subject dropdown, message fields
  - Loading and success states
  - Form validation
- `src/app/not-found.tsx` - Custom 404 page:
  - Frogman branding
  - Navigation links
- Smooth scroll for anchor links
- Focus visible styles

### Changed
- Updated `src/app/tour/page.tsx` - Full tour page with TourDates and RequestShow
- Updated `src/app/podcasts/page.tsx` - Full podcasts page with PodcastCards and Patreon section
- Updated `src/app/about/page.tsx` - Full about page with bio, headshot, "What I Do" cards
- Updated `src/app/contact/page.tsx` - Full contact page with inquiry cards and ContactForm

### Technical Decisions Made
- **Platform-specific colors:** Used Spotify green, Apple purple, YouTube red for buttons
- **Consistent card styling:** White background, rounded corners, shadow-sm across all cards
- **Form state management:** Loading, success, idle states for all forms

### Notes
- Website is complete and ready for deployment
- Replace placeholder content with real data (podcast URLs, tour dates)
- Connect contact form to backend service (Formspree/Netlify Forms)

---

## [2025-12-19] - Session: Phase 3 Homepage

**Session Focus:** Homepage with Hero, Tour Preview, Podcast Preview, Newsletter

### Added
- `src/components/Hero.tsx` - Full viewport hero section:
  - Background image with dark overlay
  - Name and tagline
  - Two CTA buttons (See Me Live, Listen to Podcast)
  - Scroll indicator animation
- `src/components/TourPreview.tsx` - Tour dates preview:
  - Shows 3 upcoming dates from JSON data
  - Venue, city, date formatting
  - Ticket buttons with sold-out state
  - "View All Dates" link
- `src/components/PodcastPreview.tsx` - Podcast section:
  - Show artwork image
  - Description text
  - Platform links (Spotify, Apple Podcasts, YouTube)
  - "All Podcasts" button
- `src/components/Newsletter.tsx` - Newsletter signup:
  - Email input with validation
  - Loading and success states
  - Error messages
  - "Join the Swamp" Frogman branding
- Copied 10 client images to `public/images/`

### Changed
- Updated `src/app/page.tsx` to use new homepage components

### Technical Decisions Made
- **Next.js Image component:** Used for optimized image loading
- **Client components for interactivity:** Newsletter uses "use client" for form state
- **JSON data for tour dates:** Easy to update without code changes

### Notes for Next Session
- Begin Phase 4: Tour Page with full tour dates list

---

## [2025-12-19] - Session: Phase 2 Layout Components

**Session Focus:** Header and Footer components

### Added
- `src/components/Header.tsx` - Responsive header component:
  - Fixed position with backdrop blur
  - Logo/site name linking to home
  - Desktop navigation links (Tour, Podcasts, About, Contact)
  - "Get Tickets" CTA button with gold accent
  - Mobile hamburger menu with toggle
  - Menu closes on link click
- `src/components/Footer.tsx` - Footer component:
  - Brand name and tagline
  - Quick navigation links
  - Social media icons (Instagram, YouTube)
  - Booking email link
  - Dynamic copyright year

### Changed
- Updated `layout.tsx` to include Header and Footer
- Added `pt-16` wrapper for content to account for fixed header

### Technical Decisions Made
- **Client component for Header:** Used "use client" directive for mobile menu state
- **SVG icons inline:** Embedded social icons directly instead of external library for simplicity
- **Fixed header:** Provides consistent navigation across pages

### Notes for Next Session
- Begin Phase 3: Homepage with Hero, tour preview, podcast section, newsletter

---

## [2025-12-19] - Session: Phase 1 Project Scaffold

**Session Focus:** Initial project setup and scaffold

### Added
- Initialized Next.js 14 project with TypeScript
- Configured Tailwind CSS with brand colors
- Created folder structure:
  - `src/app/` - App Router pages
  - `src/app/tour/` - Tour page
  - `src/app/podcasts/` - Podcasts page
  - `src/app/about/` - About page
  - `src/app/contact/` - Contact page
  - `src/components/` - Reusable components (empty)
  - `src/lib/` - Utilities (empty)
  - `public/images/` - Static images
  - `content/` - JSON data files
  - `docs/` - Project documentation
- Created `layout.tsx` with Michael Ridley metadata and SEO tags
- Created `globals.css` with brand colors:
  - Primary: #1B5E20 (Deep Frog Green)
  - Accent: #FFD700 (Gold)
  - Typography: Inter (body), Bebas Neue (display)
- Created placeholder pages for all 5 routes:
  - Home (/)
  - Tour (/tour)
  - Podcasts (/podcasts)
  - About (/about)
  - Contact (/contact)
- Created PROJECT_STATE.md for tracking
- Created CHANGELOG.md (this file)

### Technical Stack Chosen
- **Next.js 14:** App Router, TypeScript, optimized for Vercel deployment
- **Tailwind CSS:** Utility-first CSS with custom brand colors
- **Fonts:** Inter (body), Bebas Neue (headings)

### Notes for Next Session
- Run Phase 1 tests (dev server, build, lint)
- Begin Phase 2: Header and Footer components
- Copy client images from /Images folder to public/images

---

<!--
Template for new entries:

## [YYYY-MM-DD] - Session: [Brief Description]

**Session Duration:**
**Focus Area:**

### Added
-

### Changed
-

### Fixed
-

### Technical Decisions Made
-

### Notes for Next Session
-

-->
