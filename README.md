# 心屿·随机疗愈亭 - SaaS Healing App

A production-ready SaaS healing application that provides AI-powered emotional support with monetization features.

## Features

### Core Functionality
- **Emotional State Detection**: Users select their mood (anxious, lost, lonely, tired, nostalgic, longing)
- **AI-Generated Content**:
  - Healing messages
  - Poetry and philosophy content
  - Calming image prompts (no modern technology, only natural scenes)
  - Healing music prompts (ambient, slow tempo)
- **Structured Healing Session**: Complete emotional support experience
- **User Authentication**: Login/registration with JWT
- **Subscription Management**: Freemium model with WeChat Pay & Alipay integration

### Frontend (Next.js)
- **Pages**:
  - Home / Mood selection
  - Healing session page
  - Library (saved healing content)
  - Pricing page
  - Login/Register
  - User profile
- **Tech Stack**:
  - Next.js 14 with App Router
  - Tailwind CSS
  - Lucide React icons
  - Framer Motion for animations

### Backend (API Routes)
- **Authentication API**: `/api/auth/*`
- **Session API**: `/api/sessions/*`
- **AI Generation API**: `/api/generate/*`
- **Subscription API**: `/api/subscription/*`

### Database (Supabase)
- **Users**: id, email, password_hash, subscription_plan, usage_count_today
- **HealingSession**: id, user_id, mood, generated_content, created_at
- **Subscriptions**: user_id, stripe_customer_id, plan, status, current_period_end

### Monetization
- **Free Tier**: 3 sessions/day, basic content
- **Pro Tier**: Unlimited sessions, saved library, enhanced AI, music prompts
- **WeChat Pay & Alipay Integration**: Complete payment flow

## Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Supabase account
- Stripe account

### Setup

1. **Clone and Install**
```bash
git clone <repository-url>
cd healing-app-saas
npm install
```

2. **Environment Variables**
```bash
cp .env.example .env
# Fill in your credentials
```

3. **Database Setup**
```bash
# Create Supabase project
# Run the schema.sql script in your Supabase SQL editor
```

4. **Chinese Payment Setup**
```bash
# Configure WeChat Pay and Alipay:
# 1. Register as WeChat Pay and Alipay merchant
# 2. Get app IDs and API keys
# 3. Set up notification URLs
# 4. Configure certificates for WeChat Pay
```

5. **Run Development Server**
```bash
npm run dev
```

## Architecture

```
src/
├── app/                     # Next.js App Router
│   ├── (auth)/            # Auth pages group
│   ├── api/               # API routes
│   ├── session/           # Healing session page
│   ├── library/           # Saved content
│   ├── pricing/           # Pricing page
│   └── profile/           # User profile
├── components/            # React components
├── lib/                   # Utility libraries
├── services/              # Business logic
└── utils/                 # Helper functions
```

## Deployment

### Vercel (Frontend)
1. Connect repository to Vercel
2. Set environment variables
3. Deploy

### Supabase (Backend & Database)
1. Create project
2. Set environment variables
3. Run database migrations

### WeChat Pay & Alipay
1. Configure webhooks for:
   - `checkout.session.completed`
   - `invoice.payment_succeeded`
   - `customer.subscription.deleted`

## Content Guidelines

### Image Prompts
- ✅ Nature scenes
- ✅ Ink painting, watercolor, oil painting
- ✅ Classical scenery, poetic landscapes
- ❌ Modern technology
- ❌ Digital/AI/VR/urban neon/cyberpunk

### Music Prompts
- ✅ Healing stabilization music
- ✅ Piano, soft strings, flute, ambient pads
- ✅ Slow tempo, no aggressive rhythm
- ❌ Emotional matching music
- ❌ EDM

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Sessions
- `GET /api/sessions` - Get user's sessions
- `DELETE /api/sessions?id=X` - Delete session

### Generation
- `POST /api/generate/healing` - Generate healing content

### Subscription
- `POST /api/payment/wechat/create-order` - Create WeChat Pay order
- `POST /api/payment/alipay/create-order` - Create Alipay order

## Development Commands

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Type checking
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details