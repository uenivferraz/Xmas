# UENI December Calendar

A static calendar for the UENI campaign **31 Days of Small Business Marketing**. Open `index.html` in a browser to preview. The site uses plain HTML, CSS, and JavaScript. It needs no package installation, build command, backend, account, or spreadsheet credentials.

## Publish on GitHub Pages

1. Unzip the download. Upload the files inside the archive to the root of a GitHub repository, including `index.html` and `.nojekyll`.
2. Open the repository's **Settings**, then **Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**. Choose the branch containing the files, usually `main`, select **/ (root)** and save.
4. Open the URL shown in **Settings → Pages** when the deployment is ready.

For another static host, upload the same files and point the host at the folder containing `index.html`. All asset paths are relative, so the site also works under a repository name in the URL.

## Update gift content

`gifts.js` contains the calendar entries from the [December Calendar spreadsheet](https://docs.google.com/spreadsheets/d/1NQrivKStgQeerH80KVTjbuLFox4IVm_NRYjYTRT3elc/edit?gid=1921868965#gid=1921868965). Edit the corresponding entry and deploy the files again. The running site does not read the spreadsheet. It stores opened dates in the visitor's browser. Changing browsers or hosting domains starts a separate history.

Created by Vitor Ferraz  
v.ferraz@ueni.com
