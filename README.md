# Sami Ullah Khan - QA Engineer Portfolio

A modern, responsive portfolio website showcasing QA engineering expertise, projects, and skills. Built with vanilla HTML, CSS, and JavaScript for optimal performance and easy customization.

## 🚀 Features

### Design & User Experience
- **Modern & Clean Design**: Professional layout with smooth animations
- **Dark/Light Theme Toggle**: User preference is saved in localStorage
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **Smooth Scrolling**: Enhanced navigation experience
- **Scroll Animations**: Subtle fade-in effects on scroll
- **Fixed Header**: Always accessible navigation with backdrop blur

### Content Sections
- **Hero Section**: Eye-catching introduction with typing effect
- **About Me**: Professional background and key highlights
- **Featured Projects**: Interactive project cards with modal popups
- **Skills & Tools**: Categorized skills with hover effects
- **Certifications**: Placeholder section for future additions
- **Contact Information**: Professional contact details with icons

### Interactive Elements
- **Project Modals**: Detailed project information in popup windows
- **Hover Effects**: Engaging interactions on cards and buttons
- **Mobile Menu**: Hamburger menu for mobile navigation
- **Active Navigation**: Highlights current section in navigation
- **Theme Persistence**: Remembers user's theme preference

## 🛠 Technologies Used

- **HTML5**: Semantic markup for accessibility
- **CSS3**: Modern styling with CSS Grid, Flexbox, and CSS Variables
- **Vanilla JavaScript**: No frameworks for optimal performance
- **Font Awesome**: Icons for visual enhancement
- **Google Fonts**: Inter font family for typography

## 📁 File Structure

```
Sami-Portfolio-website/
├── index.html          # Main HTML structure
├── styles.css          # All CSS styles and responsive design
├── script.js           # JavaScript functionality
└── README.md           # Project documentation
```

## 🎨 Customization Guide

### Adding New Projects

1. **Update HTML**: Add a new project card in the projects section
```html
<div class="project-card" data-project="new-project">
    <div class="project-image">
        <i class="fas fa-icon-name"></i>
    </div>
    <div class="project-content">
        <h3 class="project-title">Project Name</h3>
        <p class="project-description">Project description</p>
        <div class="project-tags">
            <span class="tag">Tag 1</span>
            <span class="tag">Tag 2</span>
        </div>
        <button class="project-btn">Learn More</button>
    </div>
</div>
```

2. **Update JavaScript**: Add project data in `script.js`
```javascript
const projectData = {
    // ... existing projects
    'new-project': {
        title: 'Project Name',
        description: 'Detailed project description',
        details: `
            <h4>Key Achievements:</h4>
            <ul>
                <li>Achievement 1</li>
                <li>Achievement 2</li>
            </ul>
            <h4>Technologies Used:</h4>
            <p>Tech stack details</p>
        `
    }
};
```

### Adding New Skills

1. **Update HTML**: Add a new skill category
```html
<div class="skill-category">
    <h3 class="skill-category-title">
        <i class="fas fa-icon-name"></i>
        Category Name
    </h3>
    <div class="skill-items">
        <span class="skill-item">Skill 1</span>
        <span class="skill-item">Skill 2</span>
    </div>
</div>
```

### Customizing Colors & Theme

The website uses CSS custom properties for easy theming. Update the `:root` variables in `styles.css`:

```css
:root {
    --primary-color: #2563eb;      /* Main brand color */
    --secondary-color: #1e40af;    /* Secondary color */
    --accent-color: #3b82f6;       /* Accent color */
    --text-primary: #1f2937;       /* Primary text color */
    --text-secondary: #6b7280;     /* Secondary text color */
    /* ... other variables */
}
```

### Adding Certifications

Replace the "Coming Soon" content in the certifications section:

```html
<div class="certifications-content">
    <div class="certification-item">
        <i class="fas fa-certificate"></i>
        <h3>Certification Name</h3>
        <p>Issuing Organization</p>
        <span class="certification-date">2024</span>
    </div>
</div>
```

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## 🚀 Performance Features

- **No External Dependencies**: Except for Font Awesome and Google Fonts
- **Optimized Images**: Using Font Awesome icons instead of images
- **Debounced Scroll Events**: Performance optimization
- **CSS Variables**: Efficient theme switching
- **Minimal JavaScript**: Lightweight and fast

## 🔧 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 📝 Future Enhancements

The modular structure makes it easy to add:

- **Blog Section**: For sharing QA insights and experiences
- **Testimonials**: Client and colleague recommendations
- **Portfolio Gallery**: Screenshots of testing projects
- **Resume Download**: PDF download functionality
- **Contact Form**: Interactive contact form
- **Blog Integration**: CMS integration for blog posts
- **Analytics**: Google Analytics or similar tracking

## 🎯 SEO Features

- Semantic HTML structure
- Meta tags for social sharing
- Proper heading hierarchy
- Alt text for accessibility
- Fast loading times
- Mobile-friendly design

## 📞 Contact Information

- **Email**: sami.wadasol@gmail.com
- **LinkedIn**: [sami-ullah-khattak-](https://linkedin.com/in/sami-ullah-khattak-/)
- **GitHub**: [samikhan22](https://github.com/samikhan22)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**Built with ❤️ for showcasing QA engineering excellence** 