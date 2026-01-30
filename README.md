# Rezwan's Pizza Shop

A practice project for learning React, built as part of **The Complete Intro to React v9** course by Frontend Masters.

## About

This is a fully functional pizza ordering application that demonstrates modern React patterns, including:

- **Component-based architecture** with reusable React components
- **Routing** using TanStack Router
- **State management** with React Context API
- **Data fetching** with TanStack React Query
- **Form handling** with React's form actions
- **Error boundaries** for error handling
- **Testing** with Vitest and React Testing Library
- **Code coverage reporting**

## Features

- 🍕 Browse and order pizzas
- 📦 View past orders
- 💬 Contact form for customer inquiries
- 📊 "Pizza of the Day" feature
- 🛒 Shopping cart management
- 📱 Responsive design with CSS styling

## Tech Stack

- **React 19** - UI library
- **TanStack Router** - Client-side routing
- **TanStack React Query** - Server state management
- **Vite** - Build tool and dev server
- **Vitest** - Testing framework
- **ESLint & Prettier** - Code quality and formatting
- **React Compiler** (Babel plugin) - Performance optimization

## Project Structure

```
src/
├── routes/              # Route components and pages
│   ├── __root.jsx      # Root layout component
│   ├── index.lazy.jsx  # Home page
│   ├── order.lazy.jsx  # Order page
│   ├── past.lazy.jsx   # Past orders page
│   └── contact.lazy.jsx # Contact form
├── components/         # Reusable components
│   ├── Header.jsx
│   ├── Cart.jsx
│   ├── Modal.jsx
│   └── ErrorBoundary.jsx
├── api/                # API calls
│   ├── getPastOrders.js
│   ├── getOastOrder.js
│   └── postContact.js
├── hooks/              # Custom React hooks
│   └── usePizzaOfTheDay.js
├── App.jsx            # Main app component
├── contexts.js        # React Context definitions
└── main.jsx           # Entry point
```

## Getting Started

### Installation

1. Clone the repository or navigate to the project directory
2. Install dependencies:

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173` by default.

### Building

Create an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier
- `npm test` - Run tests with Vitest
- `npm run test:ui` - Run tests with Vitest UI
- `npm run coverage` - Generate test coverage report

## Testing

The project includes unit and browser-based tests:

- **Unit tests** (`.test.jsx` files) - Run in Node.js with happy-dom
- **Browser tests** (`.browser.test.jsx` files) - Run in real browser with Playwright

Run tests:

```bash
npm test
```

View test coverage:

```bash
npm run coverage
```

## API Integration

The app proxies API requests to a local backend server (typically running on `http://localhost:3000`). Configure the proxy target in `vite.config.js`.

## License

Apache-2.0

## Course

This project is part of **[The Complete Intro to React v9](https://frontendmasters.com/)** by Brian Holt, taught for Frontend Masters.
