# Moonspace Premium Japandi Interior Design

Moonspace is a high-end, production-ready landing page template built for interior design studios, architects, and luxury service providers. 

Built with **React, Vite, Tailwind CSS, and Framer Motion**, this project features a minimalist Japandi aesthetic, butter-smooth animations, and advanced React architecture.

## Features
- **Blazing Fast Performance**: 100% Lazy-loaded bottom sections (`React.lazy`) for millisecond initial load times.
- **Data-Driven Architecture**: All text, FAQs, Client Stories, and step-by-step processes are separated into a single `src/data/content.ts` file for easy CMS integration.
- **Fluid Animations**: Scroll-triggered reveals, modal popups, and smooth anchor scrolling powered by Framer Motion.
- **Interactive UI**: Includes a custom Before/After image slider and an Instagram-style grid feed.
- **Fully Responsive**: Flawless display across mobile, tablet, and ultra-wide desktop breakpoints.
- **Strictly Typed**: 100% TypeScript with zero compiler errors.
- **Zero-Clutter Codebase**: Adheres strictly to the YAGNI principle. Unused dependencies and components have been thoroughly cleaned up.

## Tech Stack
- **Framework**: React 18
- **Bundler**: Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **UI Components**: Shadcn UI 

## Prerequisites
- Node.js (v18+)
- npm or yarn

## Installation
Install dependencies:
```bash
npm install
```

## Run the Application
**Development Mode**
```bash
npm run dev
```
The app will be available at http://localhost:5173

**Production Build**
```bash
npm run build
```
Output will be generated in the `dist/` directory, optimized and split into lazy-loadable chunks.

**Code Quality Checks**
The project includes tools to ensure code quality:
```bash
npm run typecheck
npm run lint:fix
```

## Project Structure
```text
.
├── .gitignore          // Ignored files for Git
├── README.md           // Project documentation
├── package.json        // Dependencies and scripts
├── tsconfig.json       // TypeScript configuration
├── vite.config.ts      // Vite bundler configuration
├── tailwind.config.ts  // Tailwind CSS configuration
└── src/
    ├── components/     // React components (home, layout, ui)
    ├── data/           // Content and navigation data
    ├── hooks/          // Custom React hooks
    ├── pages/          // Page components
    └── App.tsx         // Router setup
```

## Configuration
| File | Description |
|------|-------------|
| `vite.config.ts` | Vite bundler configuration |
| `tailwind.config.ts` | Tailwind CSS theme and styling configuration |
| `tsconfig.json` | TypeScript compiler options |
| `package.json` | Dependencies, scripts, and project metadata |

## Contributing
Contributions are welcome! Please feel free to submit a Pull Request.

**Development Workflow**
1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open Pull Request

## License
This project is licensed under the MIT License.
