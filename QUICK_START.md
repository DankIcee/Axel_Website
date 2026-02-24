# Quick Start Guide

## Get Running in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Environment Variables

Create a `.env.local` file:
```bash
RESEND_API_KEY=your_api_key_here
```

**Get your Resend API key:**
1. Go to https://resend.com
2. Sign up or log in
3. Navigate to API Keys
4. Create a new API key
5. Copy and paste it into `.env.local`

### 3. Start the Development Server
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## What You'll See

### Home Page (/)
- Interactive hero section with fluid gradients
- Mouse-tracking animations
- Bento grid showcasing Asyxa's capabilities
- Stats section

### Portfolio (/portfolio)
- Shipcomarine - Maritime logistics platform
- Naas Trading - Enterprise trading ecosystem
- Sierra - Modern digital experience
- Immune.ae - Health & wellness mobile app

### Contact (/contact)
- Multi-step Project Blueprint form
- Real-time validation
- Email submissions to khasim.a@asyxa.com

## Production Build

```bash
npm run build
npm start
```

## Customization Tips

### Change Colors
Edit `app/globals.css` - look for the `:root` CSS variables

### Update Projects
Edit `app/portfolio/page.tsx` - modify the `projects` array

### Modify Contact Email
Edit `app/api/send-email/route.ts` - change the `to` field

### Add More Pages
Create new folders in `app/` following the existing pattern

## Need Help?

Check the full [README.md](./README.md) for detailed documentation.

---

Built with Next.js 14, Tailwind CSS, and Framer Motion 🚀
