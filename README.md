# Magic Lamp

Magic Lamp is a modern, interactive web application that combines advanced 3D animations with a premium dark aesthetic. Built with Next.js 15 and React 19, it features a stunning "Neon Blue" theme and a suite of custom UI components designed to wow users.

## 🚀 Features

-   **Immersive Hero Section**: Features a 3D Spline scene and a dynamic typewriter effect.
-   **Interactive UI**: Custom components like `LightRays`, `DisplayCards`, and a performance-optimized custom cursor.
-   **Premium Aesthetic**: A cohesive "Neon Blue" theme with glassmorphism effects and smooth gradients.
-   **Responsive Design**: Fully optimized for all device sizes.
-   **Modern Tech Stack**: Leveraging the latest in web technology for performance and developer experience.

## 🛠️ Technology Stack

-   **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
-   **Library**: [React 19](https://react.dev/)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/), [Sass](https://sass-lang.com/)
-   **Animations**:
    -   [Framer Motion](https://www.framer.com/motion/)
    -   [GSAP](https://greensock.com/gsap/)
-   **3D Graphics**:
    -   [@splinetool/react-spline](https://spline.design/)
    -   [ogl](https://github.com/oframe/ogl)
-   **Icons**: [Lucide React](https://lucide.dev/)
-   **Utilities**: `clsx`, `tailwind-merge`

## 📂 Project Structure

The project source code is organized in the `src` directory:

```
src/
├── app/                # Next.js App Router pages and layouts
│   ├── globals.css     # Global styles and Tailwind directives
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Home page
├── components/         # Reusable UI components
│   ├── about/          # About section components
│   ├── contact/        # Contact section components
│   ├── home/           # Home page specific components (Hero, etc.)
│   ├── services/       # Services section components
│   ├── ui/             # Generic UI elements (Buttons, Cards, etc.)
│   ├── CustomCursor.tsx # Custom cursor implementation
│   ├── Footer.tsx      # Site footer
│   └── Navbar.tsx      # Responsive navigation bar
└── lib/                # Utility functions
    └── utils.ts        # Helper functions (cn, etc.)
```

## 🏁 Getting Started

First, install the dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

Then, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📜 Scripts

-   `npm run dev`: Starts the development server.
-   `npm run build`: Builds the application for production.
-   `npm run start`: Starts the production server.
-   `npm run lint`: Runs ESLint to check for code quality issues.

## 📄 License

This project is licensed under the MIT License.
