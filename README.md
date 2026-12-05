# Gaming Hub — Multi-Page Gaming Platform & Community Portal

**"Play Together. Compete Together. Build Your Gaming Community."**

A complete multi-page gaming platform and esports community website built strictly with **HTML5**, **CSS3**, and **Vanilla JavaScript** as a static frontend project.

---

## 1. Technology Stack
- **Markup:** Semantic HTML5 across 17 static pages.
- **Styling:** Modular CSS3 (`css/style.css`, `css/responsive.css`) preserving the Midnight Black (`#080810`), Neon Purple (`#9D00FF`), Electric Cyan (`#00E5FF`), Hot Magenta (`#FF00A8`), and Pure White (`#FFFFFF`) design system.
- **Interactivity:** Vanilla JavaScript (`js/forms.js`, `js/main.js`, `js/slider.js`, `js/popup.js`) with zero external frameworks, zero PHP, and zero database dependencies.

---

## 2. Project Structure
```text
gaming-hub/
├── index.html                       # Homepage (Hero slider, About, Games, Categories, Communities, Tournaments, Leaderboard, Blog, Case Studies, FAQ, CTA, Contact, Map)
├── games.html                       # Searchable & filterable Games directory + Table of Contents
├── communities.html                 # Community discovery, guidelines, events & joining request form
├── tournaments.html                 # Upcoming, ongoing, completed brackets + registration form
├── leaderboard.html                 # Filterable esports standings (clearly marked sample data)
├── blog.html                        # Searchable Gaming Blog, Guides, News & Reviews hub
├── blog-tactical-rotations.html     # Individual article detail page
├── blog-sim-telemetry-guide.html    # Individual article detail page
├── blog-arena-hardware-review.html  # Individual article detail page
├── case-studies.html                # Illustrative community case studies hub
├── case-study-nexus-league.html     # Individual case study detail page
├── case-study-midnight-circuit.html # Individual case study detail page
├── case-study-vanguard-guild.html   # Individual case study detail page
├── about.html                       # Mission, vision, gaming philosophy, values & operational team structure
├── contact.html                     # Full contact page + direct desk details + location placeholder
├── privacy-policy.html              # Privacy policy
├── terms.html                       # Terms and conditions
├── css/
│   ├── style.css                    # Midnight Black / Neon Purple / Electric Cyan / Hot Magenta design system
│   └── responsive.css               # Laptop, tablet & mobile breakpoints
├── js/
│   ├── main.js                      # Sticky nav, keyboard/hover/mobile dropdowns, filters, accordions, scroll reveal, floating buttons
│   ├── slider.js                    # Automatic & manual Hero slider
│   ├── popup.js                     # 5-second automatic popup enquiry modal (no storage suppression)
│   ├── forms.js                     # Client-side validation & frontend demo feedback for all forms
│   └── floating-actions.js          # Left-bottom vertical Contact, WhatsApp/Instagram placeholders & basic demo chatbot
├── images/                          # Gaming & esports photography
└── README.md
```

---

## 3. Running Locally (Static Development Server)

Because Gaming Hub is 100% static HTML, CSS, and Vanilla JavaScript, you can open it using any static server or IDE live server:

### Option A: VS Code Live Server
1. Open the `gaming-hub/` folder in VS Code.
2. Right-click `index.html` and choose **Open with Live Server**.

### Option B: Python Built-in Static Server (local preview only)
From inside `gaming-hub/`:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000/index.html`.

### Option C: Direct Browser Open
You can also open `index.html` directly in your browser.

---

## 4. Key Behavioral Notes
- **5-Second Popup Enquiry Form:** `js/popup.js` automatically opens the popup 5 seconds after every page load, refresh, or navigation without using `localStorage`, `sessionStorage`, or cookies.
- **Frontend-Only Form Validation:** `js/forms.js` validates required fields, phone numbers, and email formats for the Popup Enquiry Form, Contact Form, Community Joining Form, and Tournament Registration Form, displaying clear demo confirmation messages without claiming backend storage.
- **Sample & Illustrative Content:** Leaderboard standings (`leaderboard.html`), past tournament winners (`tournaments.html`), and case studies (`case-studies.html`) are clearly labeled as demonstration data / illustrative examples.
