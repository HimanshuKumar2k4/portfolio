# Himanshu Kumar: Portfolio

React + Vite + Tailwind CSS + Framer Motion. Static site, no backend.

## Run locally
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # outputs to dist/
    npm run preview    # test the production build

## Things to add
- public/assets/profile.jpg               your photo
- public/assets/Himanshu_Kumar_Resume.pdf your resume (exact name)
- src/data/content.js                     final-year project, research paper, certificates, links

## Deploy to Cloudflare Pages
1. Push to GitHub:
       git init
       git add .
       git commit -m "Initial portfolio"
       git branch -M main
       git remote add origin https://github.com/HimanshuKumar2k4/portfolio.git
       git push -u origin main
   (create an empty repo named "portfolio" on GitHub first)
2. Cloudflare dashboard > Workers & Pages > Create > Pages > Connect to Git > pick the repo.
3. Framework preset: Vite (or None). Build command: npm run build. Output directory: dist.
4. Environment variables: none needed. Click Save and Deploy.
5. Updates: every `git push` to main redeploys automatically.
