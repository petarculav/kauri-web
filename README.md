# Kauri Web - Day & Night Bar Website

A modern, scalable Next.js website for Kauri, Split's iconic day & night bar.

## Features

- 🎨 Modern, responsive design
- ☕ Day & Night dual theme system
- 📱 Mobile-first approach
- ⚡ Built with Next.js 14 and TypeScript
- 🎭 Smooth animations and transitions
- 🔧 Scalable component architecture

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
kauri-web/
├── app/
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Home page
│   └── globals.css      # Global styles
├── components/
│   ├── Header.tsx       # Navigation header
│   ├── Hero.tsx         # Hero section
│   ├── AboutSection.tsx # About section
│   ├── DayNightSection.tsx # Day/Night toggle section
│   ├── GallerySection.tsx  # Gallery section
│   ├── ContactSection.tsx  # Contact section
│   └── Footer.tsx       # Footer
├── public/              # Static assets (logo, images)
└── ...config files
```

## Customization

### Adding Logo

Place your logo file in the `public/` directory and update the Header component to use it.

### Adding Instagram Images

Update the `GallerySection.tsx` component to include actual Instagram post images. You can use Next.js Image component for optimized loading.

### Styling

The project uses Tailwind CSS. Customize colors in `tailwind.config.ts`:
- Day theme: `day.*` colors
- Night theme: `night.*` colors

## Build for Production

```bash
npm run build
npm start
```

## Future Enhancements

The architecture is designed to be scalable. Potential additions:
- Menu section
- Event calendar
- Online reservations
- Blog/news section
- Multi-language support
- Admin dashboard

## License

Private project for Kauri Split.
