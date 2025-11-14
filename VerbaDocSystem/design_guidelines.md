# VerbaDoc Design Guidelines

## Design Approach: Reference-Based Multi-Platform Fusion

**Primary References**: Duolingo (gamification/progression), Khan Academy (curriculum navigation), Discord (chat interface), Linear (modern clean UI)

**Core Philosophy**: Create an energetic, achievement-focused learning environment that balances playful gamification with academic credibility. Every interaction should feel rewarding and every UI element should communicate progress.

---

## Typography System

**Font Stack**: 
- Primary: 'Inter' or 'DM Sans' (Google Fonts) - clean, modern readability
- Accent: 'Space Grotesk' for gamification elements (XP counters, badges, streaks)

**Hierarchy**:
- Hero/Headers: text-4xl to text-6xl, font-bold
- Section Titles: text-2xl to text-3xl, font-semibold
- Body/Content: text-base to text-lg, font-normal
- Labels/Meta: text-sm to text-xs, font-medium
- XP/Stats: text-xl to text-2xl, font-bold with accent font

---

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, and 8 for consistency
- Component padding: p-4 or p-6
- Section spacing: py-8 or py-12
- Card gaps: gap-4 or gap-6
- Icon/button spacing: p-2

**Container Strategy**:
- Mobile-first with responsive breakpoints
- Main content: max-w-7xl mx-auto
- Dashboard cards: max-w-sm to max-w-lg
- Chat interface: Full-width with max-w-4xl for messages

---

## Navigation & Layout Structure

**Four-Tab Bottom Navigation** (Mobile):
- Fixed bottom bar with icons and labels
- Active state with icon fill and subtle scale
- Equal width tabs with h-16

**Sidebar Navigation** (Desktop):
- Left sidebar w-64 with collapsible option
- User profile card at top with avatar, name, XP bar
- Tab icons with labels, active state with background highlight
- Streak counter and level badge prominently displayed

---

## Component Library

### Home Dashboard
**Layout**: Two-column grid (lg:grid-cols-2) with hero card spanning full width
- **Hero Card**: Full-width featured section with current streak, daily goal progress, and motivational message
- **XP Progress Card**: Large circular or linear progress bar showing XP toward next level with animated fill
- **Current Unit Card**: Continue learning CTA with thumbnail, unit name, and progress percentage
- **Achievements Showcase**: Horizontal scroll of recently earned badges (3-4 visible)
- **Quick Stats Grid**: 2x2 grid showing total XP, streak days, skills mastered, lessons completed

### Learn (Skill Map) Interface
**Layout**: Single-column vertical path (mobile) / Multi-path branching (desktop)

**Skill Node Design**:
- Circular nodes (w-16 h-16) with icons representing skill type
- Three states with distinct visual treatments:
  - Locked: Outlined circle with lock icon
  - Unlocked: Filled circle with skill icon, subtle pulse animation
  - Completed: Filled with checkmark, gold treatment
- Connecting lines between nodes showing progression path
- Skill name label below each node
- Progress indicator (3/5 activities) for in-progress skills

**Unit Headers**: 
- Full-width banners with unit number, title, description
- Progress bar showing unit completion percentage
- Unlock requirement badges (85% to unlock next unit)

### Activity/Quiz Interface
**Layout**: Centered card design (max-w-2xl)
- **Header**: Progress dots/bar showing question number (e.g., 3/10)
- **Question Card**: Large, centered with ample whitespace (p-8)
- **Answer Options**: Full-width buttons with generous touch targets (h-14, gap-3)
- **Feedback Banner**: Slide-in animation for correct/incorrect with XP gained
- **Bottom Actions**: Skip/Continue buttons with XP preview

**Activity Types**:
- Multiple Choice: Radio buttons styled as full-width cards
- True/False: Two large buttons side-by-side
- Flashcards: Card flip animation, swipe gestures
- Matching: Drag-and-drop columns (desktop) or tap-to-connect (mobile)

### VerbaChat Interface
**Layout**: Discord-inspired three-column (desktop) / single-column (mobile)

**Desktop Layout**:
- Left Sidebar (w-60): Room list with nested hierarchy (Grade > Subject > Unit)
- Center Panel: Message thread with infinite scroll
- Right Sidebar (w-64): Room info, pinned message, member list

**Message Design**:
- Avatar (w-10 h-10) on left
- Username with role badge, timestamp on top
- Message content with rich text support
- Threaded replies indented with connecting line
- Reaction bubbles below message
- Hover actions for reply/react/more

**Input Area**:
- Fixed bottom with auto-expanding textarea
- Attachment button, emoji picker, send button
- Character counter when approaching limit
- "Earning +5 XP" indicator

### Profile Dashboard
**Layout**: Card-based grid (grid-cols-1 lg:grid-cols-3)

**Hero Profile Card** (spans 2 columns):
- Large avatar (w-32 h-32) with level ring animation
- Username, role badge, grade selector
- XP bar with current level and next milestone
- Edit profile button

**Stats Cards** (individual):
- Current Streak with flame icon and day count
- Total XP with trophy icon
- Mastery Rate with percentage and trend
- Achievements Unlocked count

**Achievements Gallery**:
- Grid of badges (grid-cols-3 md:grid-cols-4)
- Earned badges in full opacity, locked ones at 30% opacity
- Modal on click showing badge details and unlock criteria

**Subject Progress Cards**:
- List of enrolled subjects with completion rings
- Unit breakdown with mastery percentages
- "Continue" CTA for active subject

---

## Interactive Elements

**XP Animations**:
- Number count-up animation when XP is earned
- Progress bar smooth fill transitions
- Confetti burst on level-up
- Particle effects on badge unlock

**Streak System**:
- Flame icon that grows with streak length
- Pulsing glow effect on active streak
- Broken chain animation on missed day
- Milestone callouts (7-day, 30-day)

**Mastery Indicators**:
- Three-tier badges: "Needs Practice" / "In Progress" / "Mastered"
- Color-coded progress rings around skill nodes
- Confidence meter with fill animation

**Loading States**:
- Skeleton loaders for cards and lists
- Smooth transitions between states
- Progress spinners for activities

---

## Responsive Behavior

**Mobile** (< 768px):
- Single-column layouts throughout
- Bottom tab navigation
- Hamburger menu for settings
- Skill map as vertical scrolling path
- Chat as full-screen modal

**Tablet** (768px - 1024px):
- Two-column grids for dashboard cards
- Persistent sidebar option
- Side-by-side chat layout (rooms + messages)

**Desktop** (> 1024px):
- Three-column layouts for chat
- Multi-path skill map visualization
- Hover states and tooltips
- Keyboard shortcuts for navigation

---

## Accessibility Requirements

- Consistent focus indicators (ring-2 ring-offset-2)
- ARIA labels for all interactive elements
- Minimum touch targets of 44x44px
- High contrast text (WCAG AA)
- Screen reader announcements for XP gains and progress
- Keyboard navigation for all workflows

---

## Images

**Hero Sections**: Not applicable - this is an app interface, not a marketing site

**Illustrations**:
- Empty state illustrations for zero progress, no achievements, empty chat rooms
- Mascot character for motivation and onboarding
- Badge/achievement artwork (SVG preferred)

**User-Generated**:
- Avatar images (profile photos or generated avatars)
- Chat message attachments (images/files)

**Educational Content**:
- Lesson thumbnails for each unit
- Math diagrams and visual aids within activities
- Icon sets from Heroicons for consistent UI elements

---

## Gamification Visual Language

**Progression Feedback**: Every interaction provides immediate visual response
- Button press: Scale effect
- Correct answer: Green checkmark with bounce
- Incorrect answer: Shake animation
- XP gain: Number float-up with fade
- Streak milestone: Expanding circle ripple

**Achievement Moments**: Celebrate user wins prominently
- Level-up: Full-screen modal with animated badge reveal
- Streak record: Confetti and sound effect callout
- Unit completion: Progress bar completion animation with fireworks
- First mastery: Spotlight effect on skill node

This design system creates an energetic, reward-rich environment that maintains academic credibility while maximizing engagement through visual feedback and gamification.