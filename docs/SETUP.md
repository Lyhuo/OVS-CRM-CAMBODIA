# Setup: Firebase and GitHub

## 1. Firebase console (one time)

Project: `ovs-crm-cambodia-de299`.

1. **Authentication > Sign-in method**: turn on **Email/Password**.
2. **Authentication > Settings > Authorized domains**: add `YOUR-GITHUB-USERNAME.github.io`.
3. **Firestore Database**: create the database if it does not exist yet.
4. **Firestore Database > Rules**: replace everything with `firebase/firestore.rules` and press **Publish**.
5. **Create the first admin.** Firestore Database > **Start collection**:
   - Collection ID: `members`
   - Document ID: `kkon00644@gmail.com`
   - Field `role` (string): `admin`
6. **Add a normal user** (inside `members` > Add document):
   - Document ID: `lyhuo.c@kubota.com`
   - Field `role` (string): `viewer`

Use lowercase emails with no spaces.

Optional: in Google Cloud Console > APIs & Services > Credentials, restrict the browser API key to `https://YOUR-GITHUB-USERNAME.github.io/*`.

## 2. GitHub

1. Create a repository, for example `ovs-crm`.
2. Upload everything in this folder to the repository root, including the hidden `.github` folder and `.nojekyll` (use GitHub Desktop, `git push`, or drag the folder into the web uploader).
3. **Settings > Pages > Build and deployment > Source**: choose **GitHub Actions**.
4. Open the **Actions** tab and wait for "Deploy to GitHub Pages" to finish (about one minute).
5. The site is at `https://YOUR-GITHUB-USERNAME.github.io/ovs-crm/`.

Without GitHub Actions: choose Source = Deploy from a branch, Branch = `main`, Folder = `/ (root)`.

## 3. First use

1. Open the site, press **Create account**, and use the admin email from step 5.
2. Open the verification email, click the link, then press **I have verified**.
3. You are an **Admin**. On each page press **Upload** and load your Excel files. They are saved to Firestore and every user sees them.
4. The normal user repeats step 1 and 2 with their own email and can then view, search, filter and export.
5. Add more people later under **Manage users** (bottom of the menu).

## Command line option for the rules

```
npm install -g firebase-tools
firebase login
firebase deploy --only firestore:rules
```
