# 🚀 GitHub Pages Deployment Guide

This guide will help you deploy your Todo List application to GitHub Pages for free hosting.

## 📋 Prerequisites

- GitHub account
- Git installed on your computer
- Node.js and npm installed

## 🔧 Step-by-Step Deployment

### 1. Create a GitHub Repository

1. Go to [GitHub.com](https://github.com) and sign in
2. Click the "+" icon in the top right corner
3. Select "New repository"
4. Name it `todo-list` (or any name you prefer)
5. Make it **Public** (required for free GitHub Pages)
6. **Don't** initialize with README, .gitignore, or license (we already have files)
7. Click "Create repository"

### 2. Initialize Git and Push to GitHub

Open your terminal in the project directory and run these commands:

```bash
# Initialize git repository
git init

# Add all files to git
git add .

# Create initial commit
git commit -m "Initial commit: Todo List with Bootstrap and React Icons"

# Add your GitHub repository as remote origin
# Replace 'yourusername' with your actual GitHub username
git remote add origin https://github.com/yourusername/todo-list.git

# Push to GitHub
git push -u origin main
```

### 3. Deploy to GitHub Pages

After pushing your code to GitHub, run the deployment command:

```bash
npm run deploy
```

This will:
- Build your project for production
- Create a `gh-pages` branch
- Deploy your app to GitHub Pages

### 4. Enable GitHub Pages

1. Go to your repository on GitHub
2. Click on "Settings" tab
3. Scroll down to "Pages" section
4. Under "Source", select "Deploy from a branch"
5. Select "gh-pages" branch and "/ (root)" folder
6. Click "Save"

### 5. Access Your Live App

Your app will be available at:
```
https://yourusername.github.io/todo-list
```

## 🔄 Updating Your Deployment

Whenever you make changes to your code:

1. **Commit your changes:**
   ```bash
   git add .
   git commit -m "Your update message"
   git push origin main
   ```

2. **Redeploy:**
   ```bash
   npm run deploy
   ```

## 🛠️ Troubleshooting

### Common Issues:

1. **404 Error on GitHub Pages:**
   - Make sure the repository is **public**
   - Check that GitHub Pages is enabled in repository settings
   - Verify the base URL in `vite.config.js` matches your repository name

2. **Build Errors:**
   - Run `npm run build` locally to check for build issues
   - Ensure all dependencies are installed: `npm install`

3. **Theme Not Working:**
   - The theme system should work automatically
   - Check browser console for any JavaScript errors

### Custom Domain (Optional):

If you want to use a custom domain:

1. Add a `CNAME` file to the `public` folder with your domain
2. Configure your domain's DNS to point to GitHub Pages
3. Update the `homepage` field in `package.json`

## 📱 Features of Your Deployed App

Your deployed todo list includes:

- ✅ **Responsive Design** - Works on all devices
- 🌙 **Dark/Light Theme** - Toggle between themes
- 📝 **Full Todo Management** - Add, edit, delete, complete tasks
- 🔍 **Search & Filter** - Find tasks quickly
- 💾 **Local Storage** - Data persists in browser
- 🎨 **Modern UI** - Bootstrap components with React Icons
- ⚡ **Fast Performance** - Optimized React build

## 🎉 Success!

Once deployed, you can:
- Share your todo list with others
- Access it from any device
- Use it as a portfolio project
- Continue developing and redeploying updates

Your todo list is now live on the internet! 🚀
