# Patient Management System - Design Guidelines

## Design Approach

**Selected Approach**: Design System (Material Design 3)
**Justification**: Healthcare applications prioritize clarity, efficiency, and accessibility. Material Design 3's structured component system, clear information hierarchy, and proven patterns for data-dense interfaces make it ideal for medical workflows.

**Reference Applications**: Epic MyChart, Cerner, Athenahealth (for healthcare-specific patterns)

**Core Principles**:
- Clinical clarity: Information must be immediately scannable
- Workflow efficiency: Reduce clicks for common tasks
- Trust and professionalism: Clean, structured layouts
- Accessibility: WCAG 2.1 AA compliant for all users

## Typography System

**Font Family**: 
- Primary: 'Inter' (via Google Fonts) - exceptional readability for medical data
- Monospace: 'Roboto Mono' - for patient IDs, timestamps, measurements

**Type Scale**:
- Page Headers: text-3xl font-semibold (patient names, section titles)
- Section Headers: text-xl font-semibold (card titles, form sections)
- Subsections: text-lg font-medium (appointment times, medication names)
- Body Text: text-base (patient details, notes, descriptions)
- Labels: text-sm font-medium uppercase tracking-wide (form labels, status badges)
- Metadata: text-xs (timestamps, last updated, secondary info)

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, and 8 for consistency
- Component padding: p-4 to p-6
- Section spacing: mb-6 to mb-8
- Card gaps: gap-6
- Form field spacing: space-y-4

**Grid Structure**:
- Dashboard: 3-column grid (lg:grid-cols-3) for stat cards
- Patient list: Single column with dividers
- Patient detail: 2-column split (main content + sidebar for quick actions)
- Forms: Single column max-w-2xl for optimal readability

**Container Widths**:
- Main content area: max-w-7xl mx-auto px-4
- Forms: max-w-2xl
- Modals: max-w-3xl

## Component Library

### Navigation
**Top Navigation Bar**: Sticky header with logo, main nav links (Dashboard, Patients, Appointments, Billing), search bar, user profile dropdown
- Height: h-16
- Layout: Horizontal flex with space-between
- Search: Expandable search input with icon (min-w-64 when expanded)

**Sidebar Navigation** (for patient detail pages):
- Fixed left sidebar (w-64) with patient quick info and action buttons
- Sticky positioning for scroll persistence

### Dashboard Components

**Stat Cards**: Grid of key metrics
- Structure: Icon + number + label + trend indicator
- Layout: Rounded corners (rounded-lg), shadow (shadow-md)
- Padding: p-6
- Grid: 3 columns on desktop, 1 on mobile

**Appointment Calendar**: Full calendar view with time slots
- Use library: FullCalendar.js via CDN
- Show: Day/week/month views with appointment blocks
- Color-coded by appointment type (use subtle variations)

**Recent Activity List**: Card-based timeline
- Each item: Avatar + name + action + timestamp
- Dividers between items
- Max height with scroll: max-h-96 overflow-y-auto

### Data Display

**Patient Table**: Sortable, filterable list
- Columns: Photo, Name, Patient ID, Age, Last Visit, Status, Actions
- Row hover state for interactivity
- Sticky header during scroll
- Pagination at bottom (showing "1-20 of 150")

**Medical History Timeline**: Vertical timeline with visit cards
- Left-aligned dates, right-aligned content
- Border-left accent line connecting entries
- Expandable cards for detailed notes

**Prescription Cards**: Medication list with key details
- Layout: Drug name + dosage + frequency + refill status
- Actions: Refill button, edit, view history
- Grid: 2 columns on desktop (grid-cols-1 md:grid-cols-2)

### Forms

**Patient Registration Form**: Multi-section with clear groupings
- Sections: Personal Info, Contact, Emergency Contact, Insurance, Medical History
- Section headers with horizontal divider
- Input groups with consistent spacing (space-y-4)
- Required field indicators (asterisk)

**Form Controls**:
- Text inputs: Full width within containers, rounded-md, border, focus ring
- Dropdowns: Styled select with chevron icon
- Date pickers: Use Flatpickr.js via CDN
- Checkboxes/Radio: Larger hit targets (w-4 h-4 scaled up with transform)

**Action Buttons**:
- Primary: Prominent (px-6 py-3, rounded-md, font-medium)
- Secondary: Outlined style
- Danger: For delete/cancel actions
- Button groups: Flex with gap-3

### Modals & Overlays

**Modal Structure**:
- Backdrop: Semi-transparent overlay
- Content: Centered card (max-w-3xl), rounded-lg, shadow-2xl
- Header: Title + close button
- Body: Scrollable if needed (max-h-[80vh])
- Footer: Right-aligned action buttons

**Toast Notifications**: Top-right positioned
- Success, error, warning, info variants
- Auto-dismiss after 4 seconds
- Include icon + message + dismiss button

### Status Indicators

**Badges**: Pill-shaped status labels
- Appointment Status: Scheduled, Confirmed, Completed, Cancelled
- Payment Status: Paid, Pending, Overdue
- Prescription Status: Active, Expired, Refill Needed
- Style: px-3 py-1 rounded-full text-xs font-semibold uppercase

### Search & Filters

**Search Bar**: Prominent with autocomplete
- Icon prefix (magnifying glass from Heroicons)
- Placeholder: "Search patients by name, ID, or phone..."
- Results dropdown with highlighted matches

**Filter Panel**: Collapsible sidebar or top bar
- Filter groups: Status, Date Range, Department, Provider
- Apply/Clear buttons at bottom

## Icons

**Library**: Heroicons (outline for most, solid for active states)
**CDN**: Import via script tag

**Common Icons**:
- Dashboard: ChartBarIcon
- Patients: UserGroupIcon
- Appointments: CalendarIcon
- Prescriptions: ClipboardDocumentListIcon
- Billing: CurrencyDollarIcon
- Search: MagnifyingGlassIcon
- Add: PlusIcon
- Edit: PencilIcon
- Delete: TrashIcon
- More actions: EllipsisVerticalIcon

## Responsive Behavior

**Breakpoints**:
- Mobile: Single column layouts, stack all grids
- Tablet (md:): 2-column grids, condensed sidebar
- Desktop (lg:): Full multi-column layouts, fixed sidebar

**Mobile Optimizations**:
- Bottom navigation bar replaces top nav
- Hamburger menu for secondary navigation
- Full-width forms
- Swipeable cards for lists
- Floating action button for primary actions

## Accessibility

- All forms have proper labels and aria-labels
- Keyboard navigation support for all interactive elements
- Focus indicators on all clickable items
- High contrast text (minimum WCAG AA)
- Screen reader announcements for dynamic updates
- Skip navigation links

## Images

**Professional Medical Context Images**:
- Login/Landing: Clean, modern medical office or healthcare professional (hero image if public-facing)
- Empty States: Friendly illustrations for "No appointments today", "No prescriptions"
- Patient Avatars: Placeholder avatar icons (UserCircleIcon) with initials overlay

**Note**: This is primarily a data-driven application, not image-heavy. Use imagery sparingly and purposefully.