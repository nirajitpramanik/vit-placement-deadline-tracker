# Placement Deadline Tracker

A beautiful Progressive Web App (PWA) that helps students track placement deadlines and never miss an opportunity.

## Features

- 📅 **Real-time Updates**: Automatically fetches data every 10 minutes
- 🎯 **Smart Sorting**: Separates upcoming and past deadlines
- 💻 **PWA Support**: Install as an app on any device
- 📱 **Responsive Design**: Works perfectly on mobile and desktop
- ⚡ **Fast Performance**: Optimized with Next.js and caching
- 🔄 **Offline Support**: Basic functionality works offline

## Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/placement-deadline-tracker.git
   cd placement-deadline-tracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Edit `.env.local` and update the API key if needed:
   ```
   NEXT_PUBLIC_API_KEY=your_api_key_here
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## Deployment on Vercel

### One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/placement-deadline-tracker)

### Manual Deploy

1. **Fork this repository**

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your forked repository

3. **Deploy**
   - Vercel will automatically detect Next.js
   - Click "Deploy"
   - Your app will be live in minutes!

### Environment Setup

For deployment, you'll need to set up the environment variable:

1. **In Vercel Dashboard:**
   - Go to your project settings
   - Navigate to "Environment Variables"
   - Add: `NEXT_PUBLIC_API_KEY` with your API key value

2. **For local development:**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your API key
   ```

## API Integration

The app fetches data from a Google Apps Script endpoint:
```
https://script.google.com/macros/s/AKfycbwFi82k-996QK4vi94GRiS4ogEdpZ_jJUVpLVS9phMifEtk9hrmMXE8g1-vZbjjqKtNKw/exec?key=Welcome123
```

### Data Format
The API returns an array of objects with:
- `company`: Company name and description
- `deadline`: ISO date string
- `unsure`: Boolean indicating if the deadline is uncertain

## Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx          # Root layout with PWA config
│   └── page.tsx            # Main application page
├── components/
│   ├── DeadlineCard.tsx    # Individual deadline cards
│   ├── LoadingSpinner.tsx  # Loading states
│   ├── PWAInstaller.tsx    # PWA installation prompt
│   └── Tabs.tsx           # Tab navigation
├── lib/
│   └── deadline-service.ts # API and data processing
└── types/
    └── deadline.ts        # TypeScript types
```

## Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **PWA**: Custom service worker
- **Deployment**: Vercel

## PWA Features

- **Installable**: Users can install the app on their devices
- **Offline Support**: Basic functionality works without internet
- **Background Sync**: Planned for future updates
- **Push Notifications**: Planned for deadline reminders

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

If you encounter any issues or have questions:
- Open an issue on GitHub
- Check the deployment logs on Vercel
- Ensure the API endpoint is accessible

---

Built with ❤️ for the 2026 placement batch