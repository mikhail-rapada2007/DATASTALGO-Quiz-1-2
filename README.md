# Vine Aesthetics Website Rehaul

> DATASTALGO Quiz 1 & 2

A responsive single-page application (SPA) built with **React**, **Vite**, and **Bootstrap / Bootswatch** that modernizes the website of **The Vine Holistic Medical Aesthetics & Spa**.

---

## Small Background About the Business

**The Vine Holistic Medical Aesthetics & Spa** was founded in **September 2013** in Taguig City, Metro Manila, Philippines. Led by **Dr. Emehly Sevilla (Dr. Em)**, a registered medical doctor, registered nurse, and licensed laser practitioner certified by the American Academy of Aesthetic Medicine, the clinic specializes in physician-led, non-surgical dermatological and holistic aesthetic care.

Operating across two Metro Manila branches (**Ortigas – Rockwell Business Center** and **BGC – The Grand Hamptons Tower 2**), Vine Aesthetics offers a wide range of services, including signature facials and non-invasive body contouring.

---

## Opportunities Found in the Current Website

1. **Landing experience.** The original hero lacked a focused call to action, making it harder for first-time visitors to understand the core offerings or book a consultation.
2. **Treatment menus.** The Treatments page stacked 20+ procedures in narrow single-column dropdowns, with no search, category counts, or multi-column layout.
3. **About page layout and copy.** Nearly half of the page was empty whitespace, and some copy contained grammatical errors.
4. **Design consistency and mobile polish.** Spacing, borders, and typography were inconsistent across pages, and the shop linked out to a separate, lower-quality site.

---

## Routes & Screens

| Route | Screen | Description |
| :--- | :--- | :--- |
| `/` | **Home** | Landing page with a banner and consultation call-to-action, clinical trust badges, a **Meet Our Team**, and a **Latest from the Blog** preview. |
| `/shop` | **Shop** | Skincare and wellness product catalog built from reusable product cards and dummy data. |
| `/product/:slug` | **Product Details** | Detail page for a single product, found by its slug. |
| `/clinics` | **Clinics** | Directory of the **Ortigas (Rockwell)** and **BGC (Grand Hamptons)** branches with operating hours, contact details, responsive Google Maps embeds, and a non-functional consultation inquiry form. |
| `/treatments` | **Treatments** | **Standard vs. Elite** tab toggle, a real-time search bar, and expandable accordions in a responsive 3-column grid. |
| `/blog` | **Blog** | Editorial journal of skincare guides and clinic insights using reusable `BlogCard` components. |
| `/about` | **About Us** | Brand story, key clinic statistics, and medical philosophy, with links to treatments and bookings. |
| `/contact` | **Contact** | Contact details and inquiry information. |
| `*` | **Not Found** | Fallback page for unknown URLs. |

---

## Tech Stack

- **Framework:** React (JavaScript)
- **Build tool:** Vite
- **Routing:** React Router DOM
- **Styling:** Bootstrap classes with the **Flatly** Bootswatch theme, plus a small amount of custom CSS
- **Data:** Modular dummy data files in `src/data/.`


## Project Structure

```
frontend/
├── public/
└── src/
    ├── components/   # Reusable components (NavigationBar, cards, etc.)
    ├── screens/      # One file per page
    ├── data/         # Dummy data
    ├── App.jsx
    └── main.jsx
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- [Git](https://git-scm.com/)

Verify both are installed:

```bash
node -v
npm -v
git --version
```

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/mikhail-rapada2007/DATASTALGO-Quiz-1-2.git
   ```

2. Go into the project folder:

   ```bash
   cd DATASTALGO-Quiz-1-2
   cd frontend
   ```
   On Windows, use `\` instead of `/` if your terminal requires it. If `package.json` is in the root folder instead of `frontend`, run `cd <repository-folder>` instead.

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL shown in the terminal (typically http://localhost:5173). Hold `Ctrl` (Windows) or `Cmd` (macOS) and click it to open it in your browser.

---


## Assets & Credits

- Business information, product details, and images are based on https://vineaesthetics.com/.
- All product, team, clinic, and blog data in `src/data/` is dummy data and is taken inspiration from the original website for this project.
