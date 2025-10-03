# Blueroot Fundraising Platform - Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from ActBlue's political fundraising aesthetic combined with modern SaaS platforms like Stripe and Linear for clean data visualization and trustworthy UI patterns.

## Core Design Principles
- **Trust & Credibility**: Professional, secure appearance befitting financial transactions
- **Democratic Blue Palette**: Strong blue branding with accessible contrast ratios
- **Data Transparency**: Clear metrics and campaign progress visualization
- **Dual Audience Navigation**: Seamless switching between campaign manager and donor views

## Color Palette

**Primary Colors:**
- Brand Blue: 214 88% 51% (vibrant democratic blue)
- Deep Blue: 214 60% 25% (headers, dark mode backgrounds)
- Trust Blue: 210 100% 45% (CTAs, links)

**Supporting Colors:**
- Success Green: 142 71% 45% (campaign progress, confirmations)
- Neutral Gray: 220 13% 46% (body text, secondary elements)
- Light Background: 210 40% 98% (section backgrounds)
- Dark Background: 220 20% 12% (dark mode, footer)

**Accent (Minimal Use):**
- Warm Accent: 25 95% 53% (only for urgent CTAs or alerts)

## Typography

**Primary Font**: Inter (Google Fonts)
- Headlines (H1): 48-56px, font-bold (Hero section)
- Section Headers (H2): 36-42px, font-semibold
- Subsections (H3): 24-28px, font-semibold
- Body Text: 16-18px, font-normal
- Small Text/Labels: 14px, font-medium

**Secondary Font**: DM Sans (Google Fonts) for numerical data and campaign metrics

## Layout System

**Spacing Primitives**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24, 32
- Component padding: p-6 to p-12
- Section spacing: py-16 to py-24
- Container max-width: max-w-7xl for full sections, max-w-4xl for text content

**Grid System**: 12-column responsive grid
- Desktop: 3-4 column feature grids
- Tablet: 2 columns
- Mobile: Single column stack

## Component Library

### Hero Section
- **Layout**: Full-width background with centered content, max-w-5xl container
- **Image**: Illustration showing "< 5mins to Create Campaign, raise over $100,000" - abstract fundraising visualization with upward trending graphs, dollar signs, and quick-action iconography
- **Dual CTAs**: Primary button (Start Your Campaign) + Secondary outline button (Donate Now) side-by-side with generous spacing (gap-4)
- **Vertical Spacing**: py-20 on desktop, py-12 on mobile

### Tab Switcher (Campaign Managers / Donors)
- **Design**: Segmented control style with sliding background indicator
- **States**: Active tab with filled blue background, inactive tabs with transparent background
- **Transition**: Smooth 300ms ease-in-out for content switching
- **Position**: Centered, sticky on scroll for longer pages

### Feature Cards (Voice Tool, Bulk Text Tool, etc.)
- **Structure**: Icon + Headline + Description + CTA button
- **Style**: Elevated cards with subtle shadow (shadow-md), rounded corners (rounded-xl)
- **Background**: White cards on light blue section background
- **Hover**: Lift effect (transform translateY -4px), increased shadow
- **Icons**: Heroicons - use phone icon for Voice Tool, chat-bubble for Text Tool

### Campaign Dashboard Preview
- **Dummy Campaign Card**: 
  - Progress bar showing fundraising goal (e.g., $50,000 raised of $100,000 = 50%)
  - Visual metrics: donor count, average donation, time remaining
  - Gradient progress bar (blue to green)
  - Large typography for dollar amounts (DM Sans, 32px font-bold)
  
### Evan Hunt Example Card
- **Image**: Professional headshot placeholder - military veteran in professional attire
- **Layout**: Horizontal card (md:flex) with image left, content right
- **Expandable**: "Read more..." link reveals full bio with smooth accordion animation
- **Badges**: "Air Force Veteran" + "Texas District 3" + "2026 Candidate" as small pill badges

### Footnote Sections (Security & Compliance, Flexible Withdrawals)
- **Design**: Condensed single-line summaries in smaller cards (py-8 instead of py-16)
- **Icon + One-liner**: Lock icon + "Bank-level encryption & compliance reporting"
- **Background**: Subtle gray background (bg-gray-50) to differentiate from main sections

### About Us, Resources, Contact Support
- **About Us**: Text-focused section with mission statement, max-w-3xl centered
- **Resources**: 2x2 grid of content blocks with icons (documentation, guides, webinars, FAQ)
- **Contact Support**: Form + contact details in 2-column layout, with live chat widget placeholder

### Footer
- **Layout**: 4-column grid (Quick Links | For Donors | Support | Social)
- **Background**: Dark blue (214 60% 25%)
- **Links**: Organized categories with light blue headings
- **Social Icons**: Horizontal row of icon buttons (Twitter, Facebook, LinkedIn) using Font Awesome
- **Legal**: Bottom row with Privacy Policy | Terms | Compliance in smaller text

## Images

**Hero Section**: 
- Illustration/graphic showing abstract fundraising concept - digital dashboard preview with campaign metrics, donation notifications, and upward growth arrows
- Style: Modern, flat illustration with blue gradients
- Placement: Right side of hero on desktop (60/40 split text/image), below text on mobile

**Evan Hunt Card**:
- Professional headshot photograph
- Style: High-quality portrait with neutral background
- Dimensions: Square aspect ratio, ~400x400px
- Placement: Left side of card on desktop, top of card on mobile

**Campaign Dashboard Preview**:
- UI mockup screenshot showing dashboard interface
- Style: Clean interface with data visualization
- Placement: Within Campaign Management section as visual example

## Animations

**Minimal Use Only**:
- Tab switcher: Smooth content fade (200ms)
- Card hover: Subtle lift effect
- Progress bars: Animate on scroll into view (1s ease-out)
- Accordion expand: 300ms height transition

## Responsive Breakpoints
- Mobile: < 768px (single column, stacked CTAs)
- Tablet: 768px - 1024px (2-column grids)
- Desktop: > 1024px (full multi-column layouts)

## Accessibility
- WCAG AA contrast ratios minimum
- Focus states: 2px blue outline with offset
- Keyboard navigation for tab switcher
- ARIA labels for icon-only buttons
- Screen reader-friendly progress announcements