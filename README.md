# Build Path

My learning app for AI, coding and starting a business. It's a website that installs like an app on my phone.

## Put it online with GitHub Pages (about 15 minutes, free)

You need a GitHub account. You must be 13 or older, so set it up with a parent and turn on two-factor authentication.

1. Unzip **build-path.zip** on the computer. You should see `index.html`, `manifest.webmanifest`, `sw.js`, five `units-*.js` files and an `icons` folder.
2. On github.com, click **+** (top right), then **New repository**.
3. Name it `build-path`. Choose **Public**, since free GitHub Pages needs a public repo. Click **Create repository**.
4. On the new repo page, click **uploading an existing file**.
5. Drag **everything inside** the unzipped folder onto the page, including the `icons` folder. Don't drag the folder itself. Then click **Commit changes**.
6. Go to the repo's **Settings**, then **Pages** (left side).
7. Under **Build and deployment**, set Source to **Deploy from a branch**. Set Branch to **main** and folder to **/ (root)**, then click **Save**.
8. Wait 1 to 2 minutes and refresh. GitHub shows your link: `https://YOUR-USERNAME.github.io/build-path/`

## Install it on your Android phone

1. Open the link in **Chrome** on your phone.
2. Tap the **⋮** menu, then **Install app** (some phones call it **Add to Home screen**, then **Install**).
3. Build Path now has its own icon. It opens full screen, like a normal app, and works offline.

The app also has an **Install app** button on its Progress tab when Chrome allows it.

## Your progress

Progress is saved **on your phone**, inside the app. To keep it safe:

- Open **Progress**, then **Back up**, every week or so. Save the file to Google Drive.
- On a new phone, install the app and use **Restore** with that file.
- Clearing Chrome's data or uninstalling the app erases progress, so back up first.

## Changing the app

You'll learn how in Year 1 (Git) and Year 2 (hosting). The short version:

1. Edit the files, or add a new `units-6.js` with more lessons and a `<script src="units-6.js"></script>` line in `index.html` after units-5.
2. In `sw.js`, change `VERSION = "buildpath-1"` to `"buildpath-2"` (a new number each time). This tells phones to download the update.
3. Upload the changed files to the repo again. The site updates in a minute or two. Close and reopen the app to see the changes.
