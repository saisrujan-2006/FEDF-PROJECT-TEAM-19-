# FoodWize - Food Donation Platform

A comprehensive online platform connecting food donors with recipient organizations to reduce food waste and help those in need.

## 🎯 Overview

FoodWize is a modern web application built with React that facilitates food donation management through four distinct user roles:

- **Admin** - Platform oversight and management
- **Food Donor** - Create and manage food donations
- **Recipient Organization** - Request and claim donations
- **Data Analyst** - Analytics and insights

## ✨ Features

### Admin Module
- Monitor all platform activities
- Approve/reject donations and requests
- Manage users and roles
- View system-wide analytics
- Generate reports

### Food Donor Module
- Create food donation listings
- Manage donation details (type, quantity, expiry, location)
- Track donation status (pending, available, claimed, completed)
- View donation history
- Receive notifications when donations are claimed

### Recipient Organization Module
- Browse available donations
- Claim donations for pickup
- Create food requests
- Track claimed donations
- Manage logistics and scheduling

### Data Analyst Module
- Interactive dashboards with charts
- Donation trends and patterns
- Food type distribution analysis
- Top donors tracking
- Request urgency analysis
- Export data (CSV/JSON)
- AI-powered insights

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to:
```
http://localhost:3000
```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 🎨 Technology Stack

- **Frontend Framework**: React 18
- **Routing**: React Router v6
- **Styling**: TailwindCSS
- **Charts**: Recharts
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Date Handling**: date-fns

## 📱 User Roles & Access

### Demo Login
You can use any email and password to login. Just select your desired role:

- **Admin**: Full platform access and management
- **Food Donor**: Create and manage donations
- **Recipient**: Browse and claim donations
- **Data Analyst**: View analytics and reports

## 🏗️ Project Structure

```
FEDF_project/
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── Navbar.jsx
│   │   ├── StatsCard.jsx
│   │   ├── Modal.jsx
│   │   └── LoadingSpinner.jsx
│   ├── context/           # React Context providers
│   │   ├── AuthContext.jsx
│   │   └── DataContext.jsx
│   ├── pages/             # Page components
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── AdminDashboard.jsx
│   │   ├── DonorDashboard.jsx
│   │   ├── RecipientDashboard.jsx
│   │   └── AnalystDashboard.jsx
│   ├── App.jsx            # Main app component
│   ├── main.jsx           # Entry point
│   └── index.css          # Global styles
├── public/                # Static assets
├── index.html             # HTML template
├── package.json           # Dependencies
├── vite.config.js         # Vite configuration
├── tailwind.config.js     # Tailwind configuration
└── README.md             # This file
```

## 🎯 Key Features Explained

### Authentication System
- Role-based access control
- Persistent sessions using localStorage
- Protected routes for each user type

### Data Management
- Centralized state management with Context API
- Real-time updates across components
- Local storage persistence

### Responsive Design
- Mobile-first approach
- Adaptive layouts for all screen sizes
- Touch-friendly interfaces

### Advanced UI/UX
- Smooth animations and transitions
- Interactive charts and visualizations
- Intuitive navigation
- Real-time notifications
- Modal dialogs for forms
- Loading states and feedback

## 📊 Analytics Features

The Data Analyst dashboard includes:
- Line charts for donation trends
- Pie charts for distribution analysis
- Bar charts for comparative data
- Key performance indicators
- Export functionality (CSV/JSON)
- AI-powered insights

## 🔒 Security Features

- Role-based access control
- Protected routes
- Input validation
- Secure data handling

## 🌟 Best Practices

- Component-based architecture
- Separation of concerns
- Reusable components
- Clean code structure
- Responsive design patterns
- Accessibility considerations

## 🎨 UI Components

### Custom Components
- **StatsCard**: Display key metrics with icons
- **Modal**: Reusable modal dialogs
- **Navbar**: Responsive navigation with notifications
- **LoadingSpinner**: Loading states

### Utility Classes
- `btn-primary`: Primary action buttons
- `btn-secondary`: Secondary action buttons
- `btn-danger`: Destructive action buttons
- `card`: Card container with shadow
- `input-field`: Styled form inputs
- `badge-*`: Status badges

## 📝 Data Models

### Donation
- ID, donor info, food type, quantity
- Description, expiry date, location
- Status, pickup time, claimed info

### Request
- ID, organization info, food type needed
- Quantity, urgency level, description
- Status, creation date

### User
- ID, email, role, name
- Status, join date, additional info

## 🚀 Future Enhancements

- Real-time chat between donors and recipients
- GPS integration for location tracking
- Push notifications
- Mobile app version
- Advanced matching algorithms
- Multi-language support
- Payment integration for logistics
- Blockchain for transparency

## 🤝 Contributing

This is a demonstration project. For production use, consider:
- Implementing a backend API
- Adding proper authentication (JWT, OAuth)
- Database integration
- Image upload for food items
- Email notifications
- SMS alerts
- Advanced search and filtering

## 📄 License

This project is created for educational purposes.

## 👥 Support

For questions or support, please refer to the project documentation or create an issue in the repository.

## 🎉 Acknowledgments

- React team for the amazing framework
- TailwindCSS for the utility-first CSS framework
- Recharts for beautiful charts
- Lucide for the icon library

---

**Built with ❤️ for reducing food waste and helping communities**
