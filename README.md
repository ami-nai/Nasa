# EcoPath Community Page

A React-based community page for EcoPath, built to match the Figma prototype design. This is a single-page component that replicates the social media-style interface for environmental community engagement.

## Features

- **Dark Theme Interface**: Modern dark UI matching the original design
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Interactive Components**: 
  - Functional like button with state management
  - Tab navigation (Hot, New, All)
  - Sidebar navigation with active states
  - Post interactions (like, comment counters)

## Project Structure

```
src/
├── components/
│   ├── EcoPathCommunity.jsx    # Main container component
│   ├── Sidebar.jsx             # Left navigation sidebar
│   ├── MainFeed.jsx            # Central feed with posts
│   └── RightSidebar.jsx        # Right sidebar with community info
├── App.jsx                     # Root component
└── index.css                   # All component styles
```

## Components Overview

### Sidebar
- EcoPath branding and logo
- User profile section
- Navigation menu (Art, Urban Balance, AI Insights, etc.)
- Settings and logout options

### MainFeed
- Tab navigation (Hot, New, All)
- Create post button
- Post cards with:
  - Pinned posts
  - Author information
  - Content and images
  - Hashtags
  - Like/comment/share actions

### RightSidebar
- Community information
- User profile section
- Community rules
- Top posts section

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Open your browser to `http://localhost:5173`

## Integration Notes for Team

This component is designed to be easily integrated into a larger application:

- **Standalone Component**: The `EcoPathCommunity` component can be imported and used directly
- **State Management**: Currently uses local React state - can be easily connected to Redux/Context API
- **API Integration**: Mock data is used - replace with actual API calls in the `posts` array
- **Routing**: No routing implemented - can be wrapped with React Router for navigation
- **Authentication**: User data is hardcoded - integrate with your auth system

## Customization

- **Colors**: Edit CSS custom properties in `index.css`
- **Icons**: Using `lucide-react` icon library
- **Images**: Currently using Unsplash placeholder images
- **Content**: Mock data in component files can be replaced with API calls

## Dependencies

- React 19.1.1
- lucide-react (for icons)
- Vite (build tool)

## Browser Support

Modern browsers supporting ES6+ and CSS Grid/Flexbox.

## Mobile Responsiveness

- Desktop: Full three-column layout
- Tablet (< 1200px): Hides right sidebar
- Mobile (< 768px): Stacked layout with collapsible sidebar
- Small mobile (< 480px): Optimized spacing and typography

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
