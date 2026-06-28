# | Full-Stack Developer Portfolio

A modern, high-fidelity, production-ready Full Stack Personal Portfolio Website designed with elegant dark slate visual aesthetics, glassmorphic layout cues, and liquid-smooth page transitions. 

This application features a fully operational, integrated server-side backend designed to support active database storage, Nodemailer notification dispatches, and robust REST APIs.

---

## 🚀 Key Features

* **Tech Stack**: Built using React 19 (Vite), React Router v6, Tailwind CSS, Framer Motion (`motion/react`), Node.js, Express.js, and MongoDB.
* **Hybrid Storage Architecture**: Automatically runs out of the box in sandbox containers using a custom, high-speed, local file database (`/data/db.json`). Instantly switches to actual production MongoDB schemas when a connection string is detected.
* **Smart Mail Delivery**: Dispatches interactive HTML contact forms through Nodemailer. Falls back to generating ethereal sandbox mail simulation panels if SMTP credentials are left blank.
* **Polished UX**: Framer Motion route transitions, responsive bento category layouts, dynamic typewriter components, and responsive mobile-first navigation controls.

---

## 📁 Project Directory Structure

```text
├── server.ts              # Express.js entry point & Vite Middleware configuration
├── server/
│   ├── config/
│   │   └── nodemailer.ts  # Nodemailer mail transport agent configuration
│   ├── controllers/
│   │   └── portfolioController.ts # REST API action controller methods
│   ├── routes/
│   │   └── api.ts         # Server-side API endpoint declarations
│   └── database.ts        # Mongoose schema definitions and JSON DB fallbacks
├── src/
│   ├── components/
│   │   ├── Navbar.tsx     # Glassmorphic top navigation bar
│   │   └── Footer.tsx     # Minimalist brand footer
│   ├── pages/
│   │   ├── Home.tsx       # Interactive landing hero page with typed-role effects
│   │   ├── About.tsx      # Biography timeline, education, and credentials
│   │   ├── Skills.tsx     # Technical stack progress matrices
│   │   ├── Projects.tsx   # Visual card grids fetching software creations
│   │   └── Contact.tsx    # Fully validated SMTP contact dispatch forms
│   ├── App.tsx            # Main client app setup and layout router
│   ├── main.tsx           # React client boot script
│   └── index.css          # Global Tailwind CSS configurations
├── public/
│   └── images/            # Portfolio images and project thumbnails
├── package.json           # Multi-stage scripts and workspace dependencies
└── tsconfig.json          # TypeScript configurations
```

---

## 🛠️ Setup & Installation Instructions

### 1. Configure the Environment variables
Create a `.env` file at the root level of the workspace. Populate it with the parameters corresponding to your setup:

```env
# MongoDB Connection (Optional: Falls back to robust local file DB if omitted)
MONGODB_URI="mongodb+srv://<username>:<password>@cluster0.abcde.mongodb.net/portfolio"

# Nodemailer SMTP Configuration (Optional: Falls back to ethereal mail simulators if omitted)
SMTP_HOST="smtp.mailtrap.io"
SMTP_PORT=587
SMTP_USER="your-smtp-username"
SMTP_PASS="your-smtp-password"
RECEIVE_EMAIL="your-contact-inbox@example.com"
```

### 2. Start the Development Server
Install and launch the Express + Vite unified development ecosystem:

```bash
# Install NPM packages
npm install

# Start full-stack dev server
npm run dev
```

The unified development server will initialize on port `3000`. Open `http://localhost:3000` inside your browser to interact with the application.

### 3. Build & Deploy for Production
To bundle and compile the application for server deployment (such as Cloud Run or AWS ECS):

```bash
# Compile client assets and bundle server.ts with esbuild
npm run build

# Start production server
npm run start
```

---

## 🎯 API Endpoints

Our Express backend provides clean REST API parameters:

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/profile` | Fetches core developer biographical resume data. |
| `GET` | `/api/skills` | Queries skills database categorized by engineering stacks. |
| `GET` | `/api/projects` | Retrieves recent creation project entries. |
| `POST` | `/api/contact` | Validates input, logs contact inquiries, and dispatches Nodemailer dispatches. |
