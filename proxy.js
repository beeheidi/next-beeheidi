import createMiddleware from "next-intl/middleware";
import { NextResponse } from "next/server";
import { locales, defaultLocale } from "./i18n";

// Mapping des pages traduites (anglais -> français)
const pageMappings = {
  "who-is-heidi": "qui-est-heidi",
  "terms-and-conditions": "cgv",
  "legal-notice": "mentions-legales",
  "sitemap": "plan-du-site",
};

const intlMiddleware = createMiddleware({
  locales,
  defaultLocale,
  localePrefix: "always", // Toujours afficher le préfixe de langue dans l'URL
});

const proxy = (request) => {
  const { pathname } = request.nextUrl;

  // Activité arrêtée : toutes les pages renvoient vers /merci.
  // Pour réafficher le site complet, supprimer ce bloc.
  const locale = pathname.match(/^\/(fr|en)(\/|$)/)?.[1];
  if (locale) {
    if (pathname === `/${locale}/merci`) return intlMiddleware(request);
    // 307 : redirection temporaire, les anciennes adresses restent réutilisables
    return NextResponse.redirect(new URL(`/${locale}/merci`, request.url), 307);
  }
  // Sans préfixe de langue, next-intl l'ajoute, puis le bloc ci-dessus s'applique

  // Vérifier si c'est une URL traduite en anglais
  for (const [enSlug, frSlug] of Object.entries(pageMappings)) {
    if (pathname === `/en/${enSlug}`) {
      // Réécrire vers la route française
      const url = request.nextUrl.clone();
      url.pathname = `/en/${frSlug}`;
      return NextResponse.rewrite(url);
    }
  }

  // Sinon, utiliser le middleware next-intl normal
  return intlMiddleware(request);
};

export default proxy;
export { proxy };

export const config = {
  // Matcher pour toutes les routes sauf les fichiers statiques, les API routes et le studio
  matcher: ["/((?!api|_next|_vercel|studio|.*\\..*).*)"],
};
