# 🎙️ VoxCraft AI — Free Text to Speech Converter

> **Turn words into voice — instantly.**
> A complete, production-ready text-to-speech web app with AdSense monetisation and SaaS growth plan.

[![Live Demo](https://img.shields.io/badge/Live-Demo-6C63FF?style=for-the-badge)](https://yourdomain.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)
[![Made with Vanilla JS](https://img.shields.io/badge/Vanilla-JS-F0DB4F?style=for-the-badge&logo=javascript)](script.js)

---

## 📁 Project Structure

```
voxcraft-tts/
├── index.html      ← Main converter page
├── about.html      ← About page (SEO content)
├── privacy.html    ← Privacy Policy (AdSense compliant)
├── terms.html      ← Terms of Service
├── style.css       ← Full responsive stylesheet + dark mode
├── script.js       ← All JS logic (TTS, download, UI)
└── README.md       ← This file
```

---

## 🚀 Quick Start

1. Clone or download this repository
2. Open `index.html` in any modern browser
3. That's it — no build step, no dependencies, no server needed

```bash
git clone https://github.com/yourusername/voxcraft-tts.git
cd voxcraft-tts
open index.html   # or use VS Code Live Server
```

---

## 🎨 1. BRANDING

### Brand Name
**VoxCraft AI**
- *Vox* = Latin for "voice"
- *Craft* = artisan quality, crafted with care
- *AI* = future-forward, tech-forward

### Tagline
> "Turn words into voice — instantly."

### Logo Concept
- Shape: Rounded square icon (8px radius)
- Icon: Sine wave/audio waveform in white on accent background
- Style: Flat, geometric, minimal
- Font: Syne (display) + DM Sans (body)

### Color Palette

| Role            | Hex       | Usage                        |
|-----------------|-----------|------------------------------|
| Primary Accent  | `#6C63FF` | Buttons, links, highlights   |
| Accent Hover    | `#5A52E0` | Hover states                 |
| Secondary       | `#FF6B6B` | Download button, alerts      |
| Success         | `#22C55E` | Success states, badge dot    |
| Background      | `#F8F9FF` | Page background (light)      |
| Dark Background | `#0B0A18` | Page background (dark)       |
| Card (light)    | `#FFFFFF` | Card surfaces                |
| Card (dark)     | `#13122A` | Card surfaces (dark mode)    |

---

## 📝 2. SEO CONTENT

### Meta Tags (index.html)

```html
<title>VoxCraft AI – Free Text to Speech Converter | AI Voice Generator Online</title>
<meta name="description" content="VoxCraft AI is a free, fast text to speech converter.
  Convert any text to natural-sounding audio instantly. Multiple voices, pitch & speed
  control. No signup needed." />
<meta name="keywords" content="text to speech free, convert text to audio,
  AI voice generator, text to speech online, TTS converter, free voice generator,
  speech synthesis, AI text reader, text to audio download, voice converter online" />
```

### Target Keywords (Primary)
- `text to speech free`
- `convert text to audio`
- `AI voice generator online`
- `text to speech converter`
- `free TTS tool`

### Target Keywords (Long-tail, India-focused)
- `text to speech in Hindi free`
- `convert text to audio online free India`
- `free AI voice generator no signup`
- `text to audio download free`

---

## 💰 3. ADSENSE MONETISATION SETUP

### Ad Placements in This Project

| Location              | Format     | Notes                             |
|-----------------------|------------|-----------------------------------|
| Top of page           | 728×90     | Leaderboard — high CTR            |
| Bottom of page        | 728×90     | Catches exit-intent traffic       |
| (Recommended add-on)  | 300×250    | Between Features & How-It-Works   |
| (Recommended add-on)  | Responsive | Inside converter card (sidebar)   |

### To Activate AdSense
1. Replace the `<!-- Top AdSense Banner -->` comment block with your AdSense `<ins>` tag
2. Replace the `<!-- Bottom AdSense Banner -->` comment block similarly
3. Add your Publisher ID (`ca-pub-XXXXXXXXXXXXXXXX`)

### AdSense Approval Strategy

#### ✅ Pages Required Before Applying
- [x] Home page with original, useful content (index.html)
- [x] About page (about.html)
- [x] Privacy Policy (privacy.html)
- [x] Terms of Service (terms.html)
- [ ] Contact page or email link ✓ (in footer)

#### ✅ Content Requirements
- Minimum 15–20 posts/pages OR a well-structured single-page app with substantial content
- Each page must have 300+ words of original content
- No duplicate content, no thin pages
- No copyrighted or adult content

#### ✅ Technical Requirements
- Mobile responsive ✓
- Fast page load (no heavy scripts) ✓
- Working navigation ✓
- SSL (HTTPS) — required: use GitHub Pages, Netlify, or Vercel (all free + auto-HTTPS)
- Custom domain recommended (e.g. voxcraftai.com)

#### ✅ Traffic Requirements (Unofficial)
- Apply after at least 2–4 weeks of consistent traffic
- Target 50–100 daily visitors before applying
- Drive traffic via: social media, YouTube shorts, WhatsApp groups, Reddit, Quora

#### ❌ Common Rejection Reasons & Fixes

| Rejection Reason           | Fix                                              |
|----------------------------|--------------------------------------------------|
| Insufficient content       | Add a blog section with 5–10 TTS-related articles|
| No privacy policy          | Already included in this project ✓               |
| Site under construction     | Make sure all pages are live before applying     |
| Copyrighted content        | Never paste copyrighted text as examples         |
| Invalid traffic            | Never click your own ads                         |
| Adult/harmful content      | Already clean ✓                                  |

#### 📝 Step-by-Step AdSense Approval Guide
1. Deploy site on GitHub Pages / Netlify (free)
2. Set up a custom domain (optional but recommended)
3. Ensure HTTPS is active
4. Add 5–10 blog articles (e.g. "Top 10 Uses of Text to Speech", "How TTS Helps Students")
5. Wait 2–4 weeks, drive 100+ daily visitors
6. Go to adsense.google.com → Sign up → Add your site URL
7. Add the AdSense verification code to `<head>` of all pages
8. Wait 2–14 days for review
9. Once approved, replace ad placeholders with your actual `<ins>` tags

---

## 🚀 4. SaaS GROWTH PLAN (6-Figure Roadmap)

### Phase 1 — Free Tool (Month 1–3): Build Traffic
- Launch on GitHub Pages, Product Hunt, Reddit r/webdev, r/artificial
- Create 10 SEO blog posts targeting TTS keywords
- Make 5 YouTube Shorts showing the tool in action
- Share in 20+ Facebook Groups & WhatsApp communities

### Phase 2 — Freemium Model (Month 4–6): First $$$
#### Free Tier
- Up to 1,000 characters per conversion
- Standard browser voices
- 3 downloads per day

#### Pro Tier — ₹299/month or $4.99/month
- Unlimited characters
- Premium AI voices (ElevenLabs/Google TTS API integration)
- Unlimited downloads
- No ads
- History of conversions

#### Payment Integration
- Razorpay (India) + Stripe (International)
- Gumroad (no-code option to start fast)

### Phase 3 — API & B2B (Month 7–12): Scale Revenue
#### Developer API
- REST API: `POST /api/tts` → returns audio URL
- Pricing: $9/month (1,000 calls), $29/month (10,000 calls), $99/month (unlimited)
- Use cases: Chatbots, e-learning platforms, customer service

#### White-label Option
- Sell the whole codebase as a white-label product ($299 one-time)
- Target: EdTech startups, content agencies, bloggers

### Feature Roadmap

| Quarter | Feature                          |
|---------|----------------------------------|
| Q1      | Basic TTS, dark mode, download   |
| Q2      | User accounts, conversion history|
| Q2      | Premium voice API (ElevenLabs)   |
| Q3      | Multi-language batch processing  |
| Q3      | Chrome extension                 |
| Q4      | AI voice cloning (ElevenLabs)    |
| Q4      | Embeddable website widget        |
| Y2      | Mobile app (React Native)        |

### Revenue Projections (Conservative)

| Month | Free Users | Pro Users | MRR (USD) |
|-------|------------|-----------|-----------|
| 3     | 500        | 10        | $50       |
| 6     | 5,000      | 100       | $500      |
| 9     | 20,000     | 400       | $2,000    |
| 12    | 50,000     | 1,000     | $5,000    |

### Growth Channels

#### SEO (Free, Long-term)
- Target: "text to speech free", "convert text to audio", "AI voice generator"
- Blog topics: "TTS for students", "Best free TTS tools 2025", "How to use TTS for podcasts"
- Aim for 50+ indexed pages within 6 months

#### YouTube / Shorts (Free, Medium-term)
- 30-second demos of tool features
- "How I built a TTS tool that earns $500/month" (document the journey)
- Tutorial: "How to use text to speech for studying"

#### Affiliate Marketing
- Earn commissions recommending: ElevenLabs, Descript, Murf.ai
- Add a "Compare tools" blog post with affiliate links

#### Product Hunt Launch
- Schedule a Product Hunt launch after reaching 500 users
- Build an email list pre-launch for upvotes

---

## 🛠️ Tech Stack

| Layer      | Technology                    |
|------------|-------------------------------|
| HTML       | Semantic HTML5                |
| CSS        | Custom CSS (CSS Variables)    |
| JavaScript | Vanilla ES6+ (no frameworks)  |
| Fonts      | Google Fonts (Syne + DM Sans) |
| TTS Engine | Web Speech API (browser-native)|
| Audio Rec  | MediaRecorder API             |
| Hosting    | GitHub Pages / Netlify / Vercel|

---

## 📱 Browser Support

| Browser    | TTS | Download |
|------------|-----|----------|
| Chrome     | ✅  | ✅        |
| Edge       | ✅  | ✅        |
| Firefox    | ✅  | ⚠️ Limited|
| Safari     | ✅  | ⚠️ Limited|
| Mobile Chrome | ✅ | ✅      |

> Note: Audio download via MediaRecorder works best on Chrome/Edge. On Safari/Firefox, the tool will play speech but the download feature may have limitations due to browser API constraints.

---

## 📄 License

MIT License — free to use, modify, and distribute.
See [LICENSE](LICENSE) for details.

---

## 🙏 Credits

Built with ❤️ by VoxCraft AI.
Powered by the Web Speech API.

---

*Star ⭐ this repo if it helped you!*
