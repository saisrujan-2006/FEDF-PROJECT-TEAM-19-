# FoodWize - Quick Start Guide

## 🚀 Installation & Setup

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

The application will open at `http://localhost:3000`

## 🔐 Demo Login

You can login with **any email and password**. Just select your role:

### Available Roles:

1. **Admin** - Full platform management
   - Email: admin@foodwize.com
   - Password: (any password)
   - Role: Administrator

2. **Food Donor** - Create donations
   - Email: donor@restaurant.com
   - Password: (any password)
   - Role: Food Donor

3. **Recipient Organization** - Claim donations
   - Email: recipient@ngo.org
   - Password: (any password)
   - Role: Recipient Org

4. **Data Analyst** - View analytics
   - Email: analyst@foodwize.com
   - Password: (any password)
   - Role: Data Analyst

## 📋 Quick Feature Tour

### As a Food Donor:
1. Click "New Donation" button
2. Fill in food details (type, quantity, expiry, location)
3. Submit and track status
4. Get notified when claimed

### As a Recipient:
1. Click "Browse Donations" to see available food
2. Claim donations you need
3. Create requests for specific food types
4. Track your claimed donations

### As an Admin:
1. View all platform activity
2. Approve/reject donations and requests
3. Manage users
4. Monitor system health

### As a Data Analyst:
1. View interactive charts and graphs
2. Analyze donation trends
3. Export data (CSV/JSON)
4. Read AI-powered insights

## 🎨 Key Features

- ✅ Role-based dashboards
- ✅ Real-time notifications
- ✅ Interactive analytics
- ✅ Responsive design
- ✅ Modern UI with animations
- ✅ Data persistence (localStorage)

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 📱 Responsive Design

The application works seamlessly on:
- 💻 Desktop
- 📱 Tablet
- 📱 Mobile

## 🎯 Sample Workflow

1. **Donor** creates a donation (50 meals, expires tomorrow)
2. **Admin** approves the donation
3. **Recipient** browses and claims the donation
4. **Analyst** sees the transaction in analytics
5. Donation marked as completed

## 💡 Tips

- All data is stored in browser localStorage
- Refresh the page to see updates
- Use Chrome DevTools to inspect state
- Check the console for any errors

## 🐛 Troubleshooting

**Issue**: Page won't load
- Solution: Clear browser cache and reload

**Issue**: Can't login
- Solution: Any email/password works, just select a role

**Issue**: Data not saving
- Solution: Check if localStorage is enabled in browser

## 📚 Learn More

- Check `README.md` for detailed documentation
- Explore the code in `src/` directory
- Modify `tailwind.config.js` for custom styling

## 🎉 Enjoy!

Start exploring FoodWize and help reduce food waste!
