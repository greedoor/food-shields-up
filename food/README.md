# SHIELDS UP Registration Form

A Google Forms-style registration form for the SHIELDS UP hackathon.

## 🚀 Deploy to Vercel

### Option 1: Deploy via Vercel CLI (Recommended)

1. **Install Vercel CLI** (if not already installed):
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy the project**:
   ```bash
   cd "E:\phishing form"
   vercel
   ```

4. **Deploy to production**:
   ```bash
   vercel --prod
   ```

### Option 2: Deploy via GitHub

1. **Create a GitHub repository**:
   - Go to GitHub and create a new repository
   - Push your code to GitHub

2. **Connect to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Sign in with your GitHub account
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will automatically detect the settings
   - Click "Deploy"

### Option 3: Deploy via Vercel Dashboard

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New..." → "Project"
3. Drag and drop the project folder or connect your Git repository
4. Vercel will auto-detect the settings
5. Click "Deploy"

## 📁 Project Structure

```
phishing form/
├── index.html              # Main form page
├── styles.css              # Stylesheet
├── script.js               # JavaScript functionality
├── forms/
│   └── d/
│       └── e/
│           └── 1FAIpQLSdEXAMPLE123456789/
│               ├── viewform.html
│               ├── styles.css
│               └── script.js
├── vercel.json             # Vercel configuration
├── package.json            # Project metadata
└── README.md               # This file
```

## 🔗 Access Your Form

After deployment, your form will be available at:

- Main URL: `https://your-project.vercel.app/forms/d/e/1FAIpQLSdEXAMPLE123456789/viewform`
- Alternative: `https://your-project.vercel.app/forms/d/e/1FAIpQLSdEXAMPLE123456789/`

## ⚙️ Configuration

### Change Form ID

To change the form ID, update the directory name in `forms/d/e/[YOUR_FORM_ID]/` and update the `vercel.json` rewrite rules if needed.

### Custom Domain

1. Go to your Vercel project settings
2. Navigate to "Domains"
3. Add your custom domain
4. Follow the DNS configuration instructions

## 📝 Notes

- The form uses Google Forms styling with a SHIELDS UP banner
- All form fields are required and validated
- Form data is currently logged to console (update `script.js` to send to your backend)
