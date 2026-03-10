# MyRooms - Modern Property & Reservation Management

A production-ready React SaaS dashboard for property managers and hotels to manage rooms, reservations, availability, and clients.

## Features

✨ **Core Features**
- 📊 Dashboard with real-time statistics and charts
- 🏨 Room management with availability tracking
- 📅 Reservation system with booking management
- 👥 Client directory with booking history
- ⚙️ Settings and property configuration
- 🔐 Authentication system

🎨 **UI/UX Features**
- Modern, clean SaaS-style interface
- Fully responsive mobile-first design
- Dark mode support
- Smooth animations and transitions
- Toast notifications
- Loading states and empty states
- Modal dialogs for forms

🛠️ **Technical Features**
- Built with React 18
- TailwindCSS for styling
- React Router for navigation
- Custom hooks for state management
- Context API for auth/theme
- Production-ready clean code
- TypeScript-ready structure

## Project Structure

```
src/
├── components/        # Reusable UI components
│   ├── UI.jsx         # Basic components (Button, Input, Card)
│   ├── Feedback.jsx   # Feedback components (Modal, Toast, Alert)
│   ├── Navigation.jsx # Navigation (Sidebar, Navbar)
│   └── index.js       # Component exports
├── pages/             # Page components
│   ├── LoginPage.jsx
│   ├── DashboardPage.jsx
│   ├── RoomsPage.jsx
│   ├── ReservationsPage.jsx
│   ├── ClientsPage.jsx
│   ├── SettingsPage.jsx
│   └── NotFoundPage.jsx
├── layouts/           # Layout components
│   ├── MainLayout.jsx
│   └── AuthLayout.jsx
├── hooks/             # Custom React hooks
│   └── index.js       # useToast, useLocalStorage, useAsync, etc.
├── services/          # API services (placeholder)
├── utils/             # Utility functions
│   ├── mockData.js    # Mock data
│   └── helpers.js     # Helper functions
├── assets/            # Images, fonts, etc.
├── context.jsx        # Auth & Theme context
├── App.jsx            # Main app component
├── main.jsx           # Entry point
└── index.css          # Global styles
```

## Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd MyRooms
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm start
```

4. **Build for production**
```bash
npm run build
```

## Tech Stack

- **Frontend Framework**: React 18
- **Styling**: TailwindCSS
- **Routing**: React Router v6
- **Icons**: Lucide React
- **State Management**: React Hooks & Context API
- **Build Tool**: React Scripts

## Color Palette

- **Primary**: Sky Blue (#0ea5e9)
- **Secondary**: Purple (#a855f7)
- **Accent**: Orange (#f97316)
- **Neutral**: Gray shades

## Demo Credentials

- **Email**: demo@example.com
- **Password**: password123

## Features in Detail

### Dashboard
- Real-time statistics
- Revenue trend chart
- Weekly occupancy chart
- Recent reservations list
- Quick stats overview

### Rooms Management
- View all rooms with status
- Room type and capacity info
- Amenities display
- Search and filter
- Add new rooms

### Reservations
- View all bookings
- Filter by status
- Check-in/check-out dates
- Guest count and total price
- Create new reservations
- Reservation statistics

### Clients Management
- Guest directory
- Contact information
- Booking history
- Total spending
- Sort and search functionality

### Settings
- Property configuration
- Timezone & currency
- Theme preferences
- Notification settings
- Account management
- Security options

## Responsive Design

- **Mobile**: Single column layout, collapsible sidebar
- **Tablet**: 2-3 columns, optimized spacing
- **Desktop**: Full-width layout with sidebar

## Key Components

### UI Components
- `Button` - With variants: primary, secondary, accent, danger, ghost
- `Input` - With validation and help text
- `Card` - Flexible card component
- `Badge` - Status badges
- `Empty` - Empty state component
- `LoadingSkeleton` - Loading placeholder

### Feedback Components
- `Modal` - Dialog component
- `Toast` - Notification system
- `Alert` - Alert boxes
- `Tabs` - Tab navigation
- `Dropdown` - Dropdown menu

### Layout Components
- `MainLayout` - Main app layout with sidebar
- `AuthLayout` - Authentication layout

## Custom Hooks

- `useToast()` - Notification management
- `useLocalStorage()` - Persistent state
- `useAsync()` - Async operations
- `usePagination()` - Pagination logic
- `useDebounce()` - Debounced values
- `useMediaQuery()` - Responsive media queries

## Authentication

Simple authentication flow with:
- Login page with form validation
- Session persistence via localStorage
- Protected routes
- Automatic redirect to login for unauthorized access
- Logout functionality

## Contributing

Feel free to fork and submit pull requests for any improvements.

## License

MIT License - feel free to use this for personal or commercial projects.

## Support

For issues, questions, or suggestions, please open an issue in the repository.

---

Built with ❤️ using React and TailwindCSS
