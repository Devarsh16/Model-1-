# ShopVibe E-Commerce - Modular Component Structure

## 📁 Project Structure

```
Model-1-/
├── index.html                      # Main entry point (to be created)
├── styles.css                      # All CSS styles
├── script.js                       # All JavaScript logic (from original HTML)
│
├── header.html                     # Header component
├── navigation.html                 # Navigation bar
├── footer.html                     # Footer component
├── toast.html                      # Toast notification component
├── hero.html                       # Hero section component
│
├── components/
│   ├── product-card.html          # Product card template
│   ├── category-card.html         # Category card template
│   ├── cart-item.html             # Cart item template
│   ├── order-card.html            # Order card template
│   ├── testimonial-card.html      # Testimonial card template
│   ├── button-components.html     # All button variations
│   ├── form-components.html       # Form inputs and checkboxes
│   ├── auth-components.html       # Auth forms (login/register)
│   └── section-components.html    # Section header and page hero
│
└── pages/
    ├── home.html                  # Home page
    ├── category.html              # Categories page
    ├── products.html              # All products page
    ├── product-detail.html        # Product detail page
    ├── cart.html                  # Shopping cart
    ├── payment.html               # Payment/checkout page
    ├── order-success.html         # Order confirmation page
    ├── login.html                 # Login page
    ├── register.html              # Registration page
    ├── profile.html               # User profile page
    ├── orders.html                # Order history page
    ├── about.html                 # About us page
    └── contact.html               # Contact page
```

## 🎨 Component Categories

### Layout Components
- `header.html` - Top navigation with logo, search, and user actions
- `navigation.html` - Secondary navigation menu
- `footer.html` - Footer with links and social media

### Page Components (Located in `/pages/`)
- `home.html` - Landing page with hero, categories, and featured products
- `category.html` - Browse products by category
- `products.html` - All products with filters and sorting
- `product-detail.html` - Single product details with options
- `cart.html` - Shopping cart review
- `payment.html` - Checkout and payment form
- `order-success.html` - Order confirmation
- `login.html` - User login page
- `register.html` - User registration page
- `profile.html` - User account management
- `orders.html` - Order history and tracking
- `about.html` - Company information
- `contact.html` - Contact form and information

### UI Components (Located in `/components/`)
- `product-card.html` - Reusable product card template
- `category-card.html` - Reusable category card template
- `cart-item.html` - Cart item with qty controls
- `order-card.html` - Order history card
- `testimonial-card.html` - Customer testimonial
- `button-components.html` - Primary, outline, small, and cart buttons
- `form-components.html` - Form inputs and checkboxes
- `auth-components.html` - Login/register form templates
- `section-components.html` - Section headers and page heroes

## 🚀 How to Use

### Method 1: Modular Approach (Recommended)
Create a main `index.html` that includes these components:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ShopVibe — Premium E-Commerce</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <!-- Toast -->
    <div id="toast-container"></div>
    
    <!-- Header & Navigation -->
    <div id="header-container"></div>
    <div id="nav-container"></div>
    
    <!-- Pages Container -->
    <div id="pages-container"></div>
    
    <!-- Footer -->
    <div id="footer-container"></div>
    
    <script src="script.js"></script>
</body>
</html>
```

Then load components dynamically using JavaScript:

```javascript
// Load components
function loadComponents() {
    fetch('toast.html').then(r => r.text()).then(html => {
        document.getElementById('toast-container').innerHTML = html;
    });
    
    fetch('header.html').then(r => r.text()).then(html => {
        document.getElementById('header-container').innerHTML = html;
    });
    
    // ... load other components
}

loadComponents();
```

### Method 2: Direct Include (Quick Test)
Simply copy the content from each component file into your main HTML file in the appropriate section.

## 🎯 Key Features

### Components are:
- **Modular** - Each component is self-contained
- **Reusable** - Use templates for multiple instances (products, orders, etc.)
- **Maintainable** - Easy to update individual components
- **Scalable** - Add new pages without touching existing code
- **Responsive** - All CSS is mobile-friendly

## 📝 How to Add a New Component

1. Create a new `.html` file in the appropriate folder
2. Write the HTML structure
3. Use existing CSS classes from `styles.css`
4. Include in main template or load dynamically

Example:
```html
<!-- my-component.html -->
<div class="my-component">
    <p>My reusable component</p>
</div>
```

## 🔧 JavaScript Structure

The original JavaScript from the main file should be saved as `script.js` containing:
- Data (products, categories, testimonials, etc.)
- State management (cart, user, orders)
- Navigation functions
- Render functions for dynamic content
- Event handlers

## 🎨 CSS

All styling is consolidated in `styles.css`:
- CSS Variables for theming
- Component styles
- Layout styles
- Responsive media queries
- Animations and transitions

## 📱 Responsive Breakpoints

- **Large screens (1024px+)** - Full multi-column layouts
- **Tablets (700px-1024px)** - 2-column and adjusted layouts  
- **Mobile (<700px)** - Single column, optimized for touch

## 🚀 Getting Started

1. Copy all files to your project folder
2. Keep the folder structure intact
3. Load `styles.css` in the head
4. Load the components in the body
5. Load `script.js` at the end of body
6. Open `index.html` in a browser

## 📚 File Mapping

| Original Section | New File |
|---|---|
| Header HTML | header.html |
| Navigation HTML | navigation.html |
| Footer HTML | footer.html |
| Toast HTML | toast.html |
| Home Page | pages/home.html |
| Category Page | pages/category.html |
| Products Page | pages/products.html |
| Product Detail | pages/product-detail.html |
| Cart Page | pages/cart.html |
| Payment Page | pages/payment.html |
| Order Success | pages/order-success.html |
| Login Page | pages/login.html |
| Register Page | pages/register.html |
| Profile Page | pages/profile.html |
| Orders Page | pages/orders.html |
| About Page | pages/about.html |
| Contact Page | pages/contact.html |
| All CSS | styles.css |
| All JavaScript | script.js |

## ✨ Benefits of This Structure

✅ Easier to maintain - Change one component without affecting others
✅ Team collaboration - Different developers can work on different components
✅ Faster development - Reuse components across pages
✅ Better testing - Test individual components in isolation
✅ Cleaner code - Organized file structure
✅ Scalability - Easy to add new pages and features

---

**Created:** May 15, 2026
**Project:** ShopVibe E-Commerce Platform
