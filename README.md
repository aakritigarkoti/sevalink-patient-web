# SevaLink Patient Web

A modern patient-side homecare booking application built with Next.js (App Router), React, Tailwind CSS, and shadcn UI components.

This project focuses on a clean, healthcare-first booking experience where users can quickly:

1. Select a homecare service
2. Choose an available provider
3. Complete a guided multi-step booking flow
4. View confirmation and download a professional PDF receipt
5. Track bookings in a dedicated booking history page

## Key Features

### 1. Homecare Services Flow

- Dedicated homecare entry flow
- Card-based service listing
- Responsive layout with consistent spacing and hierarchy
- Healthcare-themed primary actions (green CTAs)

### 2. Provider Selection

- Professional provider cards with:
	- Initials avatar
	- Experience
	- Rating badge
	- Book Now action
- Search-friendly and booking-focused UI design

### 3. Multi-Step Booking Flow

- Guided 3-step flow:
	- Step 1: Service selection
	- Step 2: Date and time selection
	- Step 3: Patient details and summary
- Progress indicator with smooth transitions
- Validation messaging for required fields
- Clean form grouping and visual hierarchy

### 4. Confirmation Experience

- Success feedback with confirmation status
- Structured booking summary
- Optional actions:
	- Download Receipt
	- View Bookings
	- Book Another Service

### 5. PDF Receipt Generation

- Uses `jsPDF` to generate a professional receipt PDF (not plain text)
- Includes:
	- Booking Confirmation title
	- Booking ID
	- Service, Provider, Date, Time
	- Patient details
	- Footer note: "Thank you for choosing SevaLink"

### 6. My Bookings Page

- Dedicated route: `/my-bookings`
- Displays booking history cards with:
	- Booking ID
	- Service name
	- Date and time
	- Status (Upcoming / Completed)
- Includes:
	- View Details toggle
	- Search by booking ID/service/provider
	- Filters (All / Upcoming / Past)
- Empty state CTA: "Book Your First Service"

### 7. UI and Interaction Quality

- Consistent shadcn + Tailwind styling
- Smooth hover and active interactions on buttons
- Focus glow for input/select/textarea fields
- Responsive layouts across service, provider, booking, and history pages
- Minimal, modern, healthcare-friendly visual language

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- shadcn UI
- lucide-react icons
- jsPDF (receipt generation)

## Project Routes

- `/` -> redirects to `/homecare`
- `/homecare` -> services listing
- `/homecare/providers` -> providers listing
- `/homecare/booking` -> multi-step booking flow
- `/homecare/confirmation` -> confirmation + actions
- `/my-bookings` -> booking history page

## Getting Started

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Notes for Production

- Booking data and history are currently mocked in the frontend.
- Connect API endpoints for:
	- Service catalog
	- Provider availability
	- Booking create/update
	- Booking history retrieval
- Replace client-side generated IDs/receipt details with server-verified booking metadata.
- Add auth and user context to scope bookings per patient.

## Future Improvements

- Real-time provider slot availability
- Payment integration
- Notification center (SMS/email/in-app)
- Receipt branding with embedded logo in PDF
- Accessibility audit and test coverage enhancements
