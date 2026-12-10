# VortexGames - Design System

## Color Palette

### Light Theme
```
Primary Gradient: #7C3AED to #2D1B69 (Deep Purple to Darker Purple)
Secondary Accent: #00D4FF (Electric Blue)
Tertiary Accent: #FF006E (Vibrant Pink)
Success: #10B981 (Emerald)
Warning: #F59E0B (Amber)
Danger: #EF4444 (Red)

Background: #FFFFFF (White)
Surface: #F3F4F6 (Light Gray)
Border: #E5E7EB (Gray)
Text Primary: #1F2937 (Dark Gray)
Text Secondary: #6B7280 (Medium Gray)
Text Tertiary: #9CA3AF (Light Gray)
```

### Dark Theme
```
Primary Gradient: #5B21B6 to #1E1B4B (Dark Purple to Very Dark Purple)
Secondary Accent: #00D4FF (Electric Blue)
Tertiary Accent: #FF006E (Vibrant Pink)
Success: #10B981 (Emerald)
Warning: #F59E0B (Amber)
Danger: #EF4444 (Red)

Background: #0F172A (Deep Navy)
Surface: #1E293B (Slate)
Border: #334155 (Slate)
Text Primary: #F1F5F9 (Off White)
Text Secondary: #CBD5E1 (Light Gray)
Text Tertiary: #94A3B8 (Medium Gray)
```

## Typography

### Fonts
- **Headings**: Inter Bold (600-700 weight)
- **Body**: Inter Regular (400 weight)
- **Monospace**: Fira Code (for scores/numbers)

### Font Sizes & Scales
```
H1: 3.75rem (60px) - Page titles
H2: 3rem (48px) - Section titles
H3: 1.875rem (30px) - Subsection titles
H4: 1.5rem (24px) - Card titles
H5: 1.25rem (20px) - Labels
Body: 1rem (16px) - Main text
Small: 0.875rem (14px) - Secondary text
Tiny: 0.75rem (12px) - Captions
```

### Line Heights
- Headings: 1.2
- Body: 1.6
- Compact: 1.4

## Spacing System

8px base unit (Tailwind default)
```
xs: 0.5rem (4px)
sm: 0.75rem (6px)
base: 1rem (8px)
md: 1.5rem (12px)
lg: 2rem (16px)
xl: 2.5rem (20px)
2xl: 3rem (24px)
3xl: 4rem (32px)
4xl: 6rem (48px)
```

## Component Library

### Buttons
- **Primary Button**: Gradient background, white text, shadow
- **Secondary Button**: Border only, transparent background
- **Ghost Button**: Text only, no background
- **Danger Button**: Red background for destructive actions

Sizes: Small (12px), Medium (16px), Large (20px)

### Cards
- Rounded corners: 12px
- Padding: 20px (lg)
- Shadow: Soft shadow for depth
- Border: 1px light border in light theme, subtle in dark
- Hover: Slight lift, scale effect

### Game Cards
- 300x400px base size (responsive)
- Image cover aspect ratio
- Overlay gradient on hover
- CTA button positioned absolutely
- Smooth transitions (300ms)

### Leaderboard Table
- Striped rows for readability
- Hover row highlighting
- Rank column with medal icons for top 3
- Responsive stacking on mobile

### Input Fields
- Border: 1px, 4px border-radius
- Focus: Gradient border (primary color)
- Padding: 12px
- Clear error state styling

### Theme Toggle
- Smooth transition between themes (200ms)
- Icons: Sun/Moon from Lucide
- Position: Top right navigation

## Animation Guidelines

### Timing Functions
- Fast: 150ms (micro-interactions)
- Normal: 300ms (standard animations)
- Slow: 500ms (emphasis animations)
- Slow+: 800ms (page transitions)

Easing:
- In: `easeIn` - Start slow, accelerate
- Out: `easeOut` - Quick start, decelerate
- InOut: `easeInOut` - Smooth start and end
- Bounce: For playful interactions

### Common Animations
1. **Fade In**: 300ms, opacity 0 → 1
2. **Slide Up**: 400ms, y: 20 → 0
3. **Scale In**: 350ms, scale 0.95 → 1
4. **Hover Lift**: 200ms, y: 0 → -8px
5. **Button Ripple**: 600ms from click point
6. **Page Transition**: 300ms fade + slide
7. **Score Pop**: 500ms scale + fade
8. **Pulse**: Infinite, opacity 0.5 → 1 → 0.5

### Animation Performance
- Use `transform` and `opacity` for best 60 FPS performance
- Avoid animating `width` and `height` on complex elements
- Use `will-change` sparingly on animated elements
- Test on low-end devices to ensure smooth performance

## Responsive Design

### Breakpoints
```
xs: 0px - Mobile
sm: 640px - Tablet
md: 768px - Small Desktop
lg: 1024px - Desktop
xl: 1280px - Large Desktop
2xl: 1536px - Ultra-wide
```

### Mobile First Approach
- Base styles for mobile (xs)
- Add `sm:`, `md:`, etc. for larger screens
- Touch targets: minimum 44x44px
- Padding: 16px on mobile, 24px on desktop

### Responsive Adjustments
- **Grid**: 1 column mobile, 2 sm, 3 md, 4 lg
- **Navbar**: Hamburger menu mobile, full nav on sm+
- **Typography**: Larger on desktop (H1: 48px mobile → 60px desktop)
- **Ads**: Responsive sizes (728x90 mobile → 970x90 desktop)

## Accessibility

### Color Contrast
- WCAG AA standard: 4.5:1 for text, 3:1 for graphics
- Test with WAVE, Axe, Lighthouse

### Keyboard Navigation
- Tab order logical and visible
- Keyboard shortcuts for common actions
- Focus indicators visible at all times
- Skip to main content link

### Screen Readers
- Semantic HTML (`<button>`, `<nav>`, etc.)
- ARIA labels for icon-only buttons
- Form labels associated with inputs
- Skip repetitive content

### Motion & Seizure
- Respect `prefers-reduced-motion`
- No auto-playing animations for sensitive users
- Animations < 3 flashes per second

## Branding

### Logo
- Geometric game controller shape with letter 'P'
- Primary gradient colors
- Minimum size: 40x40px
- Clear space: 10px on all sides

### Tagline
"Level Up Your Game"

### Brand Voice
- Energetic and hypnotic
- Pulling players into immersive worlds
- Addictive and cutting-edge
- Celebrating the thrill of gaming
- Professional yet playful

## Implementation Notes

1. All components use Tailwind CSS utility classes
2. Colors defined in `tailwind.config.ts` for easy maintenance
3. Animations implemented with Framer Motion
4. Responsive design uses mobile-first approach
5. Dark mode toggle persisted in localStorage
6. All assets optimized for web (Next.js Image component)
7. Test animations on real devices (60 FPS target)
8. Use Storybook for component documentation (future)
