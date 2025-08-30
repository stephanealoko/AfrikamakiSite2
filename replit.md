# Afrikamaki - African-Japanese Fusion Restaurant Website

## Overview

Afrikamaki is a modern full-stack web application for a restaurant that specializes in African-Japanese fusion cuisine. The application features a multi-page marketing website showcasing the restaurant's concept, menu, gallery, blog, and contact functionality. Built with React for the frontend and Express.js for the backend, it provides an elegant presentation of the restaurant's unique culinary identity that blends African flavors with Japanese maki techniques.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing with dedicated pages for home, concept, menu, gallery, blog, and contact
- **UI Components**: Comprehensive design system using shadcn/ui with Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming and responsive design
- **State Management**: TanStack React Query for server state management and data fetching
- **Form Handling**: React Hook Form with Zod validation for type-safe form processing

### Backend Architecture
- **Runtime**: Node.js with Express.js server framework
- **API Design**: RESTful API architecture with dedicated routes for contact form submissions
- **Data Storage**: Currently uses in-memory storage with MemStorage class, designed to be easily replaceable with database implementation
- **Middleware**: Custom logging middleware for API request tracking and error handling
- **Development**: Hot module replacement with Vite integration for seamless development experience

### Database Schema
- **ORM**: Drizzle ORM configured for PostgreSQL with type-safe schema definitions
- **Schema**: Contact form table with fields for personal information (first name, last name, email, subject, message) and timestamps
- **Migrations**: Configured with drizzle-kit for database schema management
- **Validation**: Zod schemas for runtime type checking and data validation

### Styling and Design System
- **Design Tokens**: CSS custom properties for consistent theming with primary (orange), secondary (gold), and accent (green) colors
- **Typography**: Inter font for body text and Dancing Script for display/brand elements
- **Component Library**: Complete set of reusable UI components including forms, buttons, cards, navigation, and feedback components
- **Responsive Design**: Mobile-first approach with breakpoint-based layouts
- **Visual Elements**: Custom patterns and animations for enhanced user experience

### Development and Build System
- **Build Process**: Vite for frontend bundling with ESBuild for backend compilation
- **Type Safety**: Comprehensive TypeScript configuration with strict mode enabled
- **Code Organization**: Monorepo structure with shared types and schemas between frontend and backend
- **Path Mapping**: Configured aliases for clean imports and better developer experience

## External Dependencies

### Frontend Dependencies
- **@tanstack/react-query**: Server state management and caching
- **wouter**: Lightweight client-side routing
- **@radix-ui/react-***: Accessible UI component primitives for complex interactions
- **react-hook-form**: Form state management and validation
- **@hookform/resolvers**: Integration layer for form validation with Zod
- **zod**: Runtime type validation and schema definition
- **tailwindcss**: Utility-first CSS framework
- **lucide-react**: Icon library for consistent iconography

### Backend Dependencies
- **express**: Web application framework for Node.js
- **drizzle-orm**: Type-safe database ORM with PostgreSQL support
- **drizzle-zod**: Integration between Drizzle ORM and Zod validation
- **@neondatabase/serverless**: Serverless PostgreSQL database driver
- **tsx**: TypeScript execution environment for development

### Development Tools
- **vite**: Frontend build tool and development server
- **typescript**: Static type checking and enhanced developer experience
- **@replit/vite-plugin-runtime-error-modal**: Development error handling
- **@replit/vite-plugin-cartographer**: Replit integration for enhanced development experience

### Database Integration
- **PostgreSQL**: Production database (configured but currently using in-memory storage)
- **Neon Database**: Serverless PostgreSQL hosting solution
- **Migration System**: Drizzle Kit for database schema versioning and deployment