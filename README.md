# ScriptGen AI

An AI-powered content creation platform that generates engaging scripts for various social media platforms including YouTube, TikTok, Instagram, Twitter/X, LinkedIn, Facebook, Pinterest, and Snapchat.

## Features

### Core Functionality
- **Multi-Platform Support**: Generate scripts optimized for 8+ social media platforms
- **Tone Selection**: Choose from 8 different tones (professional, casual, humorous, inspirational, educational, dramatic, suspenseful, minimalist)
- **Real-time Generation**: Fast AI-powered script generation
- **Smart Content**: Platform-specific formatting and structure

### Export & Download
- Export scripts as .txt files
- Export as .md (markdown with formatting)
- Copy script to clipboard with visual feedback
- Export entire chat history as JSON
- Export scripts as PDF with formatting
- Email generated script (via mailto link)

### Script Management
- Save favorite scripts to a collection
- Tag scripts (comedy, serious, trending, etc.)
- Star/favorite functionality
- Search saved scripts by tag or keyword
- Statistics tracking (total scripts, most used platform, favorite tone)
- Quick actions: regenerate, edit, share

### Advanced Features
- **Batch Generation**: Generate 5 variations at once
- **Script Templates Library**: Pre-made examples for each platform
- **A/B Testing Preview**: Compare 2 versions side-by-side
- **Duration & Word Count**: Estimated reading time for each platform with visual bars

### UI Polish & Animations
- Button ripple effects on click
- Hover animations on interactive elements
- Success toast notifications (copy, download, save)
- Confetti animation on first script generation
- Custom styled scrollbars
- Decorative elements (subtle gradients, glassmorphism)
- Empty state animations
- Loading states with skeleton screens

### Theme & Branding
- Dark/light theme toggle
- Theme options: System, Light, Dark
- Smooth theme transitions
- Custom fonts (Inter & Space Grotesk from Google Fonts)
- Responsive typography for mobile vs desktop

### Mobile Optimization
- Touch-friendly button sizes (min 48px)
- Responsive sidebar (collapses on mobile)
- Mobile-optimized message bubbles

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd scriptgen-ai
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
scriptgen-ai/
├── app/
│   ├── layout.tsx          # Root layout with metadata and fonts
│   ├── page.tsx            # Main application page
│   └── globals.css         # Global styles and Tailwind configuration
├── components/
│   ├── ui/                 # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   └── Toast.tsx
│   ├── ABTesting.tsx       # A/B testing component
│   ├── BatchGenerator.tsx   # Batch generation modal
│   ├── ExportMenu.tsx      # Export functionality
│   ├── PlatformSelector.tsx # Platform selection grid
│   ├── SavedScripts.tsx    # Saved scripts management
│   ├── ScriptDisplay.tsx   # Script display component
│   ├── Stats.tsx           # Statistics dashboard
│   ├── TemplatesLibrary.tsx # Template library
│   ├── ThemeToggle.tsx     # Theme switcher
│   └── ToneSelector.tsx    # Tone selection grid
├── context/
│   ├── ScriptContext.tsx    # Script state management
│   └── ThemeContext.tsx    # Theme state management
├── hooks/
│   └── useConfetti.ts      # Confetti animation hook
├── lib/
│   ├── export.ts           # Export utilities
│   └── utils.ts            # Utility functions
├── types/
│   └── index.ts            # TypeScript type definitions
└── public/                 # Static assets
```

## Technology Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **PDF Generation**: jsPDF
- **File Saving**: file-saver
- **Fonts**: Inter & Space Grotesk (Google Fonts)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Keyboard Shortcuts

- `⌘ + Enter` - Generate script
- `⌘ + 1` - Switch to Saved Scripts
- `⌘ + 2` - Switch to Templates
- `⌘ + 3` - Switch to Statistics
- `⌘ + ?` - Show keyboard shortcuts

## Features Overview

### Supported Platforms
1. **YouTube** - Long-form video scripts with hooks, intro, content, and outro
2. **TikTok** - Short-form viral content optimized for 60 seconds
3. **Instagram** - Reels and post captions with hashtags
4. **Twitter/X** - Thread-style content for engagement
5. **LinkedIn** - Professional thought leadership content
6. **Facebook** - Community-focused posts
7. **Pinterest** - Pin descriptions and guides
8. **Snapchat** - Story-style content

### Tones
- **Professional** - Formal, business-like language
- **Casual** - Relaxed, conversational tone
- **Humorous** - Funny, entertaining content
- **Inspirational** - Motivating and uplifting
- **Educational** - Informative and teaching-focused
- **Dramatic** - Intense and emotional
- **Suspenseful** - Mysterious and intriguing
- **Minimalist** - Concise and direct

## Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Future Enhancements

- [ ] Image generation integration
- [ ] API for third-party integrations
- [ ] Multi-language support
- [ ] Collaborative editing features
- [ ] Real trending topics from Twitter API
- [ ] Voice-over generation
- [ ] Video script to storyboard conversion
- [ ] Analytics dashboard integration
- [ ] Team collaboration features

## Support

For support, please open an issue in the GitHub repository or contact the development team.

## Acknowledgments

- Built with Next.js and React
- UI components inspired by modern design patterns
- Icons by Lucide
