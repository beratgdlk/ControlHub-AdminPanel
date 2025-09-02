# ControlHub - Modern Admin Management System

Modern admin panel and management system built with React, TypeScript, and ShadcnUI. Designed for scalability, performance, and exceptional user experience.

![ControlHub Admin Panel](public/images/controlhub-admin.png)

ControlHub provides a comprehensive solution for managing admin operations, tracking system performance, and visualizing data through beautiful analytics dashboards. This project showcases modern React development patterns and state-of-the-art UI components.

## Features

- 📊 **System Analytics** - Real-time system metrics and performance tracking
- 👥 **User Management** - User roles, permissions, and access control
- 📈 **Advanced Charts** - Interactive data visualizations with Recharts
- 🎨 **Modern UI** - Beautiful interface with light/dark mode support
- 📱 **Responsive Design** - Works seamlessly across all devices
- 🔍 **Global Search** - Quick access to users, data, and system components
- ⚡ **Real-time Updates** - Live data updates and instant notifications
- 🛡️ **Enterprise Security** - Role-based access control and data protection
- 🔧 **Admin Tools** - Comprehensive administration and configuration tools

## Tech Stack

**UI:** [ShadcnUI](https://ui.shadcn.com) (TailwindCSS + RadixUI)

**Build Tool:** [Vite](https://vitejs.dev/)

**Routing:** [TanStack Router](https://tanstack.com/router/latest)

**Type Checking:** [TypeScript](https://www.typescriptlang.org/)

**Linting/Formatting:** [Biome](https://biomejs.dev/)

**Icons:** [Tabler Icons](https://tabler.io/icons)

**State Management:** [Zustand](https://zustand-demo.pmnd.rs/)

**API Client:** [TanStack Query](https://tanstack.com/query/latest)

## Run Locally

Clone the project

```bash
git clone <your-controlhub-repo-url>
```

Go to the project directory

```bash
cd controlhub
```

Install dependencies

```bash
bun install
```

Start the development server

```bash
bun run dev:web
```

## Project Structure

```
apps/web/
├── src/
│   ├── components/     # Reusable UI components
│   ├── routes/         # Application routes
│   ├── lib/           # Utility functions and configs
│   ├── context/       # React contexts
│   └── assets/        # Static assets
├── public/            # Public assets
└── index.html         # HTML template
```

## License

Licensed under the [MIT License](https://choosealicense.com/licenses/mit/)