# Design Guidelines: Job Application Assistant

## Design Approach

**Selected Approach:** Design System Approach (Productivity Focus)  
**Primary Reference:** Linear + Notion hybrid aesthetics  
**Rationale:** This is a utility-focused productivity tool requiring clear information hierarchy, efficient data presentation, and professional credibility. The Linear-inspired clean interface with Notion's content organization patterns will create an efficient, trustworthy experience.

**Core Design Principles:**
1. Clarity over decoration - information must be immediately scannable
2. Progressive disclosure - guide users through multi-step process seamlessly
3. Professional credibility - inspire trust in AI-generated career content
4. Action-oriented - make copy/download actions prominent and effortless

---

## Typography System

**Font Families:**
- Primary: Inter (via Google Fonts) - body text, descriptions, AI-generated content
- Accent: Space Grotesk (via Google Fonts) - headings, section titles, CTAs

**Type Scale:**
- Hero/Page Title: text-4xl md:text-5xl, font-bold, tracking-tight
- Section Headers: text-2xl md:text-3xl, font-bold
- Subsection Titles: text-xl font-semibold
- Body Text: text-base, leading-relaxed
- Helper Text: text-sm, leading-normal
- Captions/Labels: text-xs, uppercase tracking-wide

---

## Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, 8, and 12  
(e.g., p-4, gap-6, mt-8, space-y-12)

**Container Strategy:**
- Max width: max-w-6xl mx-auto for main content
- Form sections: max-w-2xl mx-auto for focused input experience
- Results grid: max-w-7xl for side-by-side content display
- Consistent padding: px-4 md:px-6 lg:px-8

**Page Structure:**
1. **Header Navigation** (h-16): Logo left, GitHub connection status indicator right
2. **Hero Section** (py-12 md:py-20): Centered headline, subheadline, visual element showing workflow
3. **Input Form Section** (py-12): Single-column, stepped progression with clear visual indicators
4. **Results Display** (py-12): Four distinct cards/sections with generous spacing
5. **Footer** (py-8): Minimal - just credits and links

---

## Component Library

### Navigation Header
- Fixed top bar with subtle border bottom
- Logo/brand on left (text-lg font-bold)
- GitHub connection badge on right (rounded-full pill with icon + status text)
- Height: h-16

### Hero Section
**Layout:** Centered content with illustration/diagram
- Primary headline explaining the tool's value
- Supporting text (2-3 lines) outlining the 3-step process
- Workflow diagram showing: Input → AI Analysis → Results (simple icon sequence)
- No hero image - use iconographic workflow visualization instead

### Multi-Step Input Form
**Container:** Card with border, rounded-lg, p-6 md:p-8

**Step Indicators:**
- Horizontal step tracker at top (3 steps: Input → Processing → Results)
- Active step highlighted, completed steps with checkmark
- Step numbers in circles, connected by lines

**Form Fields:**
- Textarea for JD (h-32, rounded-lg, border, p-4)
- Input for Company Name (h-12)
- Textarea for Resume (h-48, with paste/upload toggle option)
- Each field with floating label pattern
- Submit button: Full width on mobile, auto-width on desktop, h-12, rounded-lg, font-semibold

### Loading State
**Full-screen overlay** during AI processing:
- Centered spinner with pulsing animation
- Status text showing current stage: "Analyzing GitHub repos..." → "Generating insights..." → "Finalizing recommendations..."
- Progress indicator (4 stages)

### Results Display (4-Section Grid)

**Section 1: Email Generation Card**
- Border, rounded-lg, p-6
- Two subsections with clear dividers:
  - Email Subject (with copy icon button on right)
  - Email Body (scrollable if long, with copy button)
- Copy buttons: Icon + text, rounded-md, p-2, hover state
- Generated content in prose format with proper line breaks

**Section 2: Resume Improvements Card**
- Border, rounded-lg, p-6
- Numbered list of improvements (each improvement as distinct item)
- Each item: Icon (checkmark/star) + improvement text
- Expandable details for project-specific achievements
- "How to add" guidance in helper text

**Section 3: Relevant GitHub Projects Card**
- Border, rounded-lg, p-6
- Top 3 projects displayed as mini-cards within main card:
  - Project name (text-lg font-semibold) with GitHub icon link
  - Relevance explanation (2-3 lines, text-sm)
  - Key skills highlighted (pill badges)
  - "View on GitHub" link button
- Grid: Single column mobile, 2-col tablet if needed

**Section 4: Suggested Projects to Build Card**
- Border, rounded-lg, p-6
- Only shows if skill gaps detected
- Project suggestions as expandable items:
  - Project title and brief description
  - Skills it would demonstrate (pill badges)
  - Difficulty indicator (Beginner/Intermediate/Advanced)
  - Estimated time commitment
- Accordion pattern for detailed project specs

**Results Grid Layout:**
- Desktop: 2-column grid (email + resume improvements on left column, GitHub sections on right)
- Tablet: Single column, stacked
- Gap: gap-6

### Buttons & Interactive Elements

**Primary Action Buttons:**
- h-12, px-6, rounded-lg, font-semibold, shadow-sm
- Icons from Heroicons

**Copy Buttons:**
- Icon + text, rounded-md, h-10, px-4
- Hover: slight scale transform
- Success state: Brief checkmark animation on click

**Icon Strategy:** Heroicons (via CDN)
- Document icon for resume/JD
- Envelope for email
- Code bracket for GitHub projects
- Lightbulb for suggestions
- Check circle for improvements

---

## Animations (Minimal)

**Page Load:**
- Fade in hero content (duration-500)
- Stagger form fields appearance (delay-100 each)

**Form Submission:**
- Slide form out, slide loading state in (duration-300)

**Results Display:**
- Fade in results container (duration-500)
- Stagger each card appearance by 150ms

**Copy Button Interaction:**
- Scale to 95% on click (duration-150)
- Checkmark replaces icon briefly (2s)

**NO scroll-triggered animations, parallax, or complex transitions**

---

## Accessibility

- All form inputs with proper labels (sr-only class if visually hidden)
- ARIA labels on all icon-only buttons
- Focus states with visible ring-2 ring-offset-2
- Keyboard navigation throughout
- Copy success announced to screen readers
- Semantic HTML: header, main, section, article tags
- Contrast ratios meeting WCAG AA standards (handled by color implementation later)

---

## Mobile Responsiveness

**Breakpoints:**
- Mobile-first approach (base styles for mobile)
- md: 768px (tablets)
- lg: 1024px (desktop)

**Key Adjustments:**
- Form: Full width on mobile, max-w-2xl centered on desktop
- Results grid: Stack vertically on mobile/tablet, 2-col on lg
- Typography: Smaller scales on mobile (text-3xl → text-5xl)
- Padding: Reduce from p-8 to p-4 on mobile
- Copy buttons: Icon-only on mobile, icon + text on desktop