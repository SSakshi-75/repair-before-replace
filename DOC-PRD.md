# PRODUCT REQUIREMENTS DOCUMENT (PRD)
# Project: Repair Before Replace

**Project Type:** Public-Facing Website  
**Frontend Framework:** Angular  
**Language:** TypeScript  
**Styling:** HTML5, CSS3, Bootstrap 5  
**Icons:** Bootstrap Icons  
**Data Storage:** LocalStorage + Static JSON Data  
**Backend:** Not included (Frontend Only)  
**Database:** Not included  
**Project Level:** Beginner to Intermediate  
**Document Version:** 1.0  
**Project Status:** Planned  

---

# 1. PROJECT OVERVIEW

## 1.1 Project Introduction

Repair Before Replace is a modern, user-friendly and sustainability-focused website designed to encourage people to repair their damaged or old products instead of immediately replacing them with new ones.

The website will help users discover repair solutions, understand common product problems, explore step-by-step repair guides, estimate repair costs and find local repair shops.

The main objective is to promote product reuse, reduce unnecessary waste and encourage sustainable consumption.

## 1.2 Project Tagline

"Don't Replace It. Repair It."

Alternative tagline:

"Give Your Things a Second Life."

## 1.3 Project Vision

To create a digital platform where users can easily find useful repair information and make better decisions before throwing away or replacing their products.

## 1.4 Problem Statement

Many people replace damaged products because:

- They do not know whether a product can be repaired.
- They cannot find reliable repair instructions.
- They do not know the approximate repair cost.
- They have difficulty finding nearby repair services.
- They are unaware of proper recycling and disposal methods.

Repair Before Replace aims to solve these problems through an accessible and informative website.

## 1.5 Proposed Solution

The website will provide:

1. Product repair guides.
2. Product problem and solution information.
3. Estimated repair cost information.
4. Repair shop discovery.
5. Recycling and disposal guides.
6. Educational content about sustainable consumption.

---

# 2. PROJECT OBJECTIVES

The main objectives are:

- Encourage repairing instead of replacing.
- Help users understand common product problems.
- Provide beginner-friendly repair information.
- Make repair cost estimation easier.
- Help users discover repair shops.
- Promote electronic waste awareness.
- Provide a clean and accessible user experience.
- Build a responsive website that works across desktop, tablet and mobile devices.

---

# 3. TARGET AUDIENCE

The website is intended for:

### 3.1 General Users
People who want to repair damaged household or electronic products.

### 3.2 Students
Students looking for basic DIY repair information and educational resources.

### 3.3 Environmentally Conscious Users
People interested in reducing waste and promoting sustainability.

### 3.4 Homeowners
People who want to maintain and repair household items.

### 3.5 Repair Service Seekers
People looking for local repair shops and service providers.

---

# 4. TECHNOLOGY STACK

| Technology | Purpose |
|---|---|
| Angular | Frontend framework |
| TypeScript | Application programming |
| HTML5 | Website structure |
| CSS3 | Custom styling |
| Bootstrap 5 | Responsive layout |
| Bootstrap Icons | Website icons |
| Angular Router | Page navigation |
| Angular Services | Reusable data management |
| RxJS | Reactive programming |
| Reactive Forms | Form handling and validation |
| LocalStorage | Browser-side data persistence |
| Chart.js | Optional data visualization |

## 4.1 Angular Development Approach

The project will use:

- Standalone Components
- Angular Routing
- Lazy Loading
- Component Communication
- Angular Services
- Dependency Injection
- Reactive Forms
- Pipes
- Directives
- HTTP Client
- RxJS Observables
- Route Parameters
- Error Handling

The implementation will follow the Angular version already installed in the development environment.

---

# 5. WEBSITE STRUCTURE

The website will contain the following public-facing pages:

1. Home
2. Explore Repairs
3. Repair Details
4. Find Repair Shops
5. Repair Shop Details
6. Cost Estimator
7. Recycling Guide
8. About Us
9. Contact Us
10. Privacy Policy
11. Terms and Conditions
12. 404 Not Found

---

# 6. DETAILED PAGE REQUIREMENTS

# 6.1 HOME PAGE

**Route:** `/`

The homepage is the main entry point of the website.

### Section 1: Navigation Bar

Navigation menu:

- Logo: Repair Before Replace
- Home
- Explore Repairs
- Repair Shops
- Cost Estimator
- Recycling Guide
- About Us
- Contact

Requirements:

- Responsive navigation.
- Mobile hamburger menu.
- Active navigation state.
- Sticky navigation on scroll.
- Logo navigation to homepage.

### Section 2: Hero Section

Main heading:

"Don't Replace It. Repair It."

Subtitle:

"Discover smarter ways to repair your everyday products, save money and reduce waste."

Elements:

- Hero heading.
- Description.
- Search input.
- Search button.
- Explore Repairs CTA.
- High-quality repair-related background image.

Search examples:

- Mobile screen broken.
- Laptop not charging.
- Washing machine not working.
- Furniture damage.

### Section 3: Explore Categories

Display repair categories:

- Mobile Phones
- Laptops
- Home Appliances
- Electronics
- Furniture
- Kitchen Appliances

Each category card should contain:

- Category image or icon.
- Category name.
- Short description.
- Explore button.

Clicking a category should navigate to the relevant filtered repair listing.

### Section 4: Popular Repair Guides

Display popular repair guides.

Each card should contain:

- Product image.
- Repair title.
- Product category.
- Difficulty level.
- Estimated repair duration.
- Estimated cost range.
- View Guide button.

### Section 5: Why Repair?

Display the advantages of repairing products.

Benefits:

- Save Money.
- Reduce Waste.
- Extend Product Life.
- Support Local Repair Businesses.

Use attractive cards and simple illustrations.

### Section 6: How It Works

Display a three-step process:

1. Find Your Problem.
2. Explore Repair Solutions.
3. Repair or Find Professional Help.

### Section 7: Find Local Repair Shops

Display:

- City search input.
- Repair category selector.
- Featured repair shop cards.
- Find Shops CTA.

### Section 8: Recycling Awareness

Introduce responsible recycling.

Include:

- Electronic waste awareness.
- Battery disposal.
- Plastic recycling.
- Responsible product disposal.

### Section 9: Call To Action

Heading:

"Before You Replace, Explore Your Repair Options."

Button:

"Start Exploring"

### Section 10: Footer

Include:

- Website logo.
- Short description.
- Quick links.
- Repair categories.
- Contact information.
- Social media links.
- Privacy Policy.
- Terms and Conditions.
- Copyright information.

---

# 6.2 EXPLORE REPAIRS PAGE

**Route:** `/repairs`

Purpose:

Allow users to discover repair guides for different products.

### Features

1. Display all repair categories.
2. Search repair guides.
3. Filter by product category.
4. Filter by difficulty level.
5. Sort by popularity or estimated duration.
6. Display repair guide cards.
7. Pagination or Load More functionality.

### Repair Categories

- Mobile Phones
- Laptops
- Televisions
- Washing Machines
- Refrigerators
- Fans
- Kitchen Appliances
- Furniture
- Other Electronics

### Repair Card Information

Each card should display:

- Repair title.
- Product image.
- Problem summary.
- Difficulty level.
- Estimated time.
- Estimated cost.
- View Details button.

### Search Functionality

Users should be able to search using:

- Product name.
- Problem name.
- Repair category.

Example:

Searching "Laptop Battery" should display relevant repair guides.

### Filter Functionality

Difficulty options:

- Easy
- Medium
- Advanced

Category filters should update the displayed results.

Display a helpful empty state if no results are available.

---

# 6.3 REPAIR DETAILS PAGE

**Route:** `/repairs/:id`

Purpose:

Provide detailed information about a selected repair guide.

### Page Sections

**A. Repair Overview**

- Repair title.
- Product image.
- Problem description.
- Difficulty level.
- Estimated duration.
- Estimated cost range.

**B. Required Tools and Materials**

Display tools required for the repair.

Example:

- Screwdriver set.
- Cleaning cloth.
- Replacement component.
- Appropriate protective equipment.

**C. Step-by-Step Instructions**

Display repair instructions in numbered steps.

Each step may include:

- Step title.
- Explanation.
- Supporting image.
- Important warning.

**D. Safety Information**

Display appropriate safety warnings.

Important requirements:

- Never encourage unqualified users to repair mains-powered electronics.
- Warn users about batteries, capacitors and electrical hazards.
- Recommend professional assistance where necessary.
- Do not present dangerous procedures as beginner DIY instructions.

**E. Estimated Repair Cost**

Display an indicative price range.

**F. Related Repair Guides**

Display similar repair guides.

**G. Find Professional Help**

Button to explore relevant repair shops.

---

# 6.4 FIND REPAIR SHOPS PAGE

**Route:** `/repair-shops`

Purpose:

Help users discover repair service providers.

### Features

- Search by city.
- Search by shop name.
- Filter by repair category.
- Display shop information.
- View shop details.
- Contact information.
- Address information.

### Shop Card Information

Each card should display:

- Shop name.
- Shop image.
- Address.
- Repair categories.
- Contact number.
- Available service description.
- View Details button.

### Initial Implementation

Use sample JSON data for repair shops.

Do not display fictional businesses as verified real businesses.

Real-world shop information can be integrated later using an appropriate verified data source.

---

# 6.5 REPAIR SHOP DETAILS PAGE

**Route:** `/repair-shops/:id`

Display:

- Shop name.
- Shop images.
- Address.
- Contact information.
- Services offered.
- Supported product categories.
- Description.
- Contact or call button.

Optional feature:

External map link for location viewing.

---

# 6.6 COST ESTIMATOR PAGE

**Route:** `/cost-estimator`

Purpose:

Help users understand the approximate cost of repairing a product.

### Input Fields

1. Product Category.
2. Product Type.
3. Problem Type.
4. Product Age (optional).

### Example

Category: Mobile Phone

Product: Smartphone

Problem: Broken Screen

Result:

- Estimated Cost: Sample price range.
- Repair Difficulty: Medium.
- Estimated Repair Duration: 1–2 hours.

### Functionality

- Dropdown selection.
- Dynamic problem options.
- Form validation.
- Calculate button.
- Result display.
- Reset button.

### Calculation Logic

Use predefined sample data and conditional logic.

The website must clearly state:

"These prices are indicative estimates and are not guaranteed repair quotations."

Actual repair costs may vary by brand, model, location and replacement part.

---

# 6.7 RECYCLING GUIDE PAGE

**Route:** `/recycling`

Purpose:

Educate users about responsible waste disposal.

### Categories

1. Electronic Waste.
2. Batteries.
3. Plastic.
4. Metal.
5. Household Appliances.
6. Other Recyclable Materials.

### Features

- Recycling category cards.
- Disposal instructions.
- Educational articles.
- Recycling tips.
- Environmental awareness content.
- Related repair guides.

### Example Content

Electronic Waste:

- Do not throw electronic devices into general waste.
- Remove personal data before disposal.
- Use authorized e-waste collection or recycling channels.
- Follow local disposal regulations.

---

# 6.8 ABOUT US PAGE

**Route:** `/about`

Sections:

- About the Platform.
- Our Mission.
- Our Vision.
- Why Repair Matters.
- Our Approach.
- Sustainability Commitment.
- Call To Action.

Main message:

"We believe that repairing products is an important step towards responsible consumption and a more sustainable future."

---

# 6.9 CONTACT US PAGE

**Route:** `/contact`

### Contact Information

- Email.
- Phone.
- General location or address (when available).

### Contact Form

Fields:

- Full Name.
- Email Address.
- Subject.
- Message.

### Validation Requirements

- All required fields must be validated.
- Email must have a valid format.
- Message must not be empty.
- Display clear success or error messages.

### Frontend-Only Behaviour

Save submitted form data locally for demonstration purposes.

Clearly indicate that the form is a demo and does not send a real email.

---

# 6.10 PRIVACY POLICY AND TERMS

Create simple informational pages covering:

- Data collection.
- Local browser storage.
- User responsibilities.
- Content limitations.
- Repair safety disclaimer.
- Website usage terms.

These pages should contain clear placeholder policy content until reviewed and finalized.

---

# 7. GLOBAL WEBSITE COMPONENTS

Create reusable components.

### 7.1 Navbar Component

Responsibilities:

- Display logo.
- Navigation links.
- Mobile menu.
- Active route indication.

### 7.2 Footer Component

Responsibilities:

- Quick links.
- Contact details.
- Social links.
- Copyright.

### 7.3 Repair Card Component

Responsibilities:

- Display repair information.
- Navigate to repair details.

### 7.4 Category Card Component

Responsibilities:

- Display category.
- Display icon or image.
- Navigate to category results.

### 7.5 Shop Card Component

Responsibilities:

- Display repair shop information.
- Navigate to shop details.

### 7.6 Search Component

Responsibilities:

- Accept search input.
- Emit search value.
- Support clear search.

### 7.7 Breadcrumb Component

Responsibilities:

- Display current page hierarchy.
- Support navigation to parent pages.

---

# 8. ANGULAR PROJECT ARCHITECTURE

Use a feature-based folder structure.

```text
repair-before-replace/
│
├── public/
│
├── src/
│   │
│   ├── app/
│   │   │
│   │   ├── core/
│   │   │   ├── services/
│   │   │   │   ├── repair.service.ts
│   │   │   │   ├── shop.service.ts
│   │   │   │   ├── storage.service.ts
│   │   │   │   └── search.service.ts
│   │   │   │
│   │   │   ├── models/
│   │   │   │   ├── repair.model.ts
│   │   │   │   ├── shop.model.ts
│   │   │   │   └── category.model.ts
│   │   │   │
│   │   │   └── constants/
│   │   │
│   │   ├── shared/
│   │   │   ├── components/
│   │   │   │   ├── navbar/
│   │   │   │   ├── footer/
│   │   │   │   ├── repair-card/
│   │   │   │   ├── shop-card/
│   │   │   │   ├── category-card/
│   │   │   │   ├── search-bar/
│   │   │   │   └── breadcrumb/
│   │   │   │
│   │   │   └── pipes/
│   │   │
│   │   ├── pages/
│   │   │   ├── home/
│   │   │   ├── repairs/
│   │   │   ├── repair-details/
│   │   │   ├── repair-shops/
│   │   │   ├── shop-details/
│   │   │   ├── cost-estimator/
│   │   │   ├── recycling/
│   │   │   ├── about/
│   │   │   ├── contact/
│   │   │   ├── privacy-policy/
│   │   │   └── not-found/
│   │   │
│   │   ├── app.routes.ts
│   │   ├── app.config.ts
│   │   └── app.ts
│   │
│   ├── assets/
│   │   ├── images/
│   │   ├── icons/
│   │   └── data/
│   │       ├── repairs.json
│   │       ├── shops.json
│   │       └── categories.json
│   │
│   ├── styles.css
│   └── index.html
│
├── angular.json
├── package.json
├── tsconfig.json
└── README.md
```

Note: Exact filenames may differ depending on the installed Angular version and its standalone project configuration. Follow the existing project conventions rather than replacing generated configuration files unnecessarily.

---

# 9. DATA MODELS

The application will initially use static JSON data.

### 9.1 Repair Model

```typescript
export interface Repair {
  id: number;
  title: string;
  slug: string;
  category: string;
  image: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Advanced';
  estimatedTime: string;
  minCost: number;
  maxCost: number;
  tools: string[];
  steps: string[];
  safetyNotes: string[];
}
```

### 9.2 Shop Model

```typescript
export interface Shop {
  id: number;
  name: string;
  image: string;
  city: string;
  address: string;
  phone: string;
  categories: string[];
  description: string;
}
```

### 9.3 Category Model

```typescript
export interface Category {
  id: number;
  name: string;
  slug: string;
  image: string;
  description: string;
}
```

---

# 10. FUNCTIONAL REQUIREMENTS

The website must support the following functionality:

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | Responsive navigation | High |
| FR-02 | Homepage content sections | High |
| FR-03 | Repair category listing | High |
| FR-04 | Repair search | High |
| FR-05 | Category filtering | High |
| FR-06 | Repair details | High |
| FR-07 | Shop discovery | High |
| FR-08 | Cost estimator | High |
| FR-09 | Recycling guides | Medium |
| FR-10 | Contact form validation | High |
| FR-11 | LocalStorage support | Medium |
| FR-12 | Related repair guides | Medium |
| FR-13 | Privacy and terms pages | Medium |
| FR-14 | Responsive mobile navigation | High |
| FR-15 | Custom 404 page | Medium |

---

# 11. NON-FUNCTIONAL REQUIREMENTS

### 11.1 Performance

- Optimize image sizes.
- Use lazy loading for images.
- Use lazy-loaded routes where appropriate.
- Avoid unnecessary dependencies.
- Minimize unnecessary component rendering.

### 11.2 Responsiveness

The website must work on:

- Desktop.
- Laptop.
- Tablet.
- Mobile.

### 11.3 Accessibility

- Use semantic HTML.
- Add meaningful image alt text.
- Ensure keyboard navigation.
- Use readable font sizes.
- Maintain sufficient color contrast.
- Provide labels for form fields.

### 11.4 User Experience

- Consistent navigation.
- Clear buttons and links.
- Helpful empty states.
- Clear validation messages.
- Consistent spacing and typography.
- Simple and intuitive interactions.

### 11.5 SEO

- Unique page titles.
- Meta descriptions.
- Semantic HTML structure.
- Descriptive URLs.
- Image alt attributes.
- Appropriate heading hierarchy.

---

# 12. UI/UX DESIGN GUIDELINES

## 12.1 Design Style

Clean, professional, minimal and sustainability-focused.

Avoid:

- Excessive animations.
- Too many gradients.
- Overloaded layouts.
- Excessive card shadows.
- Unnecessary decorative elements.

## 12.2 Color Palette

| Color | Hex Code | Usage |
|---|---|---|
| Forest Green | #244B3B | Primary |
| Warm Cream | #F5F3EC | Background |
| Sage Green | #B8C9AD | Secondary |
| Charcoal | #242B27 | Text |
| White | #FFFFFF | Cards |
| Soft Grey | #E8E9E4 | Borders |

## 12.3 Typography

Suggested fonts:

- Inter
- Poppins
- DM Sans

Use a consistent typography scale for:

- Main headings.
- Section headings.
- Body text.
- Labels.
- Buttons.

## 12.4 Layout

- Maximum content width: approximately 1200px.
- Consistent section spacing.
- Responsive grid layouts.
- Clear visual hierarchy.
- Consistent button styles.
- Reusable UI components.

---

# 13. DEVELOPMENT PHASES

Development will be completed step by step.

## PHASE 1: PROJECT SETUP

Tasks:

1. Understand existing Angular project.
2. Check installed Angular version.
3. Understand folder structure.
4. Install Bootstrap.
5. Install Bootstrap Icons.
6. Configure global styles.
7. Verify development server.

Deliverable:

Working Angular project with styling dependencies.

## PHASE 2: ANGULAR FUNDAMENTALS

Learn and implement:

1. Components.
2. Templates.
3. Interpolation.
4. Property Binding.
5. Event Binding.
6. Two-Way Binding.
7. Structural Directives.
8. Component Communication.

Deliverable:

Basic reusable website components.

## PHASE 3: GLOBAL LAYOUT

Tasks:

1. Create navbar.
2. Create footer.
3. Build responsive navigation.
4. Create shared layout.
5. Configure global typography.
6. Configure color palette.

Deliverable:

Consistent website layout.

## PHASE 4: HOMEPAGE

Tasks:

1. Hero section.
2. Search section.
3. Categories.
4. Popular repair guides.
5. Why Repair section.
6. How It Works.
7. Repair shops preview.
8. Recycling awareness.
9. CTA.
10. Footer integration.

Deliverable:

Complete responsive homepage.

## PHASE 5: INNER PAGES

Tasks:

1. Explore Repairs.
2. Repair Details.
3. Find Repair Shops.
4. Shop Details.
5. Cost Estimator.
6. Recycling Guide.
7. About Us.
8. Contact Us.
9. Privacy Policy.
10. Terms and Conditions.
11. 404 Not Found.

Deliverable:

All website pages with working navigation.

## PHASE 6: DYNAMIC FUNCTIONALITY

Tasks:

1. Create JSON data.
2. Create TypeScript interfaces.
3. Create Angular services.
4. Implement search.
5. Implement filters.
6. Implement sorting.
7. Implement pagination.
8. Implement repair detail routing.
9. Implement cost calculation.
10. Implement LocalStorage.

Deliverable:

Functional frontend website.

## PHASE 7: FORM HANDLING

Tasks:

1. Learn Reactive Forms.
2. Create contact form.
3. Add required validation.
4. Add email validation.
5. Add error messages.
6. Add success states.
7. Store demo submissions locally.

Deliverable:

Validated forms with frontend-only behaviour.

## PHASE 8: RESPONSIVENESS AND QUALITY

Tasks:

1. Test desktop layouts.
2. Test tablet layouts.
3. Test mobile layouts.
4. Test navigation.
5. Test forms.
6. Test search and filters.
7. Test empty states.
8. Optimize images.
9. Check accessibility.
10. Check console errors.

Deliverable:

Production-ready frontend candidate.

## PHASE 9: DEPLOYMENT

Tasks:

1. Create production build.
2. Resolve build errors.
3. Test production output.
4. Deploy to Vercel.
5. Verify all public routes.
6. Test mobile website.

Deliverable:

Live public-facing website.

---

# 14. FRONTEND-ONLY SCOPE

This project will initially be developed without a backend.

### Included

- Angular frontend.
- Static JSON data.
- LocalStorage.
- Search and filtering.
- Client-side forms.
- Repair cost calculator.
- Responsive pages.
- Mock repair shop information.
- Demo interactions.

### Not Included in Version 1

- Real user authentication.
- Admin dashboard.
- Database.
- Backend APIs.
- Real-time booking.
- Online payments.
- Real email sending.
- Real-time repair tracking.
- Verified live repair shop availability.

These features can be considered for future versions.

---

# 15. TESTING REQUIREMENTS

Test the following:

### Navigation Testing

- Every menu link works.
- Every page loads correctly.
- Browser back and forward navigation works.
- Invalid routes show the 404 page.

### Search Testing

- Search by product name.
- Search by repair problem.
- Search with uppercase and lowercase.
- Search with no matching results.

### Filter Testing

- Category filtering.
- Difficulty filtering.
- Sorting.
- Multiple filter combinations.

### Form Testing

- Empty form submission.
- Invalid email.
- Missing required fields.
- Valid submission.
- Success message.

### Responsive Testing

- Desktop.
- Tablet.
- Mobile.
- Navigation menu.
- Cards and forms.

### Storage Testing

- Saved information persists after refresh.
- Empty storage does not break the application.
- Invalid or missing data is handled safely.

---

# 16. ACCEPTANCE CRITERIA

The first version of the project will be considered complete when:

1. All planned public pages are available.
2. Navigation works correctly.
3. Homepage is responsive.
4. Repair categories display correctly.
5. Repair search works.
6. Category and difficulty filters work.
7. Repair details load using route parameters.
8. Shop listing and details pages work.
9. Cost estimator calculates sample estimates.
10. Recycling guides are accessible.
11. Contact form validation works.
12. LocalStorage functionality works where required.
13. No major console errors exist.
14. All main pages work on mobile.
15. Production build completes successfully.
16. Website is successfully deployed.

---

# 17. FUTURE ENHANCEMENTS

Potential improvements for future versions:

- Real repair shop API integration.
- User accounts and saved repair guides.
- Verified repair shop profiles.
- User-submitted repair tutorials.
- Product barcode or model lookup.
- AI-assisted repair recommendations.
- Real location-based repair discovery.
- Multilingual content.
- Community repair discussions.
- Real recycling center directory.

All future features will be evaluated separately before implementation.

---

# 18. FINAL PROJECT SUMMARY

Repair Before Replace is a frontend-focused Angular website designed to make repair information more accessible and promote sustainable product usage.

The website will combine educational content, repair discovery, cost estimation and repair service information in a clean, professional and responsive user interface.

The development will follow Angular best practices, reusable components, modular architecture and beginner-friendly implementation stages.

**Final Project Tagline:**

"Repair Today. Waste Less Tomorrow."

**Project Goal:**

Build a complete, professional, responsive Angular website that solves a real-world problem and demonstrates practical frontend development skills.
