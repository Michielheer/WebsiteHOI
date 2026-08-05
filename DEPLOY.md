# Deployen naar houseofintelligence.tech

De repo is klaar voor **Webflow Cloud**. Webflow bouwt de site zelf uit deze
GitHub-branch; er hoeft niets handmatig geüpload te worden.

## Wat er al in zit

| Bestand | Rol |
| --- | --- |
| `webflow.json` | Vertelt Webflow Cloud dat dit een Astro-app is |
| `astro.config.mjs` | Cloudflare-adapter (de runtime van Webflow Cloud), mount-pad via `MOUNT_PATH` |
| `src/lib/url.ts` | Houdt logo- en favicon-paden kloppend als de app niet op de root staat |

De pagina is `prerender = true`: Webflow serveert kant-en-klare HTML vanaf de
edge in plaats van hem per bezoeker te renderen.

## Stappen in Webflow

1. **Webflow-dashboard → Webflow Cloud → Install GitHub app**, en geef toegang
   tot `Michielheer/WebsiteHOI`.
2. **Create new project** → kies deze repo.
3. **Environment aanmaken**:
   - Branch: `claude/website-hoi-kun-je-daar-6kio2w` (of `main` na het mergen)
   - Mount path: `/` als de site het hele domein wordt, anders bijv. `/app`
4. Kies je een ander mount-pad dan `/`, zet dan in die environment de variabele
   **`MOUNT_PATH`** op datzelfde pad (bijv. `/app`).
5. **Publish**. Elke volgende push naar die branch deployt automatisch.

Het domein `houseofintelligence.tech` koppel je in Webflow onder de
site-instellingen bij **Publishing → Custom domains**; de DNS-records die
Webflow daar toont, zet je bij je domeinregistrar.

## Zonder Webflow deployen

Werkt op elke statische host (Netlify, Vercel, Cloudflare Pages, of gewoon een
mapje op een webserver):

```sh
STATIC=1 npm run build   # levert een kale dist/ met HTML, CSS en JS
```

## Lokaal bekijken

```sh
npm install
npm run dev
```
