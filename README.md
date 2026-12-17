# Gaurav Budha Magar — Portfolio

A small personal site made with plain HTML, CSS, and JavaScript. It has no build step or external dependencies, so it can be opened locally or hosted as a static site.

## Run it

Open `index.html` in a browser. The site also works when opened directly from your computer with the `file://` address.

## Edit the content

- **Name and introduction:** edit the brand name and hero copy in `index.html`.
- **Currently studying:** update the currently block and learning groups with what is true for you now.
- **Projects:** replace the starter project cards. Each card should explain what it does, what you learned, the technologies used, and link to a real demo or GitHub repository. HTML comments mark the placeholder cards.
- **Notes:** replace the sample learning log entries with dated notes. Update each `<time datetime="...">` value to match its date.
- **Contact links:** change the email, GitHub profile, or LinkedIn address in the contact section.
- **Page preview and search details:** update the `<title>`, meta description, and Open Graph text in the `<head>` when the site or its focus changes.
- **Colours and spacing:** adjust the custom properties at the top of `css/style.css`.
- **Favicon:** the small inline SVG is in the `<link rel="icon">` element in `index.html`. Replace its SVG data or point it to an image file in `assets/`.
- **Interactions:** `js/main.js` contains the mobile menu, hero typing line, and automatic footer year. It is commented so you can change each part independently.

## Deploy to GitHub Pages

1. Sign in to GitHub and create a new repository, for example `gauravmagar.github.io` for a personal site or another repository name for a project site.
2. Add `index.html`, `css/`, `js/`, and this README to the repository, keeping the folder structure intact. You can upload the files in the browser or use Git if you have it installed.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and the `/ (root)` folder, then save.
6. Wait for GitHub Pages to publish, then open the site URL shown in the Pages settings. For a project repository, the URL usually includes the repository name.
7. After future edits, commit or upload the changed files to the selected branch. Pages will publish the updates automatically.

## Deploy with Netlify

1. Sign in to Netlify and choose **Add new site → Deploy manually**.
2. Drag the folder containing `index.html`, `css/`, and `js/` into the upload area. Keep the folder structure intact.
3. Netlify will publish the site and show you its URL. You can change the site name in the site settings.
4. To publish changes, drag the updated site folder into the site's deploy area again. Connecting a GitHub repository later can automate this step.
