# SEO Tasks — thewealthywalk.com

## 🔴 Critique
- [x] C1. Redirection 301 `www → apex` (middleware Express, testé : Hostinger/Cloudflare passent le Host)
- [x] C2. Normalisation trailing slash (`/about/` → 301 `/about`) — vérifié local
- [x] C3. Titre d'accueil raccourci : 56 car. ("AI, Creative, Web & Data Services | The Wealthy Walk")
- [x] C4. hreflang complet : `en` + `fr` (`?lang=`) + `x-default`, canonical auto-référent — sur TOUTES les pages (avant : canonical pointait vers le mauvais domaine `thealthywalk.com`)
- [x] C5. Anciennes URLs WordPress (`/wp-*`, `/feed`, `/category/*`, `/tag/*`, `/xmlrpc.php`…) → 301 vers `/`

## 🟡 Important
- [x] I1. `og:image` 1200×630 + `twitter:card=summary_large_image` (`/og-image.png`, design dark du site)
- [ ] I2. Google Search Console : vérifier le domaine + soumettre le sitemap — **nécessite login Google (à faire par toi)**
- [ ] I3. Bing Webmaster Tools (import depuis Search Console) — **à faire après I2**
- [x] I4. Analytics : chargeur GA4 + Consent Mode v2 + bandeau consentement — **actif dès que `GA_ID` est défini dans les env vars Hostinger**
- [x] I5. JSON-LD différencié par page (WebSite/Organization, AboutPage, CollectionPage+ItemList, ContactPage, Blog, BlogPosting, FAQPage, WebPage) + BreadcrumbList partout
- [x] I6. Fil d'Ariane visible + `BreadcrumbList` (avant : absent)
- [x] I7. Polices Inter auto-hébergées (`public/fonts/*.woff2` + `fonts.css`) — plus de dépendance Google Fonts

## 🟢 Contenu
- [x] C-1. Section **Blog** : `/blog` + `/blog/:slug`, vues, nav header + footer
- [x] C-2. **3 articles** publiés (FR + EN) : IA (2026-11-12), vidéo courte (2026-11-26), sites qui convertissent (2026-12-01)
- [x] C-3. Section "From the blog" sur l'accueil (maillage interne)
- [x] C-4. **FAQ** (4 questions FR/EN) sur /services + schema `FAQPage`
- [x] C-5. Sitemap enrichi : 10 URL + `xhtml:link` hreflang (3/URL) + `lastmod`
- [ ] C-6. Vérifier l'indexation : `site:thewealthywalk.com` — **à faire dans Search Console après I2**

## ⚪ Non pertinents (écartés)
- meta keywords (inutile), liens frauduleux (pénalité Google)

## 🔧 Bugs corrigés au passage
- Canonical/og:url/hreflang pointaient vers `thealthywalk.com` (domaine erroné sans "w") → corrigé partout + emails `hello@thewealthywalk.com`
- Aucun `og:image` → aucun aperçu de partage
