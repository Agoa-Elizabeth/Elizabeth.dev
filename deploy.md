# Deployment Instructions

## For Render.com

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Deploy on Render:**
   - Go to [render.com](https://render.com)
   - Click "New" → "Static Site"
   - Connect your GitHub repository
   - Render will automatically detect the `render.yaml` file
   - Your site will be deployed automatically

## For Netlify

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Deploy:**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `dist` folder to deploy
   - Or connect your GitHub repository for automatic deployments

## For Vercel

1. **Deploy:**
   ```bash
   npx vercel
   ```
   - Follow the prompts
   - Your site will be deployed automatically

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Environment Variables

If you need to add environment variables:
1. Create a `.env` file in the root directory
2. Add your variables with `VITE_` prefix:
   ```
   VITE_API_URL=https://your-api.com
   ```
3. Use in your code: `import.meta.env.VITE_API_URL`

## Custom Domain

After deployment, you can add a custom domain in your hosting platform's dashboard.