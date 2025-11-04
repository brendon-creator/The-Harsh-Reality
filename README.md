# Cycle Partner Guide - MVP

A practical web app for partners to understand menstrual cycle phases and provide appropriate support.

## Features

- **Period Tracking**: Log period dates to calculate cycle patterns
- **Phase Guidance**: Get day-by-day guidance on energy levels, mood, and sexual dynamics
- **DO/DON'T Lists**: Clear actionable advice for each phase
- **Calendar View**: Visualize periods, ovulation, and PMS windows
- **PWA Support**: Install on any device, works offline
- **100% Private**: All data stored locally on device

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Deployment

The app can be deployed to:
- **Vercel**: `vercel deploy`
- **Netlify**: Connect repo and deploy
- Any static hosting service

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Storage**: localStorage (client-side only)
- **Type Safety**: TypeScript

## Architecture

### Data Storage
All data is stored in browser localStorage with no backend required:
- Period history
- Cycle calculations
- User settings

### Phase Calculation
- 7 phases mapped across 28-day cycle
- Ovulation calculated as 14 days before next period
- Adjustable for different cycle lengths and PMS patterns

### Components
- `Onboarding`: Initial setup flow
- `DayView`: Main home screen with current phase guidance
- `CalendarView`: Monthly calendar with period marking
- `PeriodLogger`: Modal for logging new periods
- `Settings`: Cycle data and preferences

## Privacy

- No user accounts
- No data sent to servers
- No tracking or analytics
- All data stays on device
- Can be cleared at any time

## Meta-Rule

**This map is your starting hypothesis, not gospel.** If she tells you she's different, SHE'S RIGHT. Adjust immediately. The framework serves the relationship, not the other way around.

## License

MIT License - See LICENSE file for details
