# AeroChat UI Demo

A high-quality, production-ready UI demo for AeroChat - an Arabic-first chatbot builder SaaS platform.

## Features

✨ **Beautiful UI Components**
- Collapsible sidebar with smooth animations
- Stats cards with gradients and hover effects
- Responsive data table for bots management
- RTL (Right-to-Left) support for Arabic
- Dark mode toggle

🎨 **Design System**
- Primary: Indigo (#6366f1)
- Secondary: Purple (#8b5cf6)
- Accent: Cyan (#06b6d4)
- Neutral: Slate grays
- Custom Tailwind configuration

📱 **Responsive Design**
- Mobile-first approach
- Tablet and desktop optimized
- Smooth transitions and animations

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Lucide React** for icons
- Full RTL support

## Quick Start

### Installation

```bash
cd aerochat-demo
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## Project Structure

```
aerochat-demo/
├── app/
│   ├── layout.tsx          # Root layout with RTL support
│   ├── page.tsx            # Main dashboard component
│   └── globals.css         # Global styles & gradients
├── lib/
│   └── utils.ts            # Utility functions (cn)
├── tailwind.config.js      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies
```

## Features Breakdown

### 1. Navigation Sidebar
- Collapsible for space efficiency
- Active state indicators with gradient backgrounds
- Smooth transitions
- User profile at the bottom
- Mobile menu overlay

### 2. Stats Cards
- Total Conversations: 12,450
- Active Bots: 8
- Response Rate: 94%
- User Satisfaction: 4.8/5
- Gradient backgrounds and icons
- Hover effects with scale and shadow

### 3. Bots Management Table
- List of all bots with details
- Status indicators (active/inactive)
- Conversation count
- Satisfaction ratings
- Last active time
- Action buttons (Edit, Analytics, Settings, Power)

### 4. Header
- Page title and subtitle
- Search bar for bots
- "إنشاء بوت جديد" (Create New Bot) CTA button
- Notifications bell with badge
- Dark mode toggle
- Mobile menu toggle

## Design Principles

- **Border Radius**: 12px for cards, 8px for buttons
- **Shadows**: Soft (0 2px 8px rgba(0,0,0,0.08))
- **Spacing**: Generous (24px, 32px gaps)
- **Hover Effects**: Scale up slightly (1.02), show shadow
- **Transitions**: 200-300ms ease-out
- **Gradients**: Subtle for cards, bold for CTAs

## Customization

### Colors

Edit `tailwind.config.js` to customize the color palette:

```js
colors: {
  primary: { DEFAULT: '#6366f1', ... },
  secondary: { DEFAULT: '#8b5cf6', ... },
  accent: { DEFAULT: '#06b6d4', ... },
}
```

### Mock Data

The dashboard uses mock data defined in `app/page.tsx`. Update the `stats` and `bots` arrays to change the displayed data.

## License

MIT
