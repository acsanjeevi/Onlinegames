# PlayVerse India - Quick Start Guide

## 🚀 For Users (Playing Games)

### Access the Platform

**Live URL**: https://github.com/acsanjeevi/Onlinegames (after deployment)

**Local Development**:
```bash
npm run dev
# Then open http://localhost:3000
```

### How to Play

1. **Choose Language**: Select from English, Tamil, Hindi, Malayalam, Telugu, Kannada
2. **Pick a Game**: Click any game card on the hub
3. **Follow Instructions**: Each game has clear instructions
4. **Play & Score**: Complete challenges and track your score
5. **Continue Anytime**: Your scores are saved in your browser

### Games Overview

#### Quiz Arena 🧠
- Multiple choice questions
- Categories: General Knowledge, Science, Geography, History
- Difficulty: Easy, Medium, Hard
- Scoring: 1 point per correct answer

#### Brain Quest 🔮
- Logic and reasoning puzzles
- Use hints if stuck
- Different puzzle types
- Progressive difficulty

#### Memory Masters 🎴
- Classic card matching
- Flip cards to find pairs
- Score based on moves taken
- Challenge yourself!

#### Word Warriors 📚
- Three game modes:
  1. **Define**: Match word to definition
  2. **Fill Missing**: Complete the word
  3. **Rearrange**: Make word from letters
- Vocabulary building
- Fun word challenges

---

## 👨‍💻 For Developers

### Installation

```bash
# Clone repository
git clone https://github.com/acsanjeevi/Onlinegames.git
cd Onlinegames

# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3000
```

### Project Structure

```
Onlinegames/
├── app/                      # Next.js App Router pages
│   ├── layout.tsx           # Root layout
│   ├── globals.css          # Global styles
│   └── [locale]/            # Locale-based routing
│       ├── layout.tsx       # Locale layout with i18n provider
│       ├── page.tsx         # Gaming hub homepage
│       └── games/           # Game pages
│           ├── quiz-arena/
│           ├── brain-quest/
│           ├── memory-masters/
│           └── word-warriors/
├── components/               # React components
│   ├── GameHub.tsx          # Game listing
│   ├── GameCard.tsx         # Individual game card
│   ├── LanguageSelector.tsx # Language switcher
│   └── games/               # Game implementations
│       ├── QuizArena.tsx
│       ├── BrainQuest.tsx
│       ├── MemoryMasters.tsx
│       └── WordWarriors.tsx
├── lib/                      # Utilities
│   ├── gameRegistry.ts      # Game metadata
│   └── storage.ts           # localStorage wrapper
├── messages/                 # Translation files
│   ├── en.json              # English
│   ├── ta.json              # Tamil
│   ├── hi.json              # Hindi
│   ├── ml.json              # Malayalam
│   ├── te.json              # Telugu
│   └── kn.json              # Kannada
├── middleware.ts            # Locale routing middleware
├── i18n.ts                  # i18n configuration
├── next.config.js           # Next.js configuration
├── tsconfig.json            # TypeScript configuration
├── tailwind.config.ts       # Tailwind CSS configuration
└── package.json             # Dependencies
```

### Available Commands

```bash
# Development
npm run dev              # Start dev server (hot reload)

# Production
npm run build            # Build for production
npm run start            # Start production server

# Linting (optional)
npm run lint             # Run ESLint
npx tsc --noEmit        # TypeScript check
```

### Tech Stack

- **Framework**: Next.js 16.5.0 (App Router)
- **Language**: TypeScript with strict mode
- **UI**: React 19.3.1
- **Styling**: Tailwind CSS v4
- **i18n**: next-intl 4.16.3
- **Build**: Turbopack
- **State**: localStorage (browser)

### Adding New Games

1. **Create Game Component**:
   ```tsx
   // components/games/YourGame.tsx
   'use client';
   import { useTranslations } from 'next-intl';
   
   export default function YourGame() {
     const t = useTranslations();
     return (
       <div>
         {/* Your game logic */}
       </div>
     );
   }
   ```

2. **Add to Game Registry**:
   ```typescript
   // lib/gameRegistry.ts
   {
     id: 'your-game',
     icon: '🎮',
     color: 'from-purple-200 to-purple-300',
     category: 'your-category',
   }
   ```

3. **Create Route**:
   ```
   app/[locale]/games/your-game/page.tsx
   ```

4. **Add Translations**:
   ```json
   // messages/en.json
   {
     "game_your-game_title": "Your Game",
     "game_your-game_description": "Description here"
   }
   ```

### Adding New Languages

1. **Create Translation File**:
   ```
   messages/[language-code].json
   ```

2. **Update Middleware**:
   ```typescript
   // middleware.ts
   SUPPORTED_LOCALES: ['en', 'ta', 'hi', 'ml', 'te', 'kn', 'xx']
   ```

3. **Translate Content**:
   - Copy `messages/en.json` to new file
   - Translate all 150+ strings

4. **Test**:
   ```bash
   npm run dev
   # Visit http://localhost:3000/xx
   ```

### Environment Variables

Currently no environment variables needed for basic development.

**For deployment**, you may need:
```env
# .env.local (not committed)
NEXT_PUBLIC_API_URL=https://your-domain.com
NEXT_PUBLIC_ANALYTICS_ID=your-analytics-id
```

### Database/Backend

**Current Setup**: None (localStorage only)

**To Add Backend**:
1. Create API routes in `app/api/`
2. Add fetch calls instead of localStorage
3. Set up database (Firebase, Supabase, MongoDB, etc.)
4. Implement user authentication

### Performance Tips

- Images: Use Next.js Image component
- Code: Import only what you need
- CSS: Tailwind purges unused classes
- Bundles: Use dynamic imports for large components

### Debugging

1. **Browser DevTools**:
   - Open F12 or Cmd+Option+I
   - Console tab: Check for errors
   - Application → Storage → Local Storage: Check game scores

2. **Next.js Logs**:
   - Dev server outputs in terminal
   - Look for `warn` or `error` messages

3. **TypeScript**:
   ```bash
   npx tsc --noEmit    # Type check without building
   ```

### Deployment

See `DEPLOYMENT_CHECKLIST.md` for detailed instructions.

**Quick Start (Vercel)**:
```bash
npm install -g vercel
vercel --prod
```

**Local Server**:
```bash
npm run build
npm run start
# Runs on http://localhost:3000
```

---

## 🎓 Learning Resources

### Next.js
- [Next.js Documentation](https://nextjs.org/docs)
- [App Router Guide](https://nextjs.org/docs/app)

### React
- [React Documentation](https://react.dev)
- [React Hooks Guide](https://react.dev/reference/react/hooks)

### TypeScript
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

### Tailwind CSS
- [Tailwind CSS Docs](https://tailwindcss.com/docs)

### next-intl
- [next-intl Documentation](https://next-intl-docs.vercel.app/)

---

## 📱 Testing

### Test on Mobile

**Browser DevTools**:
1. Open DevTools (F12)
2. Click device toolbar icon
3. Select device (iPhone, Android, etc.)
4. Test all games and languages

**Physical Device**:
1. Get local IP: `ipconfig getifaddr en0` (Mac) or similar
2. Access: `http://[YOUR-IP]:3000`
3. Test on actual phone

### Test All Languages

- `/en` - English
- `/ta` - Tamil
- `/hi` - Hindi
- `/ml` - Malayalam
- `/te` - Telugu
- `/kn` - Kannada

### Test All Games

1. Quiz Arena: Answer questions, check scoring
2. Brain Quest: Solve puzzles, use hints
3. Memory Masters: Match cards, check move count
4. Word Warriors: Try all 3 modes

### Browser Compatibility

- Chrome/Edge: Latest ✅
- Firefox: Latest ✅
- Safari: Latest ✅
- Mobile Safari: iOS 14+ ✅
- Mobile Chrome: Android 10+ ✅

---

## 🐛 Troubleshooting

### "Cannot find module" errors

```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
```

### Port 3000 already in use

```bash
# Use different port
PORT=3001 npm run dev
```

### Styling not working

```bash
# Rebuild Tailwind
npm run dev -- --turbo
```

### localStorage not persisting

- Check browser privacy settings
- Ensure not in private/incognito mode
- Check browser console for errors

### i18n not working

- Verify locale in URL: `/en`, `/ta`, etc.
- Check messages file exists: `messages/[locale].json`
- Verify keys in translation file

---

## 📞 Support

### Common Issues

**Q: How do I add new game content?**  
A: Edit the game component, add questions/puzzles, update translations.

**Q: Can I use this offline?**  
A: Not yet, but PWA support can be added. See future roadmap.

**Q: How do I add user accounts?**  
A: Requires backend setup. Consider Firebase or Supabase.

**Q: Can I monetize with ads?**  
A: Yes! Architecture ready for Google AdSense. See DEPLOYMENT_READY.md.

**Q: How do I add sound effects?**  
A: Use Web Audio API or libraries like Howler.js.

**Q: Can I add multiplayer games?**  
A: Yes, requires real-time backend (WebSockets, Firebase, etc.).

---

## 🎯 Next Steps

1. **Local Development**:
   ```bash
   npm run dev
   # Explore games at http://localhost:3000
   ```

2. **Customize**:
   - Change colors in `tailwind.config.ts`
   - Add more game content
   - Modify translations

3. **Deploy**:
   - Follow `DEPLOYMENT_CHECKLIST.md`
   - Choose your platform
   - Go live!

4. **Enhance**:
   - Add more games
   - Implement user accounts
   - Integrate analytics
   - Add monetization

---

**Happy developing! 🚀**

For detailed deployment instructions, see `DEPLOYMENT_CHECKLIST.md`.  
For feature overview, see `DEPLOYMENT_READY.md`.  
For architecture details, see `README.md`.
