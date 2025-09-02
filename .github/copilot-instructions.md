# Real Estate Photo Editor - Development Instructions

This is a Next.js application for AI-powered real estate photo editing.

## Project Overview
- **Type**: Next.js 14 with TypeScript
- **Purpose**: Real estate photo enhancement using GPT Vision API
- **Key Features**: Before/after slider, payment integration, watermark system

## Development Guidelines
- Use TypeScript for all new files
- Follow component-based architecture
- Implement responsive design with Tailwind CSS
- Maintain clean, readable code with proper comments

## Key Components
- `BeforeAfterSlider`: Interactive image comparison
- `PhotoUpload`: Drag & drop file upload
- `StyleSelector`: AI editing style selection
- `PaymentModal`: Multi-payment gateway integration

## API Integration
- OpenAI GPT-4 Vision for image processing
- Stripe for payment processing
- Cloudinary for image storage

## Deployment
- Primary: Vercel
- Environment variables required for all API integrations
