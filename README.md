# Nishanth T — Portfolio

A dependency-free static portfolio, built in HTML, CSS and JavaScript. No npm install or build command required.

## Local preview
Open index.html in a browser, or run `node server.cjs` in this folder, then visit http://127.0.0.1:4321. Stop the server with Ctrl+C.

## Content editing
- `index.html`: homepage, education, skills, internships, activities, contact.
- `projects.html`: full project collection. Change project details in both HTML files.
- `certificates.html`: 27 actual public-safe certificate images, with search, filtering and enlarged previews. Add new cards directly in certificates.html.
- `resume.html`: The updated public resume is at `assets/resume/Nishanth_T_Resume.pdf`. Home and resume page buttons download it directly.
- `css/style.css`: colors and responsive layout; `css/animations.css`: motion.
- `js/theme.js` and `js/main.js`: theme, menu, scroll effects.
- Student Expense repository URL currently leads to the repository listing because its exact slug could not be reconfirmed. Update both project cards when known. Check all external links before publishing.
- The resume excludes the personal contact line; certificate images have private ID/QR fields masked. Review all public assets before publishing. Review/redact public documents and consider what personal information is appropriate to publish before uploading.

## Deploy (only after reviewing content)
Create a public repository `Nishanth31net.github.io` in your GitHub account if it does not exist. In this folder run `git init`, `git add .`, `git commit -m "Build static portfolio"`, `git branch -M main`, `git remote add origin https://github.com/Nishanth31net/Nishanth31net.github.io.git`, `git push -u origin main`. In GitHub repository Settings > Pages choose Deploy from a branch, main, /(root), Save. If a repository already exists, inspect it before pushing; do not overwrite it. Site URL: https://nishanth31net.github.io/.
