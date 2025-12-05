# Vamo - 100 Days to 100K

A motivational web application for first-time founders to track their journey to getting their first 10 paying customers within 100 days and unlock the $100K prize.

## 🌟 Features

### Global Elements (Always Visible)
- **Countdown Timer**: Real-time countdown from 100 days (days, hours, minutes, seconds)
- **Streak Counter**: Track consecutive days of commits
- **Pineapple Credits**: Earn 🍍 credits for daily commits (+2 per commit)

### Pages

#### 🏠 Home
- Hero section with "100 Days to 100K" headline
- Quick stats showing secured customers count
- Evidence heatmap (GitHub contribution-style grid)
- Motivational content

#### 📸 Evidence / Diary
- Daily commit system
- Multiple evidence types:
  - Text notes
  - Images
  - Screenshots
  - Shower thoughts
  - Text messages
  - Links/articles
- Automatic streak and pineapple tracking
- Email inbox for attachments@vamo.com (placeholder)

#### 📚 Library
- Pinterest-style evidence gallery
- Chronological feed of all evidence
- Filter by evidence type
- Stats dashboard

#### 👥 Leads / CRM
- Simple, friendly lead tracking
- Fields for each lead:
  - Name
  - Relationship tag (Know them well / Talked once / Don't know them)
  - Why they're a potential lead
  - Stage tracking (Set up call → Discovery → Demo → Pricing → Secured/Did not close)
- Visual 10-customer slots
- Each secured customer fills a slot with green color
- When all 10 slots filled: "SUBMIT TO GET $100K REWARD" button activates

#### 🔍 Find Customers on Reddit (Locked)
- Costs 30 🍍 pineapples to unlock
- Proven strategies for finding customers on Reddit
- Step-by-step guide
- Recommended subreddits
- Best practices and rules

## 🎨 Design Principles

- Warm, aspirational, founder-friendly aesthetic
- Inspired by Notion + Duolingo + Pinterest
- Soft cards, minimal borders
- Serif/sans font pairing
- Gentle animations and micro-interactions
- Green as the "success" color
- Confetti animations for achievements

## 🚀 Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

### Build

```bash
npm run build
npm start
```

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand with persistence
- **Date Utilities**: date-fns

## 📦 Project Structure

```
vamo-fellowship-v0-test/
├── app/
│   ├── page.tsx              # Home page
│   ├── evidence/page.tsx     # Evidence diary
│   ├── library/page.tsx      # Evidence library
│   ├── leads/page.tsx        # CRM/Leads tracking
│   ├── reddit/page.tsx       # Locked Reddit guide
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   ├── GlobalCounters.tsx    # Timer, streak, pineapples
│   ├── Navigation.tsx        # Sidebar navigation
│   └── EvidenceHeatmap.tsx   # Progress heatmap
├── store/
│   └── useStore.ts           # Zustand store
└── public/                   # Static assets
```

## 🎯 Key Features Explained

### Streak System
- Upload any evidence = commit for the day
- Daily commits increase streak counter
- Each commit earns +2 🍍 pineapples
- Missing a day resets the streak

### Pineapple Economy
- Earn: +2 🍍 per daily commit
- Spend: 30 🍍 to unlock Reddit page
- Future unlockables can be added

### Lead Progression
- Track leads through sales funnel
- Secured customers turn green
- Visual progress toward 10 customers
- Reward button activates at 10/10

## 🔮 Future Enhancements

- Backend integration for data persistence
- Email parser for attachments@vamo.com
- Additional locked pages/features
- Social sharing features
- Export/reporting functionality
- Mobile app version

## 📝 Notes

- All data is stored locally using Zustand persistence
- No authentication required (add as needed)
- Designed for easy backend integration
- Modular components for reusability

## 🎨 Design Inspiration

- **Notion**: Clean, card-based layouts
- **Duolingo**: Gamification, streaks, progress tracking
- **Pinterest**: Masonry-style image galleries
- **Vision Boards**: Aspirational, motivational aesthetic

---

Built with ❤️ for first-time founders on their journey to $100K.
