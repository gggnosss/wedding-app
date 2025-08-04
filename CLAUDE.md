# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a modern wedding guest website application built with Next.js 15, designed to provide an elegant digital experience for wedding day guests. The application serves as an interactive guide for the wedding day, featuring menu displays, seating charts, couple profiles, and their love story with a sophisticated Japanese aesthetic.

## Core Development Commands

```bash
# Development server with Turbopack
npm run dev

# Production build
npm run build

# Start production server
npm start

# Linting
npm run lint
```

## Architecture & Design System

### Technology Stack
- **Framework**: Next.js 15 with App Router and TypeScript
- **Styling**: Tailwind CSS 4 with custom CSS variables
- **Animations**: Framer Motion for page transitions and interactions
- **Icons**: Lucide React
- **Images**: Next.js Image component with Unsplash integration

### Design System
The application uses a sophisticated color palette defined in `globals.css`:
- **Primary**: `#8B7355` (warm brown)
- **Secondary**: `#F7F5F3` (light cream)
- **Accent**: `#2C3E50` (dark navy)
- **Sage**: `#9CAF88` (muted green)
- **Cream**: `#F9F7F4` (warm white)
- **Warm Gray**: `#D4CFC4` (neutral tone)

Typography uses Google Fonts:
- **Serif**: Playfair Display (headings, elegant text)
- **Sans**: Lato (body text, UI elements)

### Application Structure

#### Pages Architecture
The application follows a guest-centric design with a grid navigation system:

- **Home** (`/`): Welcome message with hero photo and 2x2 grid navigation to main sections
- **Menu** (`/menu`): Elegant course menu and drink menu with food photography
- **Seating Chart** (`/seating`): Interactive table layout with guest avatars, names (English/Japanese), and personal descriptions
- **About Us** (`/about`): Instagram-style profile pages with toggleable groom/bride view, favorite things grid, and Q&A section
- **Love Story** (`/love-story`): Timeline-based love story with alternating left/right layout and event photos
- **Invitation** (`/invitation`): Digital invitation with RSVP functionality (legacy page)
- **Gallery** (`/gallery`): Photo gallery with category filtering and modal view (legacy page)

#### Component Organization
```
src/
├── app/                    # Next.js App Router pages
│   ├── about/             # Couple profile pages with Instagram-style layout
│   ├── gallery/           # Photo gallery page (legacy)
│   ├── invitation/        # Digital invitation page (legacy)
│   ├── love-story/        # Timeline-based love story
│   ├── menu/              # Wedding menu display
│   ├── seating/           # Interactive seating chart with guest details
│   ├── globals.css        # Global styles and CSS variables
│   ├── layout.tsx         # Root layout with fonts and navigation
│   └── page.tsx           # Home page with grid navigation
└── components/
    ├── Layout/
    │   └── Navigation.tsx  # Main navigation component (legacy, hidden in guest app)
    ├── Invitation/         # Invitation-specific components
    ├── SeatingChart/       # Seating chart components
    └── UI/                 # Reusable UI components
```

### Key Features & Implementation Details

#### Photo Integration
- **Local Images**: All images are stored locally in `public/images/` directory structure
- **Image Organization**: Organized by page (`about/`, `gallery/`, `hero/`, `love-story/`, `menu/`, `seating/`)
- All images use Next.js Image component for optimization
- Gallery supports categorization: engagement, couple, lifestyle, portrait
- Modal system for enlarged photo viewing

#### Animation Patterns
- Consistent use of Framer Motion for page entry animations
- Staggered animations for lists and grids (`delay: index * 0.1`)
- Hover effects with scale transforms
- Scroll-triggered animations using `whileInView`

#### Responsive Design
- Mobile-first approach with Tailwind responsive utilities
- Consistent spacing system using Tailwind's spacing scale
- Grid layouts that adapt to different screen sizes

#### State Management
- Uses React's built-in `useState` for component-level state
- Profile toggle state in about page (groom/bride switching)
- Table selection state in seating chart
- Guest detail modal state in seating chart
- RSVP selection state in invitation page (legacy)
- Photo filtering state in gallery (legacy)

### Development Patterns

#### Styling Approach
- CSS variables defined in `globals.css` and mapped to Tailwind config
- Custom utility classes like `gradient-gold` for reusable styles
- Consistent use of rounded corners (`rounded-2xl`, `rounded-3xl`)
- Shadow system using Tailwind's shadow utilities

#### Image Handling
- Always use Next.js Image component with proper alt text
- Consistent aspect ratios (4:3 for gallery, square for story grid)
- Proper loading priorities (`priority` for hero images)
- Remote image optimization through Next.js config

#### Motion Design
- Entry animations from bottom with opacity fade-in
- Consistent transition durations (0.6s - 0.8s)
- Use of easing functions for natural motion
- Responsive to user interactions with `whileHover` and `whileTap`

### Configuration Notes

#### Next.js Configuration
- Configured for external image domains (Unsplash)
- TypeScript enabled with strict mode
- Turbopack enabled for faster development builds

#### Tailwind Configuration
- Extended with custom color palette
- Font family configuration for Google Fonts
- Content paths properly configured for component discovery

### Internationalization
- Japanese language support in HTML lang attribute
- Mixed Japanese/English content for modern aesthetic
- Proper typography for Japanese text rendering

### Guest Experience Design Patterns

#### Navigation Philosophy
- Home page uses 2x2 grid navigation instead of traditional top navigation
- Each section is visually distinct with color-coded tiles
- Single-level navigation keeps guests focused on wedding day information

#### Interactive Elements
- **Seating Chart**: Guests click individual names around tables to see detailed profiles in modal popups
- **About Page**: Toggle between groom and bride profiles with smooth transitions
- **Love Story**: Vertical timeline with alternating left/right event placement
- **Menu**: Course progression with food photography for visual appeal

#### Guest Data Structure
Guest objects include:
- `name` (Japanese with 様 suffix) and `nameEn` (romanized)
- `avatar` image URL for personalization
- `relationship` category (friend, family, colleague)
- `description` field for personal touch
- `isVip` flag for family members

#### Seating Chart Implementation Details
- **Table Layout**: 16 tables (A-P) with precise positioning coordinates
- **Guest Distribution**: 7-8 guests per table arranged in circular pattern around table centers
- **Special Layout Logic**: 7-person tables use 8-position layout with bottom position skipped
- **Visual Design**: Botanical theme with floral corner decorations and cream background (#F7F5F3)
- **Interaction**: Click guest names to open modal with detailed information

#### Content Organization
- **Welcome Message**: Gratitude-focused opening on home page
- **Menu Display**: Course menu first, then drinks, with allergy notes
- **Profile Content**: Favorite things in 3x6 grid, Q&A about each other
- **Timeline Events**: Date, title, description, optional photo for each milestone

### Critical Implementation Notes

#### Guest Data Management
- **DO NOT MODIFY**: Actual guest names, family names (菅野家/津田家), wedding date (2025.12.06), venue (アプローズスクエア 東京迎賓館)
- **DO NOT MODIFY**: Table positioning coordinates and seating arrangements
- **DO NOT MODIFY**: Bride/groom names (颯人/Hayato, 瑛理子/Eriko)

#### Design Consistency
- Background color: `#F7F5F3` for seating chart container
- Animation duration: 0.2s for table animations (shortened from default)
- Font size: 10px for guest names to prevent overlap
- Guest name positioning: 60px radius from table center

## Critical Seating Chart Implementation Details

### Table Layout System
- Uses 16 tables (A-P) with precise coordinate positioning (x: 0, 20, 68, 88; y: 20-80)
- Special handling for 7-person tables using 8-division layout with bottom position skipped
- Bride/groom table positioned at top center (x: 50%, y: 5%)

### Guest Data Integrity
**CRITICAL**: Guest names in `mockGuests` array contain actual wedding guest data with "様" honorific suffix. Real names are used in Table C and throughout the dataset. Never modify guest names, family names (菅野家/津田家), wedding date (2025.12.06), or venue (アプローズスクエア 東京迎賓館) without explicit permission.

### Visual Design Constraints
- Background color fixed at `#F7F5F3` for seating chart container
- Table circles are 16x16px with names positioned 60px radius around center
- Names display in 10px font size with white/50% opacity backgrounds
- Four corner decorative SVG wreaths with specific color scheme (#B8A082, #E8B4CB, #D4A5C7)

### Animation Performance
- Table animations reduced to 0.2s duration for faster loading
- No delay on table appearance animations
- Hover effects on name cards with scale and background changes

### Responsive Layout
- Fixed 128x128px container for each table to prevent overlap
- Guest names positioned at `64 + x/y` offset to center around table
- 65px width constraint for name cards to prevent text overflow