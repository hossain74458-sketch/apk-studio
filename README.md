# APK Studio (Netlify + GitHub Actions)

1. GitHub-e ekta **public** repo banao (jemon apk-studio). Ei folder-er sob file oi repo-r `main` branch-e upload koro
   (`.github/workflows/build.yml` file-ta thik path-e thaka chai).
2. Repo-te branch dropdown-e `uploads` likhe notun **branch** banao.
3. GitHub -> Settings -> Developer settings -> Fine-grained tokens: sudhu ei repo-r jonno token, Permissions: **Contents: Read and write**, **Actions: Read and write**.
4. Netlify -> Add new site -> Import from Git -> ei repo. Settings agei netlify.toml-e deya ache.
5. Netlify -> Site configuration -> Environment variables:
   - `GH_TOKEN` = oi token
   - `GH_REPO`  = `username/repo-name`
   - `SITE_PASSWORD` = (optional) password, jate sobai use korte na pare
   - `APPETIZE_TOKEN` = (optional) Appetize API key; na dile page-er upore key box-e dilei hobe
6. Deploy shesh hole site-e giye ZIP upload koro.

Note: repo public hole upload kora ZIP ar APK public dekha jay. Max ZIP 4.5MB.
