# Kindleform website

Static site served at [https://kindleform.com/](https://kindleform.com/).

| File | Purpose |
|------|---------|
| `index.html` | KindleForm marketing site |
| `privacy.html` | RapCap Privacy Policy (App Store Connect) |
| `support.html` | RapCap Support URL (App Store Connect) |

RapCap pages are standalone HTML at the site root. They cross-link in the footer (`privacy.html` ↔ `support.html`). Do not add tracking scripts or rewrite copy on those files.

**Public URLs for App Store Connect (after production deploy):**

- Privacy: https://kindleform.com/privacy.html
- Support: https://kindleform.com/support.html

## Deploy

Changes on `main` in [Kindle-Form/website](https://github.com/Kindle-Form/website) must be synced to the nginx host for `kindleform.com` (same directory as `index.html`). There is no GitHub Actions workflow in this repo yet; deploy is a manual `git pull` (or equivalent) on the server.

After deploy, verify both RapCap URLs return `200` in a browser with no sign-in.