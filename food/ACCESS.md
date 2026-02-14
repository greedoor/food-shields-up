# How to Access Your Form

## 🖥️ Local Access (XAMPP)

### Main Form URLs:

1. **Simple URL:**
   ```
   http://localhost/phishing-form/
   ```
   or
   ```
   http://localhost/phishing-form/index.html
   ```

2. **Google Forms-style URL:**
   ```
   http://localhost/forms/d/e/1FAIpQLSdEXAMPLE123456789/viewform
   ```
   or
   ```
   http://localhost/forms/d/e/1FAIpQLSdEXAMPLE123456789/
   ```

### Requirements:
- ✅ XAMPP must be running
- ✅ Apache service must be started
- ✅ Files must be in `C:\xampp\htdocs\`

---

## ☁️ Vercel (After Deployment)

### Step 1: Deploy to Vercel

```bash
cd "E:\phishing form"
vercel
vercel --prod
```

### Step 2: Access Your Form

After deployment, Vercel will give you a URL like:
```
https://your-project-name.vercel.app/
```

**Your form URLs will be:**

1. **Root URL:**
   ```
   https://your-project-name.vercel.app/
   ```

2. **Google Forms-style URL:**
   ```
   https://your-project-name.vercel.app/forms/d/e/1FAIpQLSdEXAMPLE123456789/viewform
   ```

### To Find Your Vercel URL:

1. Go to [vercel.com](https://vercel.com)
2. Sign in to your account
3. Click on your project
4. The URL is shown at the top of the project page

---

## 🔍 Quick Test

### Check if XAMPP is running:
1. Open XAMPP Control Panel
2. Make sure Apache shows "Running" (green)
3. If not, click "Start" next to Apache

### Test the URLs:
- Open your browser
- Type: `http://localhost/phishing-form/`
- You should see the SHIELDS UP form

---

## 📱 Share Your Form

### Local (for testing only):
- Only accessible on your computer
- URL: `http://localhost/phishing-form/`

### Vercel (public):
- Accessible from anywhere
- Share the Vercel URL with anyone
- Example: `https://your-project.vercel.app/forms/d/e/1FAIpQLSdEXAMPLE123456789/viewform`

---

## ❓ Troubleshooting

### "Page not found" or "404 Error":
- ✅ Check XAMPP Apache is running
- ✅ Verify files are in `C:\xampp\htdocs\phishing-form\`
- ✅ Try: `http://localhost/phishing-form/index.html`

### "Styles not loading":
- ✅ Check browser console (F12) for errors
- ✅ Verify `styles.css` is in the same directory
- ✅ Clear browser cache (Ctrl+F5)

### Vercel deployment issues:
- ✅ Check deployment logs in Vercel dashboard
- ✅ Verify `vercel.json` is in root directory
- ✅ Make sure all files are uploaded
