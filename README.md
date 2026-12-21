# Afu Yongabi – Portfolio

My portfolio site, built with React and Vite. Live at https://yongabi.ca.

## Run it locally

```
npm install
npm start
```

## Update the content

- Projects: `src/data/projects.js` (add a screenshot to `public/images/`)
- Experience and education: `src/data/experience.js`
- Skills: `src/components/Skills.jsx`

## Put it online (cPanel)

1. Run `npm run build`. This creates a `dist` folder.
2. In cPanel File Manager, open `public_html` (the folder for yongabi.ca).
3. Upload everything inside `dist`, not the `dist` folder itself.

Class projects live on the subdomain https://projects.yongabi.ca, one folder per project (for example `club-ticker` and `ymdb`).
