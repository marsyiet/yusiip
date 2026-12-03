// strapi.ts
import type { BlocksContent } from "@strapi/blocks-react-renderer";

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL ?? "http://localhost:1337";
const STRAPI_TOKEN = process.env.NEXT_STRAPI_API_TOKEN;

// Base des fichiers (uploads), sans le suffixe /api
export const MEDIA_URL = STRAPI_URL.replace(/\/api\/?$/, "");

export const mediaUrl = (url?: string | null) =>
  url ? (url.startsWith("http") ? url : `${MEDIA_URL}${url}`) : null;

export interface StrapiBase {
  id: number;
  documentId: string;
  locale: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
}

export interface StrapiMedia {
  id: number;
  url: string;
  name?: string;
  mime?: string;
  ext?: string | null;
  size?: number;
  alternativeText: string | null;
  width: number | null;
  height: number | null;
}

export interface Thematic extends StrapiBase {
  title: string;
  sub_themes?: SubTheme[];
  problems?: Problem[];
}

export interface SubTheme extends StrapiBase {
  title: string;
  thematic?: Thematic;
}

export interface Problem extends StrapiBase {
  title: string;
  legend: string | null;
  content: BlocksContent | null;
  images?: StrapiMedia[] | null;
  thematic?: Thematic;
}

export interface Author extends StrapiBase {
  name: string;
  email?: string | null;
  avatar?: StrapiMedia | null;
}

export type RichTextBlock = { __component: "shared.rich-text"; id: number; body: string };

export type ArticleBlock =
  | RichTextBlock
  | { __component: "shared.quote"; id: number; title?: string | null; body: string }
  | { __component: "shared.media"; id: number; file?: StrapiMedia | null }
  | { __component: "shared.slider"; id: number; files?: StrapiMedia[] | null };

export interface Article extends StrapiBase {
  title: string;
  slug: string;
  une: boolean;
  first: boolean;
  nomination: boolean;
  interview: boolean;
  legend: string | null;
  cover: StrapiMedia | null;
  sub_theme?: SubTheme;
  author?: Author | null;
  blocks?: ArticleBlock[];
}

export interface EditorialFeature extends StrapiBase {
  title: string;
  cover: StrapiMedia | null;
  description: BlocksContent | null;
  articles?: Article[];
}

export interface Magazine extends StrapiBase {
  title: string;
  slug: string;
  description: BlocksContent | null;
  cover: StrapiMedia | null;
  file?: StrapiMedia[] | null;
}

interface StrapiList<T> {
  data: T[];
  meta: {
    pagination: { page: number; pageSize: number; pageCount: number; total: number };
  };
}

interface StrapiOne<T> {
  data: T;
  meta: Record<string, unknown>;
}

interface Options {
  locale?: string;
  populate?: string | string[];
  page?: number;
  pageSize?: number;
  sort?: string | string[];
  filters?: Record<string, string | number | boolean>;
  // Recherche libre (articles) : titre, légende ou sous-thématique contenant le texte
  search?: string;
  // Paramètres bruts ajoutés tels quels (populate imbriqués, zones dynamiques)
  extra?: Record<string, string>;
}

function buildQuery({
  locale,
  populate,
  page,
  pageSize,
  sort,
  filters,
  search,
  extra,
}: Options = {}): string {
  const params = new URLSearchParams();
  if (locale) params.set("locale", locale);
  if (page) params.set("pagination[page]", String(page));
  if (pageSize) params.set("pagination[pageSize]", String(pageSize));
  if (sort) {
    const fields = Array.isArray(sort) ? sort : [sort];
    fields.forEach((f, i) => params.set(`sort[${i}]`, f));
  }
  if (filters) {
    Object.entries(filters).forEach(([key, value]) => {
      // "sub_theme.thematic.documentId" devient filters[sub_theme][thematic][documentId][$eq]
      const path = key.split(".").map((part) => `[${part}]`).join("");
      params.set(`filters${path}[$eq]`, String(value));
    });
  }
  if (search) {
    params.set("filters[$or][0][title][$containsi]", search);
    params.set("filters[$or][1][legend][$containsi]", search);
    params.set("filters[$or][2][sub_theme][title][$containsi]", search);
  }
  if (populate) {
    if (populate === "*") {
      params.set("populate", "*");
    } else {
      const fields = Array.isArray(populate) ? populate : [populate];
      fields.forEach((f, i) => params.set(`populate[${i}]`, f));
    }
  }
  if (extra) {
    Object.entries(extra).forEach(([key, value]) => params.set(key, value));
  }
  const qs = params.toString();
  return qs ? `?${qs}` : "";
}

async function fetchWithRetry(url: string, init: RequestInit, retries = 2) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await fetch(url, init);
    } catch (error) {
      if (attempt >= retries) throw error;
      await new Promise((r) => setTimeout(r, 300 * (attempt + 1)));
    }
  }
}

async function request<T>(path: string, options?: Options): Promise<T> {
  const url = `${STRAPI_URL}/${path}${buildQuery(options)}`;
  const res = await fetchWithRetry(url, {
    headers: {
      "Content-Type": "application/json",
      ...(STRAPI_TOKEN ? { Authorization: `Bearer ${STRAPI_TOKEN}` } : {}),
    },
    next: { revalidate: 60 },
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Strapi ${res.status} sur ${url} : ${body.slice(0, 300)}`);
  }
  return res.json() as Promise<T>;
}

// Thematics
export const getThematics = (options?: Options) =>
  request<StrapiList<Thematic>>("thematics", options);

export const getThematic = (documentId: string, options?: Options) =>
  request<StrapiOne<Thematic>>(`thematics/${documentId}`, options);

// Sub-themes
export const getSubThemes = (options?: Options) =>
  request<StrapiList<SubTheme>>("sub-themes", options);

export const getSubTheme = (documentId: string, options?: Options) =>
  request<StrapiOne<SubTheme>>(`sub-themes/${documentId}`, options);

// Problems
export const getProblems = (options?: Options) =>
  request<StrapiList<Problem>>("problems", options);

export const getProblem = (documentId: string, options?: Options) =>
  request<StrapiOne<Problem>>(`problems/${documentId}`, options);

// Problèmes les plus récents, avec images et thématique
export const getLatestProblems = (locale: string, pageSize = 5) =>
  getProblems({
    locale,
    sort: ["publishedAt:desc"],
    populate: ["images", "thematic"],
    pageSize,
  });

// Articles
export const getArticles = (options?: Options) =>
  request<StrapiList<Article>>("articles", options);

export const getArticle = (documentId: string, options?: Options) =>
  request<StrapiOne<Article>>(`articles/${documentId}`, options);

// Articles "à la une" : first en tête (le plus récent d'abord), puis les autres par date
export const getUneArticles = (locale: string) =>
  getArticles({
    locale,
    filters: { une: true },
    sort: ["first:desc", "publishedAt:desc"],
    populate: ["cover", "sub_theme.thematic"],
    pageSize: 15,
  });

// Articles marqués "nomination" (nominations et distinctions), les plus récents d'abord
export const getNominationArticles = (locale: string, pageSize = 6) =>
  getArticles({
    locale,
    filters: { nomination: true },
    sort: ["publishedAt:desc"],
    populate: ["cover", "sub_theme.thematic"],
    pageSize,
  });

// Articles d'une thématique (via leur sous-thématique), les plus récents d'abord
export const getThematicArticles = (
  locale: string,
  thematicDocumentId: string,
  pageSize = 4
) =>
  getArticles({
    locale,
    filters: { "sub_theme.thematic.documentId": thematicDocumentId },
    sort: ["publishedAt:desc"],
    populate: ["cover", "sub_theme.thematic"],
    pageSize,
  });

// Un article complet par son slug (cover, sous-thématique, auteur, blocs)
export const getArticleBySlug = async (locale: string, slug: string) => {
  const { data } = await getArticles({
    locale,
    filters: { slug },
    pageSize: 1,
    extra: {
      "populate[cover]": "true",
      "populate[sub_theme][populate][thematic]": "true",
      "populate[author][populate][avatar]": "true",
      "populate[blocks][on][shared.rich-text][populate]": "*",
      "populate[blocks][on][shared.quote][populate]": "*",
      "populate[blocks][on][shared.media][populate][0]": "file",
      "populate[blocks][on][shared.slider][populate][0]": "files",
    },
  });
  return data[0] ?? null;
};

// Dossiers de la rédaction
export const getEditorialFeatures = (options?: Options) =>
  request<StrapiList<EditorialFeature>>("editorial-features", options);

export const getEditorialFeature = (documentId: string, options?: Options) =>
  request<StrapiOne<EditorialFeature>>(`editorial-features/${documentId}`, options);

// Articles d'un dossier, les plus récents d'abord (avec le texte pour l'extrait)
export const getFeatureArticles = (
  locale: string,
  featureDocumentId: string,
  pageSize = 100
) =>
  getArticles({
    locale,
    filters: { "editorial_feature.documentId": featureDocumentId },
    sort: ["publishedAt:desc"],
    pageSize,
    extra: {
      "populate[cover]": "true",
      "populate[sub_theme][populate][thematic]": "true",
      "populate[blocks][on][shared.rich-text][populate]": "*",
    },
  });

// Magazines
export const getMagazines = (options?: Options) =>
  request<StrapiList<Magazine>>("magazines", options);

// Un magazine par son slug (cover et fichiers à télécharger)
export const getMagazineBySlug = async (locale: string, slug: string) => {
  const { data } = await getMagazines({
    locale,
    filters: { slug },
    populate: ["cover", "file"],
    pageSize: 1,
  });
  return data[0] ?? null;
};

// Extrait texte d'un article : premier bloc rich-text, Markdown retiré
export const articleExcerpt = (article: Article, maxLength = 300) => {
  const block = article.blocks?.find(
    (b): b is RichTextBlock => b.__component === "shared.rich-text"
  );
  if (!block) return "";

  const text = block.body
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^\s*>\s?/gm, "")
    .replace(/^\s*([-*+]|\d+\.)\s+/gm, "")
    .replace(/[*_`~]/g, "")
    .replace(/\s+/g, " ")
    .trim();

  return text.length > maxLength ? `${text.slice(0, maxLength).trimEnd()}…` : text;
};

// Texte brut d'un champ Blocks de Strapi (JSON)
const collectText = (nodes: unknown): string => {
  if (!Array.isArray(nodes)) return "";
  return nodes
    .map((node) => {
      const n = node as { type?: string; text?: string; children?: unknown };
      if (typeof n.text === "string") return n.text;
      const inner = collectText(n.children);
      return n.type === "link" ? inner : `${inner} `;
    })
    .join("");
};

// Extrait d'un champ Blocks (contenu d'un problème, description d'un dossier ou d'un magazine)
export const blocksExcerpt = (content: BlocksContent | null, maxLength = 220) => {
  if (!content) return "";
  const text = collectText(content).replace(/\s+/g, " ").trim();
  return text.length > maxLength ? `${text.slice(0, maxLength).trimEnd()}…` : text;
};