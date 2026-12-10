# VortexGames - Premium Multilingual Gaming Hub

> **Get Pulled Into the Game** 🌀

A modern, professional gaming portal with 12 fully functional games, global leaderboards, and support for 6 languages.

## 🎮 Features

### Games (12 Total)
- **Brain Quest** - Multiple choice quiz game
- **Memory Masters** - Card matching game
- **Quiz Arena** - Timed quiz challenges
- **Word Warriors** - Hangman-style word guessing
- **Sudoku** - 9x9 puzzle grid
- **Hangman** - Classic word guessing game
- **Word Search** - Grid-based word finding
- **Dice Roller** - Probability prediction game
- **Trivia Master** - General knowledge quiz
- **Speed Clicker** - Fast reaction game
- **Concentration** - Memory matching game
- **Card Flip** - Emoji matching game

### Core Features
✨ **Modern Design** - Smooth animations and transitions
🌍 **6 Language Support** - English, Tamil, Hindi, Kannada, Malayalam, Telugu
🏆 **Leaderboard & Stats** - Track scores and compete with others
🎨 **Dark/Light Theme** - Persistent theme preferences
📱 **Mobile Responsive** - Works on all device sizes
⚡ **Performance Optimized** - Fast load times and 60fps animations
💾 **Data Persistence** - Scores and settings saved locally
🔒 **Secure & Accessible** - WCAG AA compliant

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation
```bash
# Clone repository
git clone https://github.com/acsanjeevi/Onlinegames.git
cd Onlinegames

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Access
- Development: http://localhost:3000
- Production: https://games.sanjeeviaandi.in

## 📁 Project Structure

```
vortex-games/
├── app/
│   ├── [locale]/
│   │   ├── page.tsx           # Localized homepage
│   │   ├── games/page.tsx     # Games gallery
│   │   ├── leaderboard/       # Leaderboard page
│   │   └── settings/          # Settings page
│   ├── layout.tsx             # Root layout
│   └── globals.css            # Global styles
├── src/
│   ├── components/
│   │   ├── Navigation.tsx      # Main navbar
│   │   ├── GameCard.tsx        # Game card component
│   │   ├── GameLauncher.tsx    # Game modal launcher
│   │   ├── LeaderboardDashboard.tsx
│   │   ├── games/              # Individual game components
│   │   │   ├── BrainQuest.tsx
│   │   │   ├── MemoryMasters.tsx
│   │   │   └── ... (12 total)
│   │   ├── Optimization.tsx    # Performance components
│   │   └── AdSenseComponent.tsx
│   ├── lib/
│   │   ├── i18n.ts            # i18n configuration
│   │   └── theme.tsx          # Theme provider
│   └── middleware.ts          # Locale routing
├── messages/                  # Translation files
│   ├── en.json
│   ├── ta.json
│   ├── hi.json
│   ├── kn.json
│   ├── ml.json
│   └── te.json
├── DESIGN_SYSTEM.md           # Design documentation
├── TESTING.md                 # Testing guide
├── DEPLOYMENT.md              # Deployment guide
├── next.config.ts             # Next.js configuration
├── tailwind.config.ts         # Tailwind configuration
└── package.json               # Dependencies
```

## 🛠 Technology Stack

- **Framework**: Next.js 16.5.1
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **i18n**: next-intl
- **Build Tool**: Turbopack
- **Deployment**: Netlify
- **Storage**: localStorage
- **Icons**: Lucide React

## 🎨 Design System

### Colors
- **Primary**: #7c3aed (Violet)
- **Secondary**: #2d1b69 (Deep Purple)
- **Accent**: #00d4ff (Electric Blue)
- **Success**: #10b981 (Green)
- **Warning**: #f59e0b (Amber)
- **Danger**: #ef4444 (Red)

### Animations
- Spin Vortex (rotating gradient)
- Swirl (swirling motion)
- Fade In/Out
- Slide Up/Down
- Scale In/Out

## 📱 Responsive Breakpoints

- **Mobile**: 320px - 640px
- **Tablet**: 641px - 1024px
- **Desktop**: 1025px+

## 🌐 Languages Supported

| Language | Code | Status |
|----------|------|--------|
| English | en | ✅ |
| Tamil | ta | ✅ |
| Hindi | hi | ✅ |
| Kannada | kn | ✅ |
| Malayalam | ml | ✅ |
| Telugu | te | ✅ |

## 🏆 Leaderboard & Stats

**Features:**
- Global leaderboard rankings
- Personal stats dashboard
- Score history tracking
- Best game tracking
- Games played counter
- Average score calculation
- Last played timestamp

**Data Storage:**
- Scores: `vortex-scores` (localStorage)
- Player Name: `vortex-player-name`
- Theme: `vortex-theme`
- Settings: `vortex-settings`

## ⚙️ Settings

**Player Profile:**
- Customize player name
- View personal statistics

**Appearance:**
- Light/Dark theme toggle
- Theme persistence
- Respects system preference

**Sound & Audio:**
- Toggle game sound effects
- Audio persistence

**Notifications:**
- Enable/disable notifications
- Notification preferences

## 📊 Performance

### Lighthouse Scores (Minimum)
- Performance: 85+
- Accessibility: 90+
- Best Practices: 85+
- SEO: 90+

### Core Web Vitals
- Largest Contentful Paint (LCP): < 2.5s
- First Input Delay (FID): < 100ms
- Cumulative Layout Shift (CLS): < 0.1

### Load Times
- Homepage: < 3s
- Games Page: < 2s
- Game Startup: < 1s

## 🔒 Security & Compliance

- HTTPS enabled
- XSS protection
- CSRF tokens
- Security headers configured
- WCAG AA accessibility
- Mobile-friendly
- SEO optimized

## 📝 Development

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Type checking
npx tsc --noEmit

# Format code
npm run format
```

### Environment Variables

Create `.env.local`:
```env
NEXT_PUBLIC_GOOGLE_ADSENSE_ID=ca-pub-xxxxxxxxxxxxxxxx
NEXT_PUBLIC_SITE_NAME=VortexGames
NEXT_PUBLIC_SITE_URL=https://games.sanjeeviaandi.in
```

## 📖 Documentation

- **[DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md)** - Complete design system documentation
- **[TESTING.md](./TESTING.md)** - Comprehensive testing guide
- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Deployment procedures

## 🚀 Deployment

### Netlify

1. Connect GitHub repository
2. Configure build command: `npm run build`
3. Set publish directory: `.next`
4. Configure environment variables
5. Enable automatic deployments

### Domain Configuration

1. Point domain to Netlify nameservers
2. Enable HTTPS/SSL
3. Configure custom domain
4. Set up auto-renewal certificates

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

## 🐛 Known Issues & Limitations

- TypeScript strict mode disabled (Next.js App Router compatibility)
- AdSense integration requires real credentials
- localStorage has ~5-10MB limit per domain
- Some animations may be reduced on low-end devices

## 🗺️ Roadmap

### Future Enhancements
- [ ] Backend leaderboard API
- [ ] User authentication
- [ ] Multiplayer games
- [ ] Game achievements/badges
- [ ] In-app currency system
- [ ] Social sharing
- [ ] Game tutorials
- [ ] Advanced analytics

## 📄 License

MIT License - See LICENSE file for details

## 👤 Author

**Sanjeevi Aandi**
- GitHub: [@acsanjeevi](https://github.com/acsanjeevi)
- Website: https://sanjeeviaandi.in

## 🤝 Contributing

Contributions welcome! Please follow these steps:

1. Fork repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 💬 Support

For issues, questions, or suggestions:
- Open an [issue](https://github.com/acsanjeevi/Onlinegames/issues)
- Email: contact@sanjeeviaandi.in

## 🙏 Acknowledgments

- Next.js community for excellent framework
- Tailwind CSS for styling utilities
- Framer Motion for animations
- next-intl for i18n support
- All contributors and testers

---

**VortexGames** - Get Pulled Into the Game 🌀

**Version**: 1.0.0  
**Last Updated**: 2024-12-10  
**Status**: ✅ Production Ready

<!-- Force rebuild at 2026-12-10 13:37:17 -->
