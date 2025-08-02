# Overview

This is a full-stack e-commerce application for Crescent Enterprises, an organic supplements retailer. The application features a React frontend with a Node.js/Express backend, providing a complete shopping experience including product browsing, detailed product pages, shopping cart functionality, and customer reviews. The platform focuses on selling premium organic supplements with comprehensive product information, customer testimonials, and a modern, health-focused design.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent design system
- **Styling**: Tailwind CSS with custom design tokens and CSS variables for theming
- **Fonts**: Google Fonts integration (Montserrat for headings, Open Sans for body text)

## Backend Architecture  
- **Server**: Express.js with TypeScript
- **Development**: Vite middleware integration for hot module replacement
- **API Design**: RESTful endpoints following conventional patterns
- **Error Handling**: Centralized error middleware with proper HTTP status codes
- **Request Logging**: Custom middleware for API request/response logging

## Data Storage Solutions
- **ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL with Neon Database serverless hosting
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Development Storage**: In-memory storage implementation for rapid development
- **Schema Validation**: Zod schemas integrated with Drizzle for runtime type checking

## Component Architecture
- **Design System**: Shadcn/ui components with consistent styling patterns
- **Layout Strategy**: Responsive grid layouts with mobile-first design
- **Component Structure**: Atomic design principles with reusable UI components
- **State Patterns**: React Context for cart management, React Query for server state

## External Dependencies

### Database & ORM
- **Neon Database**: Serverless PostgreSQL hosting for production
- **Drizzle ORM**: Type-safe database toolkit with PostgreSQL dialect
- **Drizzle Kit**: Schema management and migration tool

### Frontend Libraries
- **React Router**: Wouter for lightweight routing
- **State Management**: TanStack React Query v5 for server state
- **UI Framework**: Radix UI primitives with shadcn/ui components
- **Styling**: Tailwind CSS with PostCSS and Autoprefixer
- **Form Handling**: React Hook Form with Hookform Resolvers
- **Animations**: Class Variance Authority for component variants

### Development Tools
- **Build Tool**: Vite with React plugin and TypeScript support
- **Replit Integration**: Cartographer plugin and runtime error modal for development
- **Code Quality**: TypeScript with strict configuration
- **Asset Management**: Vite asset handling with custom aliases

### Backend Dependencies
- **Session Management**: Connect-pg-simple for PostgreSQL session storage
- **Validation**: Zod for schema validation and type safety
- **Utilities**: Date-fns for date manipulation, nanoid for ID generation

### UI Components
- **Component Library**: Comprehensive set of Radix UI components (accordions, dialogs, dropdowns, forms, etc.)
- **Carousel**: Embla Carousel React for image galleries
- **Command Interface**: CMDK for command palette functionality
- **Styling Utilities**: clsx and Tailwind Merge for conditional styling