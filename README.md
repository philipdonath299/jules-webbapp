# Momentum

Momentum is a premium, minimal habit tracker and daily planner built with Next.js 15, designed to feel indistinguishable from a native SwiftUI-based iPhone app.

## Features

- **Onboarding Flow**: Beautiful animated introduction.
- **Home Dashboard**: Overview of your daily progress with Dynamic Island style header.
- **Habit Tracking**: Build consistency with streak tracking and swipe-to-complete interactions.
- **Daily Planner**: Focus on your immediate tasks with an intuitive task manager.
- **Statistics**: Visualize your weekly activity and habit breakdown with beautiful charts.
- **Settings**: Native iOS-style grouped list settings for profile and preferences.
- **Premium Mockup**: High-end subscription upsell experience.
- **PWA Support**: Installable on iPhone home screen with native-like feel and safe-area handling.
- **Dark Mode**: Beautiful dark mode by default, supporting light mode as well.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **State Management**: Zustand (with Persist middleware)
- **Date Utilities**: date-fns
- **Typography**: Apple SF Pro inspired system fonts

## Design Principles (Human Interface Guidelines)

- **Translucency**: Glassmorphism effects using `backdrop-filter`.
- **Spring Animations**: Native-feeling physics-based transitions.
- **Haptics**: Simulated tactile feedback using the Vibration API.
- **Corners**: iOS standard rounded corners (20px for cards, 12px for buttons).
- **Navigation**: Bottom tab bar and sheet-based modals.

## Getting Started

1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser (preferably Safari on iPhone or Chrome in Mobile Emulation).

## Deployment

Momentum is production-ready and can be easily deployed on Vercel.

```bash
npm run build
```

## PWA

To install Momentum on your iPhone:
1. Open the app in Safari.
2. Tap the **Share** button.
3. Scroll down and tap **Add to Home Screen**.
