# Quick Deployment Guide to Vercel

## 🚀 Fastest Way: Vercel CLI

### Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

### Step 2: Navigate to Project
```bash
cd "E:\phishing form"
```

### Step 3: Deploy
```bash
vercel
```

Follow the prompts:
- Set up and deploy? **Yes**
- Which scope? Choose your account
- Link to existing project? **No** (for first time)
- Project name? (Press Enter for default or type a name)
- Directory? (Press Enter for current directory)

### Step 4: Deploy to Production
```bash
vercel --prod
```

## 🌐 Alternative: Vercel Dashboard

1. Go to https://vercel.com
2. Sign in with GitHub/GitLab/Bitbucket
3. Click **"Add New..."** → **"Project"**
4. Drag and drop the `phishing form` folder
   OR
   Import from Git (if you pushed to GitHub)
5. Click **"Deploy"**

## 📍 Your Form URLs

After deployment, access your form at:

**Google Forms-style URL:**
```
https://your-project.vercel.app/forms/d/e/1FAIpQLSdEXAMPLE123456789/viewform
```

**Root URL (if you want to add index.html at root):**
```
https://your-project.vercel.app/
```

## 🔧 Troubleshooting

### If deployment fails:
1. Make sure all files are in the project directory
2. Check that `vercel.json` is in the root
3. Verify the `forms/d/e/[formId]/` directory structure exists

### To update after changes:
```bash
vercel --prod
```

## 📝 Next Steps

1. **Custom Domain**: Add your domain in Vercel project settings
2. **Environment Variables**: Add any API keys in Vercel dashboard
3. **Backend Integration**: Update `script.js` to send form data to your API
