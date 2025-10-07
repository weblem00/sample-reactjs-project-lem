# React TypeScript Sample Project

A comprehensive React TypeScript starter template with modern libraries and best practices.

## 🚀 Features

- **React 19** with TypeScript
- **shadcn/ui** components library
- **Tailwind CSS** for styling
- **Redux Toolkit** for state management
- **React Router** for navigation
- **Axios** for HTTP requests
- **React Hook Form** with validation
- **Styled Components** for CSS-in-JS
- **React Query** for server state management
- **Socket.io** client for real-time features
- **pnpm** for package management

## 📦 Tech Stack

### Core
- React 19.2.0
- TypeScript 5.9.3
- React Scripts 5.0.1

### UI & Styling
- shadcn/ui components
- Tailwind CSS 3.4.18
- Styled Components 6.1.19
- Lucide React icons

### State Management
- Redux Toolkit 2.9.0
- React Redux 9.2.0
- React Query 5.90.2

### Forms & Validation
- React Hook Form 7.64.0
- Zod 4.1.12
- Hookform Resolvers 5.2.2

### Other Libraries
- Axios 1.12.2
- React Router DOM 7.9.3
- Socket.io Client 4.8.1
- Date-fns 4.1.0
- JWT Decode 4.0.0

## 🛠 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd real-estate-fe-reactjs
```

2. Install dependencies:
```bash
pnpm install
```

3. Start development server:
```bash
pnpm start
```

## 📝 Available Scripts

- `pnpm start` - Start development server
- `pnpm build` - Build for production
- `pnpm test` - Run tests
- `pnpm eject` - Eject from Create React App

## 🏗 Project Structure

```
src/
├── components/
│   ├── examples/          # Example components
│   └── ui/               # shadcn/ui components
├── lib/
│   └── utils.ts          # Utility functions
├── store/
│   ├── index.ts          # Redux store
│   └── hooks.ts          # Typed Redux hooks
├── types/
│   ├── custom.d.ts       # Custom type definitions
│   ├── global.d.ts       # Global types
│   └── modules.d.ts      # Module declarations
├── App.tsx               # Main App component
├── index.tsx             # Entry point
├── globals.css           # Global styles
└── index.css             # Base styles
```

## 🧩 Components Included

### shadcn/ui Components
- Button with variants
- Dialog/Modal
- Select dropdown
- Input fields
- Card components

### Example Components
- Redux counter
- Axios data fetching
- Styled components demo
- React Router navigation
- shadcn/ui showcase

## ⚙️ Configuration Files

- `components.json` - shadcn/ui configuration
- `tailwind.config.js` - Tailwind CSS configuration
- `tsconfig.json` - TypeScript configuration
- `.npmrc` - pnpm configuration
- `postcss.config.js` - PostCSS configuration

## 🔧 Key Features Implemented

### State Management
- Redux Toolkit store setup
- Typed hooks for useDispatch/useSelector
- Example counter slice

### Routing
- React Router v7 setup
- Multiple routes (Home, About, UI Examples)
- Navigation components

### HTTP Requests
- Axios instance configuration
- Example API calls
- Error handling

### Forms
- React Hook Form setup
- Zod validation schema
- Form examples

### Styling
- Tailwind CSS integration
- shadcn/ui theme system
- CSS variables for theming
- Styled components examples

## 🚨 Known Issues & Solutions

### React 19 Compatibility
Some packages may show peer dependency warnings with React 19. This is expected and components work correctly.

### shadcn/ui Import Issues
Components use relative imports (`../../lib/utils`) instead of path aliases for better compatibility.

## 🎯 Usage as Sample Project

This project is designed to be a comprehensive starter template. You can:

1. **Clone and customize** for new projects
2. **Reference implementation** patterns
3. **Copy specific components** or configurations
4. **Learn modern React patterns** and best practices

## 📚 Documentation

- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [shadcn/ui Documentation](https://ui.shadcn.com/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

This project is open source and available under the [MIT License](LICENSE).