<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# EcoPath Community Page - Copilot Instructions

This project is a React-based implementation of an EcoPath community page based on a Figma prototype. The design features a dark theme social media interface for environmental community engagement.

## Project Context
- **Framework**: React with Vite
- **Styling**: Vanilla CSS with modern flexbox/grid layout
- **Icons**: Lucide React icon library
- **Design**: Dark theme, responsive layout, social media style interface

## Code Style Guidelines
- Use functional components with hooks
- Implement responsive design with mobile-first approach
- Follow consistent naming conventions (camelCase for variables, PascalCase for components)
- Use semantic HTML elements
- Maintain clean component structure with single responsibility

## Component Architecture
- `EcoPathCommunity.jsx`: Main container component
- `Sidebar.jsx`: Left navigation with user profile and menu
- `MainFeed.jsx`: Central content area with posts and interactions
- `RightSidebar.jsx`: Community info and trending content

## Responsive Breakpoints
- Desktop: Full three-column layout
- Tablet (< 1200px): Hide right sidebar
- Mobile (< 768px): Stack layout, collapsible sidebar
- Small mobile (< 480px): Optimized spacing

## State Management
- Use React hooks for local state
- Implement controlled components for user interactions
- Keep state close to where it's used

## When adding features:
- Maintain the dark theme aesthetic (#000 background, #111 cards, #333 borders)
- Ensure all interactive elements have hover states
- Keep the social media interaction patterns consistent
- Test responsiveness across breakpoints
- Use the existing color scheme and spacing patterns
