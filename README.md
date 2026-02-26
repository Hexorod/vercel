# Da Boi Browser - Ultraviolet Edition

A web proxy built with Ultraviolet, ready to deploy on Vercel!

## 🚀 Features
- Ultraviolet proxy for bypassing restrictions
- Clean, modern UI
- Quick access to popular sites
- DuckDuckGo search integration

## 📦 Files Included
- `index.html` - Homepage with app icons
- `server.js` - Express server with Bare and UV
- `sw.js` - Service worker for UV
- `uv.config.js` - UV configuration
- `package.json` - Dependencies
- `vercel.json` - Vercel deployment config

## 🔧 Deploy to Vercel

### Method 1: Deploy from GitHub

1. **Create a GitHub repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```

2. **Deploy on Vercel**
   - Go to https://vercel.com/new
   - Import your GitHub repository
   - Click "Deploy"
   - Done! ✅

### Method 2: Deploy with Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Method 3: Drag and Drop

1. Go to https://vercel.com/new
2. Drag your project folder
3. Click "Deploy"

## 🧪 Test Locally

```bash
# Install dependencies
npm install

# Start server
npm start

# Open browser
# http://localhost:3000
```

## 📝 How It Works

1. **Ultraviolet Proxy**: Intercepts requests and rewrites URLs
2. **Bare Server**: HTTP/WebSocket transport layer
3. **Service Worker**: Handles client-side proxying
4. **XOR Encoding**: Encodes URLs to bypass filters

## 🎨 Customization

### Change the proxy URL
Edit `uv.config.js`:
```javascript
bare: '/bare/', // Your Bare server endpoint
```

### Add more apps
Edit `index.html`, add more app cards:
```html
<div class="app-card" data-url="https://example.com">
    <div class="app-icon">🎮</div>
    <div class="app-name">Example</div>
</div>
```

### Change theme colors
Edit the CSS in `index.html`:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

## ⚠️ Important Notes

- **Vercel Limitations**: Vercel has 10-second timeout for serverless functions
- **WebSocket**: May not work on Vercel due to limitations
- **Alternative**: Consider Railway, Render, or Heroku for better WebSocket support

## 🔗 Alternative Hosting

If Vercel doesn't work (WebSocket issues):

### Railway.app
```bash
# Install Railway CLI
npm i -g @railway/cli

# Login
railway login

# Deploy
railway up
```

### Render.com
1. Go to https://render.com
2. New Web Service
3. Connect GitHub repo
4. Build Command: `npm install`
5. Start Command: `npm start`

## 📚 Resources

- Ultraviolet: https://github.com/titaniumnetwork-dev/Ultraviolet
- Bare Server: https://github.com/tomphttp/bare-server-node
- Vercel Docs: https://vercel.com/docs

## 🛠️ Troubleshooting

**Issue**: "Service Worker registration failed"
- **Fix**: Make sure you're using HTTPS (Vercel provides this automatically)

**Issue**: "Bare server connection failed"
- **Fix**: Check Vercel logs, may need Railway/Render instead

**Issue**: Sites not loading
- **Fix**: Open browser console (F12) and check for errors

## 📄 License

MIT - Feel free to use and modify!

---

Made with 💜 by Da Boi
