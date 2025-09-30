# InCLA Website - Standalone HTML Version

This is a standalone HTML version of the Institute of Consecrated Life in Africa (InCLA) website, converted from the original Next.js application.

## 📁 Project Structure

```
html-version/
├── index.html              # Homepage
├── about.html              # About page
├── contact.html            # Contact page
├── academicPro.html        # Academic Programs page
├── lMasters.html           # Licentiate/Masters page
├── diploma.html            # Diploma page
├── certificate.html        # Certificate page
├── news.html               # News & Events page
├── admissionReq.html       # Admission Requirements page
├── admissionList.html      # Admission List page
├── clweek.html             # Consecrated Life Week page
├── retreat.html            # Retreat Services page
├── userLogin.html          # User Login page
├── assets/                 # Static assets directory
│   └── images/            # Images and media files
└── README.md              # This file
```

## 🚀 Features

- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile devices
- **Modern UI**: Clean, modern design using Tailwind CSS
- **Interactive Navigation**: Dropdown menus and mobile-friendly navigation
- **Accessibility**: Semantic HTML structure and proper ARIA labels
- **Fast Loading**: Optimized images and minimal dependencies
- **Cross-browser Compatible**: Works on all modern browsers

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **Tailwind CSS**: Utility-first CSS framework (via CDN)
- **Font Awesome**: Icons (via CDN)
- **Google Fonts**: Roboto Slab font family
- **Vanilla JavaScript**: Interactive functionality

## 📋 Pages Overview

### Main Pages
- **Homepage** (`index.html`): Features hero section, about preview, academic programs, latest updates, testimonials, and footer
- **About** (`about.html`): Institution history, vision, mission, and administration information
- **Contact** (`contact.html`): Contact information and contact form
- **News & Events** (`news.html`): Latest updates and news with pagination

### Academic Pages
- **Academic Programs** (`academicPro.html`): Overview of all academic offerings
- **Licentiate/Masters** (`lMasters.html`): Detailed information about Masters programs
- **Diploma** (`diploma.html`): Diploma program requirements and details
- **Certificate** (`certificate.html`): Certificate course information

### Admission Pages
- **Admission Requirements** (`admissionReq.html`): General and specific admission requirements
- **Admission List** (`admissionList.html`): Published admission lists
- **User Login** (`userLogin.html`): Portal access for students, lecturers, and admin

### Special Programs
- **Consecrated Life Week** (`clweek.html`): Annual celebration and program details
- **Retreat Services** (`retreat.html`): Various retreat programs and booking information

## 🚀 Deployment Options

### Option 1: Simple Web Server (Recommended for Development)

1. **Using Python (if installed):**
   ```bash
   cd html-version
   python -m http.server 8080
   ```
   Then visit: `http://localhost:8080`

2. **Using Node.js (if installed):**
   ```bash
   cd html-version
   npx serve .
   ```

3. **Using PHP (if installed):**
   ```bash
   cd html-version
   php -S localhost:8080
   ```

### Option 2: Static Hosting Services

#### Netlify (Free)
1. Create account at [netlify.com](https://netlify.com)
2. Drag and drop the `html-version` folder to Netlify dashboard
3. Your site will be live instantly with a custom URL

#### Vercel (Free)
1. Create account at [vercel.com](https://vercel.com)
2. Install Vercel CLI: `npm i -g vercel`
3. Run `vercel` in the `html-version` directory
4. Follow the prompts

#### GitHub Pages (Free)
1. Create a GitHub repository
2. Upload the `html-version` contents to the repository
3. Enable GitHub Pages in repository settings
4. Your site will be available at `https://username.github.io/repository-name`

#### Firebase Hosting (Free tier available)
1. Install Firebase CLI: `npm install -g firebase-tools`
2. Run `firebase login` and `firebase init hosting`
3. Set public directory to current folder
4. Run `firebase deploy`

### Option 3: Traditional Web Hosting

Upload the contents of the `html-version` folder to your web hosting provider's public directory (usually `public_html`, `www`, or `htdocs`).

## 🔧 Customization

### Updating Content
- Edit the HTML files directly to update content
- Images are stored in `assets/images/` directory
- Update navigation links in each HTML file if adding new pages

### Styling Changes
- The project uses Tailwind CSS via CDN
- Custom colors are defined in the Tailwind config within each HTML file:
  - `InCLA-purple`: #66165A
  - `InCLA-black-100`: #1E1E1E
  - `InCLA-grey-200`: #D1D1D1
  - `InCLA-brown`: #8B4513
  - `InCLA-blue`: #1E3A8A

### Adding New Pages
1. Create a new HTML file following the existing structure
2. Copy the navigation and footer from existing pages
3. Update navigation links in all pages to include the new page

## 📱 Responsive Breakpoints

The website is optimized for the following breakpoints:
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🔗 External Links

The website includes links to external portals:
- Student Portal: `https://portal.InCLA.edu.ng/student/login`
- Lecturer Portal: `https://portal.InCLA.edu.ng/lecturer/login`
- Admin Portal: `https://portal.InCLA.edu.ng/admin/login`
- Admissions Portal: `https://portal.InCLA.edu.ng/admissions/login`

## 📞 Contact Information

- **Email**: info@InCLA.edu.ng
- **Phone**: +234 812 345 6789
- **Website**: [InCLA Official Website](https://InCLA.edu.ng)

## 🐛 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Internet Explorer 11+ (limited support)

## 📝 Notes

- All images should be placed in the `assets/images/` directory
- The website uses CDN resources for Tailwind CSS and Font Awesome
- JavaScript functionality is minimal and uses vanilla JS for better compatibility
- Forms are set up for frontend display; backend integration required for functionality

## 🤝 Contributing

To contribute to this project:
1. Make your changes to the HTML files
2. Test across different devices and browsers
3. Ensure all links work correctly
4. Maintain consistent styling and structure

## 📄 License

This project is created for the Institute of Consecrated Life in Africa (InCLA). All rights reserved.

---

**Last Updated**: January 2025
**Version**: 1.0.0