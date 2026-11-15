import { getRequestConfig } from 'next-intl/server';
import { routing } from './routing';

export default getRequestConfig(async ({ requestLocale }) => {
  // Récupère la locale demandée de manière asynchrone (recommandé avec next-intl v3+)
  let locale = await requestLocale;

  // S'assure que la locale est valide, sinon utilise la locale par défaut
  if (!locale || !routing.locales.includes(locale as any)) {
    locale = routing.defaultLocale;
  }

  return {
    locale,
    // Ajuste le chemin relatif selon l'emplacement de ton fichier request.ts 
    // (par exemple '../messages/' si request.ts est dans le dossier src/i18n ou i18n)
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});