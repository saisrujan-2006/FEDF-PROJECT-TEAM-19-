# 🚀 How to Start FoodWize Server

## Quick Start (Recommended)

### Step 1: Open Terminal/Command Prompt
Navigate to the project directory:
```bash
cd C:\Users\saisr\Desktop\FEDF_project
```

### Step 2: Start the Development Server

**Option A - Using PowerShell:**
```powershell
powershell -ExecutionPolicy Bypass -Command "npm run dev"
```

**Option B - Using Command Prompt:**
```cmd
npm run dev
```

**Option C - Using Git Bash or WSL:**
```bash
npm run dev
```

### Step 3: Open Browser
Once you see "Local: http://localhost:3000/", open your browser and go to:
```
http://localhost:3000
```

## 🔧 If Server is Already Running

If you see an error that the server is already running:

1. **Find the existing process:**
   - Press `Ctrl + C` in the terminal where it's running
   - Or close the terminal window

2. **Start fresh:**
   ```bash
   npm run dev
   ```

## 🐛 Troubleshooting

### Error: "Cannot load scripts"
**Solution**: Use the PowerShell command with ExecutionPolicy Bypass:
```powershell
powershell -ExecutionPolicy Bypass -Command "npm run dev"
```

### Error: "Port 3000 is already in use"
**Solution 1**: Stop the existing server
- Find and close the terminal running the server
- Or kill the process using port 3000

**Solution 2**: Use a different port
Edit `vite.config.js` and change the port:
```javascript
server: {
  port: 3001,  // Change to any available port
  open: true
}
```

### Error: CSS compilation error
**Solution**: The CSS file has been fixed. Just restart:
```bash
# Stop server (Ctrl+C)
npm run dev
```

### Error: "npm not found"
**Solution**: Install Node.js from https://nodejs.org/

## ✅ Server is Running When You See:

```
VITE v5.4.21  ready in XXX ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
```

## 🎯 What to Do After Server Starts

1. **Open Browser**: Go to http://localhost:3000
2. **Login**: Use any email/password, select a role
3. **Explore**: Try all four dashboards
4. **Test**: Create donations, requests, view analytics

## 📝 Available Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Install dependencies (if needed)
npm install
```

## 🌐 Access URLs

- **Local**: http://localhost:3000
- **Network**: http://[your-ip]:3000 (if using --host flag)

## 🎨 Hot Reload

The server supports hot reload - any changes you make to the code will automatically refresh in the browser!

## 🛑 Stop the Server

Press `Ctrl + C` in the terminal where the server is running.

---

**Need Help?** Check PROJECT_SUMMARY.md or README.md for more information!
