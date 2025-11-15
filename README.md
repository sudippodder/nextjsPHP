# NS Tech Service Website

A modern, responsive website for a web and mobile development company built with Next.js frontend and JSON-based data storage (ready for PHP backend integration).

## 🚀 Features

### Pages
- **Home** - Hero section, services overview, featured portfolio, testimonials, and CTAs
- **Services** - Detailed service offerings with features, tools, and benefits
- **Portfolio** - Grid layout with 10 sample projects and filtering
- **Portfolio Details** - Dynamic pages for each project with challenge, solution, tech stack, and results
- **About** - Company story, core values, process, team, and achievements
- **Contact** - Contact form with validation and submission handling

### Key Features
- ✨ Smooth animations with Framer Motion
- 📱 Fully responsive design (mobile, tablet, desktop)
- 🎨 Modern UI with Tailwind CSS and shadcn/ui components
- 🖼️ Optimized images from Unsplash
- 🔍 SEO-optimized with metadata
- 📊 10 sample portfolio projects with dummy data
- 📝 Working contact form
- 🎯 Professional color scheme (blue, indigo, yellow accents)

## 📁 Project Structure

```
/app
├── app/
│   ├── page.js                      # Home page
│   ├── layout.js                    # Root layout with header/footer
│   ├── globals.css                  # Global styles
│   ├── services/page.js             # Services page
│   ├── portfolio/
│   │   ├── page.js                  # Portfolio listing
│   │   └── [slug]/page.js           # Portfolio detail pages
│   ├── about/page.js                # About page
│   └── contact/page.js              # Contact page
├── components/
│   ├── Header.js                    # Navigation header
│   ├── Footer.js                    # Footer component
│   └── ui/                          # shadcn/ui components
├── public/
│   └── data/
│       ├── portfolio.json           # 10 portfolio items
│       ├── testimonials.json        # Customer testimonials
│       └── services.json            # Service offerings
├── lib/
│   └── utils.js                     # Utility functions
└── package.json                     # Dependencies
```

## 🛠️ Technologies Used

- **Frontend Framework**: Next.js 14.2
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Data Storage**: JSON files (ready for PHP backend)

## 📦 Installation & Setup

1. **Install dependencies:**
   ```bash
   cd /app
   yarn install
   ```

2. **Run development server:**
   ```bash
   yarn dev
   ```

3. **Access the site:**
   - Open http://localhost:3000

## 🔧 PHP Backend Integration (Future)

The current implementation uses JSON files for data storage. To integrate with PHP backend:

### Required PHP Endpoints:

1. **Portfolio List API**
   ```
   GET /api/portfolio-list.php
   Response: Array of portfolio items
   ```

2. **Portfolio Detail API**
   ```
   GET /api/portfolio-details.php?slug=project-slug
   Response: Single portfolio item details
   ```

3. **Contact Form Submission**
   ```
   POST /api/contact-submit.php
   Body: { name, email, phone, company, projectType, budget, message }
   Response: { success: boolean, message: string }
   ```

4. **Services List API**
   ```
   GET /api/services-list.php
   Response: Array of service offerings
   ```

5. **Testimonials API**
   ```
   GET /api/testimonials-list.php
   Response: Array of testimonials
   ```

### Integration Steps:

1. Update API calls in page components to point to PHP backend
2. Replace `fetch('/data/...json')` with `fetch('https://your-backend.com/api/...')`
3. Implement CORS headers in PHP if frontend is on different domain
4. Add authentication if needed
5. Implement email sending in PHP contact handler

## 📄 Data Structure

### Portfolio Item
```json
{
  "id": 1,
  "slug": "project-slug",
  "title": "Project Title",
  "client": "Client Name",
  "category": "Web Development",
  "image": "image-url",
  "thumbnail": "thumbnail-url",
  "problem": "Problem statement",
  "solution": "Solution description",
  "techStack": ["React", "Node.js", "MongoDB"],
  "results": ["Result 1", "Result 2", "Result 3"]
}
```

### Service
```json
{
  "id": 1,
  "title": "Service Name",
  "icon": "IconName",
  "description": "Service description",
  "features": ["Feature 1", "Feature 2"],
  "tools": ["Tool 1", "Tool 2"],
  "benefits": ["Benefit 1", "Benefit 2"]
}
```

### Testimonial
```json
{
  "id": 1,
  "name": "Client Name",
  "position": "CEO",
  "company": "Company Name",
  "image": "image-url",
  "text": "Testimonial text",
  "rating": 5
}
```

## 🎨 Design System

### Colors
- Primary: Blue (#2563eb) to Indigo (#4338ca)
- Accent: Yellow (#facc15)
- Background: White (#ffffff)
- Text: Gray scale

### Typography
- Font Family: Inter
- Headings: Bold, large sizes
- Body: Regular, readable sizes

### Components
- Cards with hover effects
- Rounded corners
- Smooth transitions
- Shadow elevations

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🔒 Contact Form

Currently stores submissions in browser console. To enable email functionality:
1. Set up PHP email handler on backend
2. Update form submission in `/app/contact/page.js`
3. Configure SMTP settings in PHP

## 📈 Performance Optimization

- ✅ Image optimization with Next.js Image component
- ✅ Lazy loading for images
- ✅ Code splitting by route
- ✅ Optimized bundle size
- ✅ Fast page transitions

## 🌐 SEO Features

- Meta tags on all pages
- OpenGraph tags for social sharing
- Semantic HTML structure
- Fast loading times
- Mobile-friendly design

## 🚀 Deployment

For production deployment:
1. Build the application: `yarn build`
2. Start production server: `yarn start`
3. Or deploy to Vercel, Netlify, or any Next.js hosting

## 📝 Customization

### Update Company Info
- Edit company name in Header and Footer components
- Update contact information in Footer and Contact page
- Modify content in JSON files

### Add More Portfolio Items
- Edit `/public/data/portfolio.json`
- Add new items following the existing structure

### Customize Colors
- Update Tailwind config in `tailwind.config.js`
- Modify gradient colors in page components

## 📞 Support

For questions or issues:
- Email: info@nstechservice.com
- Phone: +1 (555) 123-4567

## 📄 License

Proprietary - NS Tech Service © 2025
