# Design Guidelines: PPDB Sekolah/Pesantren Application

## Design Approach
**System-Based Approach**: Material Design principles adapted for educational services
- Emphasis on clear information hierarchy and form usability
- Trust-building through professional, organized layouts
- Functional focus with purposeful visual elements

## Typography System

**Primary Font**: Poppins (Google Fonts) - modern, highly legible for forms and data
**Secondary Font**: Open Sans for body text and descriptions

Hierarchy:
- H1: 2.5rem (40px) - semibold - Page titles
- H2: 2rem (32px) - semibold - Section headers  
- H3: 1.5rem (24px) - medium - Card titles, step headers
- Body Large: 1.125rem (18px) - regular - Important descriptions
- Body: 1rem (16px) - regular - Standard text, form labels
- Small: 0.875rem (14px) - regular - Helper text, captions

## Layout & Spacing System

**Spacing Scale**: Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Component padding: p-6 (forms), p-8 (cards)
- Section spacing: py-12 (mobile), py-20 (desktop)
- Gap between elements: gap-4 (tight), gap-6 (standard), gap-8 (loose)

**Container Strategy**:
- Max-width: max-w-7xl for main content
- Forms: max-w-3xl centered for optimal readability
- Dashboard: Full-width with responsive grid

## Core Components

### 1. Multi-Step Registration Form
- Horizontal stepper at top showing 4-5 steps (Biodata → Alamat → Pendidikan → Upload Berkas → Review)
- Each step: Active (bold, with icon), Completed (check mark), Upcoming (muted)
- Form fields with floating labels, clear validation states
- Progress bar beneath stepper (0-100%)
- Fixed bottom action bar: "Kembali" (outline) + "Lanjut" (solid) buttons

### 2. Status Tracker Component
- Timeline-style vertical layout on desktop, horizontal scroll on mobile
- 5 stages with connecting lines: Daftar → Verifikasi → Jadwal Tes → Hasil → Diterima
- Each stage: Large icon circle (72px), stage title, date/status text, expandable details
- Active stage: larger with pulsing animation
- Completed stages: check mark overlay
- Upcoming stages: muted opacity (50%)

### 3. Fee Transparency Section
- Two-column layout: Left (itemized fee breakdown table), Right (installment calculator)
- Fee table: Striped rows, clear typography hierarchy, bold total
- Calculator: Input fields for down payment %, duration slider, auto-updating monthly amount
- Sticky summary card showing total and monthly payment

### 4. Virtual Tour 360° Viewer
- Full-width immersive section with navigation dots
- Location selector: Horizontal pill buttons (Asrama, Kelas, Masjid, Perpustakaan)
- Panorama container: min-height 500px on desktop, 300px mobile
- Control overlay: Zoom in/out, fullscreen, gyroscope toggle (mobile)
- Caption overlay (bottom): Location name + brief description

### 5. CBT Test Interface
- Minimal distraction design: Clean white background
- Fixed top bar: Timer (countdown), Question number (X/30), Exit button
- Question display: Large readable text, numbered options with radio buttons
- Navigation: Previous/Next buttons, Question grid modal (overview all questions)
- Auto-save indicator, Warning modal before submit

### 6. Course Recommendation Display
- Card-based results after initial assessment
- Recommended track: Large featured card with ribbon badge "Rekomendasi Untuk Anda"
- Alternative tracks: Smaller cards below
- Each card: Track icon, title, description, key subjects list, "Pelajari Lebih Lanjut" button

### 7. Admin Dashboard
- Sidebar navigation (collapsible on mobile): Dashboard, Pendaftar, Verifikasi, Jadwal Tes, Hasil
- Main content: Stats cards row (Total Pendaftar, Menunggu Verifikasi, Diterima, Ditolak)
- Data table: Sortable columns, search bar, filter dropdowns, pagination
- Action buttons per row: View details, Verify, Schedule, Input score
- Batch actions: Select multiple, bulk approve/reject

### 8. Navigation & Header
- Top navbar: Logo left, main nav center (Beranda, Pendaftaran, Status, Biaya, Virtual Tour, Kontak), Login/Dashboard right
- Mobile: Hamburger menu with slide-in drawer
- Sticky header with shadow on scroll

### 9. Form Elements
- Input fields: Border outline, focus state with subtle shadow, error state with message below
- Select dropdowns: Custom styled with chevron icon
- File upload: Drag-drop zone with preview thumbnails, file size/type validation
- Radio/Checkbox: Custom styled with smooth transitions

## Images

**Hero Section**: 
- Large banner image (1920x600px) showing students in Islamic school setting (classroom or prayer)
- Overlay: Semi-transparent gradient for text legibility
- Centered headline + subtext + primary CTA button with blur background

**Virtual Tour Placeholders**:
- 360° panoramic images for each location (2:1 aspect ratio)
- High-quality photographs of asrama, kelas, masjid, perpustakaan

**Feature Icons**:
- Use Material Icons or Heroicons throughout
- Icons for: Registration, Verification, Calendar, Trophy, Books, Mosque

**Trust Elements**:
- School logo (header, footer)
- Accreditation badges/certificates (footer)

## Page Layouts

### Landing Page
1. Hero with registration CTA
2. 4-column feature grid (Virtual Tour, CBT, Transparent Fees, Algorithm)
3. Process timeline (5 steps horizontal)
4. Virtual tour preview section
5. Testimonials (2-column cards)
6. FAQ accordion
7. Final CTA + Footer

### Dashboard (Student)
- Card-based layout with status tracker prominently featured
- Quick actions cards
- Recent activity feed
- Document checklist

### Admin Dashboard
- Data-dense layout with tables and filters
- Overview stats prominently displayed
- Quick action buttons

## Responsive Behavior
- Mobile: Single column, collapsible navigation, touch-optimized buttons (min 44px)
- Tablet: 2-column layouts where appropriate
- Desktop: Multi-column grids, expanded data tables

## Accessibility
- WCAG AA compliant contrast ratios
- Focus indicators on all interactive elements
- Keyboard navigation support throughout CBT
- Clear error messages with icons
- Screen reader labels on all form inputs