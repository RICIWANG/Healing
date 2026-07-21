You are a senior full-stack architect and product engineer.

This is an existing local web application (single-project prototype).  
It is NOT production-ready and currently has no backend separation, no database, and no payment system.

Your task is to UPGRADE this app into a production-ready, monetizable SaaS healing AI application.

---

# 🧠 Product Concept

The product is a "Healing AI Emotional Support App" that provides:

- Emotional state detection (user selects mood: anxious, lost, lonely, tired, nostalgic, longing)
- AI-generated:
  - healing messages
  - poetry + philosophy content
  - calming image prompts
  - calming music prompts (ambient healing soundscape)
- A structured “healing experience session”

---

# 🎯 Business Goal

Transform this into a paid product with:

- Freemium model
- Subscription plan
- Usage limits for free users
- Stripe-based payment system

---

# 🏗️ REQUIRED SYSTEM ARCHITECTURE

Design and refactor into:

## 1. Frontend
- Framework: Next.js (preferred) OR React + Vite
- Responsive UI (mobile-first)
- Pages:
  - Home / Mood selection
  - Healing session page
  - Library (saved healing content)
  - Pricing page
  - Login/Register page

---

## 2. Backend API
Create backend separation:

- Node.js (Express or Next.js API routes)
- Responsibilities:
  - User authentication
  - Subscription management
  - AI request handling
  - Rate limiting per user tier
  - Content delivery (healing library)

---

## 3. Database (required)
Use Supabase or PostgreSQL or MongoDB.

Entities:

### User
- id
- email
- password_hash
- subscription_plan (free / pro)
- usage_count_today
- created_at

### HealingSession
- id
- user_id
- mood
- generated_content (JSON)
- created_at

### Payment
- user_id
- stripe_customer_id
- plan
- status

---

## 4. AI Layer (Core Engine)

Central AI service:

### Inputs:
- mood (anxious / lost / lonely / etc.)
- user history (optional)
- language preference

### Outputs:
- healingMessage (≥30 characters, emotional support)
- poetic content
- philosophy quote
- imagePrompt (IMPORTANT: NO modern/tech/cyber elements, only natural/poetic scenes)
- musicPrompt (ambient, slow, non-intrusive healing soundscape)

---

## 5. Monetization Layer

Implement:

### Free Tier:
- 3 healing sessions/day
- basic content only
- no history access

### Paid Tier (Pro):
- unlimited sessions
- saved library
- enhanced AI output
- music generation prompts
- priority response

### Payment:
- Stripe subscription integration

---

## 🎨 Content Rules (VERY IMPORTANT)

All generated content must follow:

### Image Prompt Rules:
- NO modern technology
- NO digital/AI/VR/urban neon/cyberpunk
- ONLY:
  - nature
  - ink painting
  - watercolor
  - oil painting
  - classical scenery
  - poetic landscapes

### Music Prompt Rules:
- must be "healing stabilization music"
- NOT emotional matching music
- always calming, grounding, slow tempo
- instruments: piano, soft strings, flute, ambient pads
- no aggressive rhythm, no EDM

---

## 🧱 Code Refactoring Requirements

You must:

1. Separate frontend and backend clearly
2. Replace local static data with database-driven system
3. Convert all healing content into structured JSON schema
4. Add API service layer:
   - /api/auth
   - /api/session
   - /api/generate
   - /api/subscription
5. Add environment config (.env)
6. Add error handling + logging
7. Add rate limiting for free users

---

## 💰 MVP SUCCESS CRITERIA

- User can complete a healing session in < 10 seconds
- AI generates structured emotional support content
- System can support payment and subscription
- App is deployable on Vercel + backend hosting
- Ready for first paying users

---

## 🚀 Deliverables

1. System architecture diagram (text description)
2. Folder structure
3. API specification
4. Database schema
5. Refactored core code structure
6. Deployment plan (low cost)

---

## ⚠️ Important Constraint

Keep architecture SIMPLE.

Do NOT over-engineer.

This is a solo-founder MVP aiming for first revenue, not enterprise system.