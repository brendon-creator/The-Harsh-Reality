# 🚀 Quick Start Guide - Cycle Partner Guide MVP

## What You've Got

A fully functional web app (PWA) for partners to understand menstrual cycle phases. Built with Next.js, React, TypeScript, and Tailwind CSS.

## Getting Started in 3 Steps

### 1. Install Dependencies
```bash
cd cycle-partner-guide
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 3. Deploy (when ready)
```bash
vercel
```

That's it! See DEPLOYMENT.md for more deployment options.

## Features Included ✅

- ✅ Onboarding flow with period input
- ✅ Daily phase guidance (7 phases)
- ✅ Sexual guidance per phase
- ✅ DO/DON'T actionable lists
- ✅ Calendar view with period marking
- ✅ Period logging
- ✅ Settings (PMS intensity adjustment)
- ✅ Next period & ovulation predictions
- ✅ PWA support (installable)
- ✅ 100% client-side (localStorage)
- ✅ Fully responsive mobile design
- ✅ TypeScript for type safety
- ✅ Production-ready build

## File Structure

```
cycle-partner-guide/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main app orchestrator
│   └── globals.css         # Global styles
├── components/
│   ├── Onboarding.tsx      # Initial setup flow
│   ├── DayView.tsx         # Main home screen
│   ├── CalendarView.tsx    # Monthly calendar
│   ├── PeriodLogger.tsx    # Period logging modal
│   └── Settings.tsx        # Settings screen
├── lib/
│   ├── types.ts            # TypeScript types
│   ├── phaseCalculator.ts  # Cycle math & phase logic
│   ├── phaseContent.ts     # All guidance content
│   └── storage.ts          # localStorage utilities
├── public/
│   └── manifest.json       # PWA manifest
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── next.config.js
```

## Testing the App

1. **Onboarding**: Enter period dates
2. **Home Screen**: See current phase guidance
3. **Log Period**: Test adding new period
4. **Calendar**: View period history
5. **Settings**: Adjust PMS intensity
6. **PWA**: Try installing (after deploying)

## Customization Ideas

Want to customize? Here's where to look:

- **Content**: `lib/phaseContent.ts` - Edit guidance text
- **Styling**: `tailwind.config.js` - Adjust colors/theme
- **Phases**: `lib/phaseCalculator.ts` - Adjust phase boundaries
- **Components**: `components/` - Modify UI layout

## Next Steps (Post-MVP)

Potential enhancements:
- [ ] Daily notifications
- [ ] Phase transition alerts  
- [ ] Dark mode
- [ ] Export cycle data
- [ ] Multiple language support
- [ ] Symptom tracking
- [ ] Notes per day

## Troubleshooting

**"Module not found" errors?**
→ Run `npm install` again

**Build errors?**
→ Delete `.next` folder and rebuild

**Port 3000 in use?**
→ Run `npm run dev -- -p 3001`

**Data not persisting?**
→ Check browser's localStorage settings

## Need Help?

- Check the README.md for detailed info
- Review DEPLOYMENT.md for deployment help
- Next.js docs: https://nextjs.org/docs
- Tailwind docs: https://tailwindcss.com/docs

## Important Notes

⚠️ **META-RULE**: This map is a starting hypothesis, not gospel. If she tells you she's different, SHE'S RIGHT. The app should be used as a framework, not rigid rules.

🔒 **Privacy**: All data stays on device. No backend, no tracking, no analytics.

📱 **PWA**: After deploying, users can install as app on iOS/Android/Desktop

---

**You're all set!** The MVP is ready to run and deploy. 🎉
