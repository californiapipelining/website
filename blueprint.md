# Project Blueprint

## Overview

This project is a Next.js website for a pipelining company. The website will be built with a focus on luxury design, user experience, and SEO best practices.

## - **Technologies:**
  - Next.js (App Router)
  - React
  - TypeScript
  - GSAP (GreenSock Animation Platform)
  - Supabase (for blog)
  - Vercel (for hosting)

## Style and Design
- **Overall Feel:** Luxurious, high-end, and professional.
- **Color Palette:** A sophisticated palette will be chosen to reflect the high-ticket nature of the services.
- **Typography:** Clean and modern fonts will be used for readability and a premium feel.
- **Animations:** Subtle animations using GSAP will be incorporated to enhance the user experience.

## Features

### Navigation
- A persistent navigation bar will be present on all pages.
- The company logo will be on the left, linking to the homepage.
- The phone number will be on the right, with a "tel:" link for mobile devices.

### Homepage
- **Banner:** A prominent banner image will showcase "cured-in-place-piping."
- **Services:** A section will list all the services offered.
- **Service Area:** A section will explain the company's nationwide service area.
- **FAQ:** An FAQ section will be included with JSON-LD for SEO.

### Service Pages
- Individual pages for each service:
  - Cured-In-Place Piping (CIPP)
  - Pipe Bursting
  - Robotic Cutting
  - Residential Pipelining
  - Commercial Pipelining
  - Emergency Pipe Services
  - Hydro Jetting
  - Trenchless Technology
  - CIPP Pipelining
  - Pipeline & Pipe Bursting

### Blog
- Blog posts will be fetched from Supabase.
- A dedicated blog page will display the posts.
- Individual pages for each blog post.

### SEO
- The website will be built with SEO best practices in mind.
- JSON-LD will be used for structured data.
- The code will be optimized for performance and crawlability.

## Current Plan

### Phase 1: Project Setup & Essential Components (Completed)
- [X] Install dependencies: `gsap`, `@supabase/supabase-js`
- [X] Create `blueprint.md` to document the project.
- [X] Create a `Nav` component with the logo and a clickable phone number.
- [X] Modify the root `layout.tsx` to include the `Nav` component.

### Phase 2: Homepage & Service Pages (Completed)
- [X] Add a banner image to the homepage.
- [X] Create a section to display the list of services.
- [X] Add a section explaining the nationwide service area.
- [X] Create an FAQ section with JSON-LD for SEO.
- [X] Create individual pages for each service.

### Phase 3: Blog Integration & Linting (Completed)
- [X] Create a Supabase component to fetch and display blog posts.
- [X] Add a new page to display the blog posts.
- [X] Create individual blog post pages.
- [X] Fix all linting errors.

### Phase 4: Styling & SEO
- [ ] Create a `globals.css` file to define the website's overall style.
- [ ] Style each component to be visually appealing and responsive.
- [ ] Ensure all code adheres to Google's SEO best practices.

### Phase 5: Hero Component Update
- [X] Removed the overlay from the hero image.
- [X] Removed the animation from the hero image.

### Phase 6: Deployment
- [ ] Build the project for production.
- [ ] Deploy the website to Vercel.
