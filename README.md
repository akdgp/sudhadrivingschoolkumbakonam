# Sudha Driving School – Website

**Best Driving School in Kumbakonam, Tamil Nadu**

A modern, secure, SEO-optimized static website for Sudha Driving School.

---

## 📁 Project Structure

```
sudhadrivingschool-website/
├── index.html              # Home page
├── about.html              # About page
├── courses.html            # Courses page
├── gallery.html            # Gallery page
├── contact.html            # Contact page
├── sitemap.xml             # SEO sitemap
├── robots.txt              # Search engine rules
├── netlify.toml            # Netlify config + security headers
├── _headers                # Cloudflare Pages security headers
├── _redirects              # Cloudflare Pages redirects
├── css/
│   └── styles.css          # All styles
├── js/
│   ├── config.js           # ⚙️ EDIT THIS to change contact info
│   └── main.js             # All JavaScript functionality
└── images/
    ├── favicon.svg         # Site favicon
    ├── hero/               # Hero section images
    ├── about/              # About page images
    ├── courses/            # Course images
    ├── gallery/            # Gallery photos
    ├── vehicles/           # Vehicle photos
    └── training/           # Training photos
```

---

## ⚙️ How to Edit Contact Information

**All contact details are in one file:** `js/config.js`

Open `js/config.js` and edit:

```javascript
phone: "+91-9876543210",           // ← Change phone number
phoneDisplay: "+91 98765 43210",   // ← Change display format
whatsapp: "919876543210",          // ← Change WhatsApp number
email: "info@sudhadrivingschool.com", // ← Change email

address: {
  line1: "123, Main Road",         // ← Change address
  line2: "Near Bus Stand",
  city: "Kumbakonam",
  state: "Tamil Nadu",
  pincode: "612001",
},

googleMapsEmbed: "https://...",    // ← Change Google Maps embed URL
```

After saving, refresh the website – all pages update automatically.

---

## 🖼️ How to Add Your Photos

1. Place your photos in the `images/` subfolders:
   - `images/hero/` → Hero banner image (name it `hero-driving.jpg`)
   - `images/about/` → About page image (name it `about-school.jpg`)
   - `images/courses/` → Course images:
     - `lmv-training.jpg`
     - `hmv-training.jpg`
     - `two-wheeler-training.jpg`
     - `theory-classes.jpg`
     - `practical-training.jpg`
   - `images/gallery/` → Gallery photos:
     - `training-1.jpg`, `training-2.jpg`, etc.
     - `vehicle-1.jpg`, `vehicle-2.jpg`, etc.
     - `classroom-1.jpg`, `classroom-2.jpg`, etc.
     - `student-1.jpg`, `student-2.jpg`, etc.

2. **Optimize images before uploading**:
   - Use [TinyPNG](https://tinypng.com/) or [Squoosh](https://squoosh.app/)
   - Recommended: JPEG format, max 200KB per image
   - Hero image: 1200×500px
   - Gallery: 800×600px
   - Course images: 800×400px

---

## 🚀 Deployment Guide

### Option 1: GitHub Pages

1. **Create a GitHub repository:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Sudha Driving School website"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/sudhadrivingschool-website.git
   git push -u origin main
   ```

2. **Enable GitHub Pages:**
   - Go to your repository on GitHub
   - Settings → Pages
   - Source: Deploy from a branch
   - Branch: `main` / `root`
   - Click Save

3. **Custom Domain:**
   - In Settings → Pages → Custom domain
   - Enter: `sudhadrivingschool.com`
   - Add DNS records at your domain registrar:
     - Type: `CNAME` → `YOUR_USERNAME.github.io`
   - Enable "Enforce HTTPS"

4. **Live URL:** `https://YOUR_USERNAME.github.io/sudhadrivingschool-website/`

---

### Option 2: Cloudflare Pages

1. **Push code to GitHub** (same as above steps 1)

2. **Connect to Cloudflare Pages:**
   - Go to [Cloudflare Dashboard](https://dash.cloudflare.com/)
   - Pages → Create a project
   - Connect to GitHub → Select repository
   - Build settings:
     - Framework preset: None
     - Build command: _(leave empty)_
     - Build output directory: `/`
   - Click "Save and Deploy"

3. **Custom Domain:**
   - In your project → Custom domains
   - Add `sudhadrivingschool.com`
   - Update DNS: Point to Cloudflare Pages
   - HTTPS is automatic

4. **Security headers** are automatically applied via `_headers` file.

---

### Option 3: Netlify

1. **Push code to GitHub** (same as above)

2. **Connect to Netlify:**
   - Go to [Netlify](https://netlify.com/)
   - Add new site → Import from Git
   - Select your GitHub repository
   - Build settings:
     - Build command: _(leave empty)_
     - Publish directory: `.`
   - Click Deploy

3. **Custom Domain:**
   - Site settings → Domain management
   - Add custom domain: `sudhadrivingschool.com`
   - Update DNS records as shown by Netlify
   - SSL/HTTPS: Automatic (Let's Encrypt)

4. **Security headers** are applied via `netlify.toml`.

---

## 🔒 Security Checklist

| Security Measure | Status |
|---|---|
| XSS Prevention | ✅ Input sanitization in form |
| CSRF Protection | ✅ No server-side state (static site) |
| SQL Injection | ✅ No database used |
| Spam Prevention | ✅ Honeypot field + time-based detection |
| Form Rate Limiting | ✅ 30-second cooldown between submissions |
| Input Validation | ✅ Client-side validation with regex |
| HTTPS | ✅ Enforced via hosting provider |
| Content Security Policy | ✅ Via _headers / netlify.toml |
| X-Frame-Options | ✅ SAMEORIGIN |
| X-Content-Type-Options | ✅ nosniff |
| Referrer Policy | ✅ strict-origin-when-cross-origin |
| Permissions Policy | ✅ Restrictive camera/mic/payment |
| HSTS | ✅ max-age=31536000 |
| External links | ✅ rel="noopener noreferrer" |
| Form honeypot | ✅ Hidden field traps bots |
| Input max lengths | ✅ All fields have maxlength |

---

## 🔍 SEO Configuration

| SEO Feature | Status |
|---|---|
| Meta titles & descriptions | ✅ Unique per page |
| Target keywords | ✅ Embedded in content |
| Structured data (Schema.org) | ✅ DrivingSchool, Courses, Contact |
| OpenGraph tags | ✅ All pages |
| Twitter cards | ✅ Home page |
| Sitemap.xml | ✅ All 5 pages |
| Robots.txt | ✅ Configured |
| Canonical URLs | ✅ All pages |
| Mobile responsive | ✅ Full responsive design |
| Fast loading | ✅ Lazy images, optimized CSS |
| Semantic HTML | ✅ Proper heading hierarchy |
| Alt text on images | ✅ Descriptive alt text |
| Internal linking | ✅ Full site navigation |
| Local SEO keywords | ✅ Kumbakonam, Tamil Nadu |

### Target Keywords:
- Best Driving School in Kumbakonam
- Driving School Kumbakonam
- LMV Driving School Kumbakonam
- HMV Driving School Tamil Nadu
- Car Driving Classes Kumbakonam
- Two Wheeler Training Kumbakonam

---

## 📊 Performance Optimization

- ✅ Lazy loading images (`loading="lazy"`)
- ✅ Optimized CSS (single file, no framework overhead)
- ✅ Minimal JavaScript (vanilla JS, no heavy frameworks)
- ✅ CDN for fonts and icons (Google Fonts, cdnjs)
- ✅ Proper cache headers for static assets
- ✅ Responsive images with width/height attributes
- ✅ Smooth scroll and GPU-accelerated animations
- ✅ Fallback images via `onerror` attribute

---

## 🛠️ How to Maintain the Website

### Regular Updates:
1. **Add new photos:** Drop images into `images/gallery/` folder
2. **Change contact info:** Edit `js/config.js`
3. **Update testimonials:** Edit the testimonial cards in `index.html`
4. **Add new courses:** Copy a course card block in `courses.html`
5. **Update Google Maps:** Get new embed URL from Google Maps → Share → Embed → Copy HTML, then update in `config.js`

### After Changes:
1. Save files
2. Commit & push to GitHub:
   ```bash
   git add .
   git commit -m "Updated website content"
   git push
   ```
3. Website auto-deploys (Netlify/Cloudflare/GitHub Pages)

### Monthly Checklist:
- [ ] Update photos and gallery
- [ ] Check all links are working
- [ ] Update sitemap.xml dates
- [ ] Review and respond to Google reviews
- [ ] Post on social media linking to website
- [ ] Check Google Search Console for SEO issues
- [ ] Monitor Google PageSpeed score

---

## 📱 Bonus Features Included

- ✅ WhatsApp floating chat button (pulsing animation)
- ✅ Google Reviews section with rating display
- ✅ Student success counter (animated on scroll)
- ✅ Fully mobile-friendly responsive UI
- ✅ Fast-loading design (minimal dependencies)
- ✅ Back-to-top button
- ✅ Gallery with filter & lightbox
- ✅ Contact form with WhatsApp integration
- ✅ Call button for mobile users

---

## 📞 Support

For website updates or technical support, modify `js/config.js` for any contact detail changes. All phone numbers, WhatsApp, email, and address update across all pages automatically.

---

**Built for Sudha Driving School, Kumbakonam, Tamil Nadu, India**
