# Helping Hands Foundation NGO Website

A clean, modern, and fully responsive frontend website designed for **Helping Hands Foundation**, a non-profit organization dedicated to child education, food donation, women empowerment, healthcare support, and community development.

---

## 📁 Project Structure

The project has been organized into a clean, flat static layout optimised for instant loading and seamless deployment on hosts like GitHub Pages and Vercel:

```text
helping-hands-foundation/
├── assets/
│   └── images/
│       ├── child_education.png   # Custom program image for Education
│       └── food_donation.png     # Custom program image for Hunger Relief
├── index.html                    # Core HTML5 page structure & layouts
├── style.css                     # Premium styling, variables, & responsive grids
├── script.js                     # Interactive animations, filtering, & modals
├── .gitignore                    # Prevents tracking of IDE & system garbage files
└── README.md                     # Documentation & deployment guide
```

---

## 🌟 Key Features

1. **Responsive Polish Navigation**:
   - Sticky header that shrinks smoothly on page scroll.
   - Trace-underline hover animations for navigation menu items.
   - Text-collapsing mobile Donate button that hides its text on tablet/mobile views (screens `<= 768px`) to prevent navigation crowding.
   - Hamburger sidebar menu drawer that opens and closes fluidly on click.

2. **Interactive Programs & Progress Goals**:
   - Visual programmatic cards indicating current donation progress bar status (e.g., *82% Funded*, *74% Funded*).
   - Clean, modern layout using HSL-based blue/white palettes.

3. **Dynamic Tabbed Information**:
   - Interactive content section switching between *Our Mission*, *Our Vision*, and *Our History* without page refreshes.

4. **Live Donation Impact Selector**:
   - Toggle options for *Monthly* vs *Give Once*.
   - Preset buttons (`$15`, `$50`, `$100`, `$250`) and custom amount input.
   - Real-time description updates explaining exactly what the chosen donation amount will purchase (e.g. *"$50 will supply school kits and textbooks for 2 students"*).

5. **Category-Filtered Gallery**:
   - Smooth filtering by categories: *All Photos*, *Education*, *Food Drives*, *Healthcare*, *Community Support*, and *Women Empowerment*.
   - Grid items lift and zoom (`scale(1.08)`) with modern CSS transforms on hover.

6. **Simulated Secure Billing Modals**:
   - Simulated billing checkout overlay modal requiring form validation (Card number, Expiry, CVV).
   - Animated success toast modal confirming processing outcomes.

---

## 🚀 How to Run Locally

Since this is a client-side static web application, it does not require a backend server or database setup.

### Option 1: Using `http-server` (Node.js)
1. Ensure you have Node.js installed.
2. In your terminal, run the following command in the project folder:
   ```bash
   npx http-server -c-1
   ```
3. Open your browser and navigate to `http://127.0.0.1:8080`.

### Option 2: Live Server (VS Code Extension)
1. Open the project folder in VS Code.
2. Click the **Go Live** button in the status bar at the bottom right.
3. The page will automatically open in your default browser.

---

## 🌍 Deployment

### Deploying to Vercel
1. Install Vercel CLI (`npm install -g vercel`) or sign up at [vercel.com](https://vercel.com).
2. Link your GitHub account and import the repository.
3. Vercel automatically detects the static `index.html` structure. Click **Deploy**—no custom build configuration or output directory overrides are needed.

### Deploying to GitHub Pages
1. Push your local files to a GitHub repository named `helping-hands-foundation` under your account (`kashishhh224`).
2. Go to the repository **Settings** tab.
3. Scroll to the **Pages** section under "Code and automation".
4. Set the source branch to `main` (or `master`) and directory to `/root`.
5. Click **Save**. Your site will be live at `https://kashishhh224.github.io/helping-hands-foundation/`.
