# RealityEdit.io

AI-powered photo editing platform for real estate professionals. Transform your property photos with professional enhancements in seconds.

🌐 **Live Demo:** https://realityedit.io

## ✨ Features

- **AI-Enhanced Editing**: Powered by GPT Vision API for intelligent photo improvements
- **Before/After Preview**: Interactive slider to see transformations
- **Multiple Payment Options**: Apple Pay, PayPal, and GoPay integration
- **Watermark Protection**: Preview with watermark, download without after purchase
- **Real Estate Focused**: Specialized editing styles for property photography
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile

## 🎨 Editing Styles

- **Lighting Enhancement**: Brighten dark areas and balance exposure
- **Perspective Correction**: Fix angles and straighten lines  
- **Virtual Staging**: Add furniture and decorations
- **Exterior Enhancement**: Improve sky, lawn, and landscaping
- **Luxury Filter**: Premium look with warm tones
- **Commercial Space**: Professional business property look

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- OpenAI API key
- Stripe account (for payments)
- Cloudinary account (for image storage)

### Installation

1. Clone or download this project
2. Install dependencies:
```bash
npm install
```

3. Create `.env.local` file with your API keys:
```env
OPENAI_API_KEY=your_openai_api_key
STRIPE_PUBLIC_KEY=your_stripe_public_key
STRIPE_SECRET_KEY=your_stripe_secret_key
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🌐 Deployment

### Recommended Hosting

- **Frontend**: Vercel (free tier available)
- **Image Storage**: Cloudinary (25GB free)
- **Database**: Supabase (500MB free)
- **Payments**: Stripe

### Deploy to Vercel

1. Push code to GitHub
2. Connect GitHub repo to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically on every push

## 💰 Pricing Model

- **Pay-per-photo**: $9.99 per enhanced image
- **Subscription tiers** (coming soon):
  - Basic: $29/month (50 photos)
  - Pro: $99/month (200 photos)  
  - Enterprise: $299/month (unlimited)

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS, Framer Motion
- **AI**: OpenAI GPT-4 Vision API
- **Payments**: Stripe, Apple Pay, PayPal, GoPay
- **Storage**: Cloudinary
- **Deployment**: Vercel

## 📱 Screenshots

*Upload your first property photo to see the magic happen!*

## 🔧 Development

### Project Structure
```
src/
├── app/                 # Next.js App Router
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Homepage
│   └── globals.css     # Global styles
├── components/         # React components
│   ├── BeforeAfterSlider.tsx
│   ├── PhotoUpload.tsx
│   ├── StyleSelector.tsx
│   └── PaymentModal.tsx
└── api/               # API routes (coming soon)
```

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is proprietary software. All rights reserved.

## 📞 Support

For technical support or business inquiries, please contact: [your-email@example.com]

---

**Start enhancing your property photos today!** 🏠✨
