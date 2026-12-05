# Apnajoda Web

The website at apnajoda.com: Home, Desktop, Plans, Safety, Download, Help, and the legal pages.

- The app itself is served at apnajoda.com/app. Its code is in the apnajod repo.
- The API stays at apnajoda.com/api (backend in the apnajod repo).

## Build

```
pnpm install
pnpm dev        # preview at http://localhost:3000
pnpm build      # static site in out/
```

## Publish

The site is static. Copy `out/` to the web root and leave the app's folder (`app/`) alone:

```
rsync -a --delete --exclude 'app/' out/ "$WEB_ROOT"/
```

The app itself is published by `scripts/ops/deploy.sh` in the apnajod repo, into `$WEB_ROOT/app`.

## Routing (server, to set up)

- `/` and the pages: the web root.
- `/app/`: the app's files, with `/app/index.html` as the fallback for app routes.
- `/api/`: the backend, as before.

## Notes

- The legal pages (`privacy.html`, `terms.html`, `refund.html`, `shipping.html`, `pricing.html`, `contact.html`, `deleteuser/`) are copies of the app's `frontend/public` files. Keep the two copies in sync when you change one.
- `public/sw.js` retires the old service worker that the app used at the root. The app now has its own worker under `/app/`. Keep this file.
- The home page forwards old links (`?invite=`, `?post=`, `?chat=`, and similar) to `/app/` with the same query.
