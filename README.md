# One Gear Grappling

A responsive static website for a mixed martial arts gym offering Stand-Up and Brazilian Jiu-Jitsu classes.

## Overview

Built for One Gear Grappling, a local MMA gym based at Parktown Boys' High School in Johannesburg. The site is designed for potential members to find information about programs, the instructor, the weekly schedule, and get in touch with the coach directly.

## Features

- Program info (Boxing/Kickboxing, BJJ, MMA, Young Guns) with pricing
- Instructor profile with MMA record link
- Weekly schedule overview
- Direct WhatsApp integration for instant trial bookings
- Downloadable indemnity form
- Hamburger navigation for mobile
- Fade-in scroll animations
- Fully responsive — mobile and desktop

## Tech Stack

- HTML5
- CSS3 (mobile-first layout, custom animations)
- Vanilla JavaScript
- WhatsApp API (pure client-side processing)

## Security Considerations

- **XSS mitigation:** User input is captured via JavaScript, sanitised with `encodeURIComponent`, and passed directly to the WhatsApp API deep link. Input is never rendered back to the DOM, eliminating reflected XSS risk.
- **Client-side validation:** Phone number format checks, email format validation, and rate limiting on form submissions as defense-in-depth.
- **No data persistence:** The site does not use a backend, server-side form handler, database, or third-party analytics. No user data is stored or transmitted beyond the WhatsApp deep link.

## Deployment

Deployed via Netlify with GitHub integration — pushes to the `main` branch trigger automatic redeploys.

## Status

In progress — awaiting final content and media assets from the gym.
