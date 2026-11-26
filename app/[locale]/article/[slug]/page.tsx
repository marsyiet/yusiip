// app/[locale]/article/[slug]/page.tsx
import Footer from "@/components/custom/footer";
import MinWidthWrapper from "@/components/custom/min-width-wrapper";
import Navbar from "@/components/custom/navbar";
import ThematicList from "@/components/custom/thematic-list";
import type { UneItem } from "@/components/custom/une";
import {
  getArticleBySlug,
  getArticles,
  getThematicArticles,
  getThematics,
  mediaUrl,
  type Article,
  type ArticleBlock,
} from "@/lib/strapi";
import { getLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import ReactMarkdown, { type Components } from "react-markdown";

type Props = {
  params: Promise<{ slug: string }>;
};

const toItem = (a: Article): UneItem => ({
  id: a.documentId,
  title: a.title,
  image: mediaUrl(a.cover?.url) ?? "/images/une-vue-de-yaounde.jpg",
  thematic: a.sub_theme?.thematic?.title ?? "",
  subTheme: a.sub_theme?.title ?? "",
  href: `/article/${a.slug}`,
  interview: a.interview ?? false,
});

const markdownComponents: Components = {
  p: ({ children }) => <p className="text-lg font-serif text-neutral-800 text-justify leading-8">{children}</p>,
  h2: ({ children }) => <h2 className="pt-4">{children}</h2>,
  h3: ({ children }) => <h3 className="pt-2">{children}</h3>,
  a: ({ href, children }) => (
    <a href={href} className="text-brand hover:underline">
      {children}
    </a>
  ),
  ul: ({ children }) => <ul className="list-disc space-y-2 pl-6 text-lg">{children}</ul>,
  ol: ({ children }) => <ol className="list-decimal space-y-2 pl-6 text-lg">{children}</ol>,
  blockquote: ({ children }) => (
    <blockquote className="border-l-4 border-primary pl-6 italic">{children}</blockquote>
  ),
  img: ({ src, alt }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={typeof src === "string" ? src : ""} alt={alt ?? ""} className="w-full" />
  ),
};

const renderBlock = (block: ArticleBlock) => {
  switch (block.__component) {
    case "shared.rich-text":
      return (
        <div key={`${block.__component}-${block.id}`} className="flex flex-col gap-5">
          <ReactMarkdown components={markdownComponents}>{block.body}</ReactMarkdown>
        </div>
      );

    case "shared.quote":
      return (
        <blockquote
          key={`${block.__component}-${block.id}`}
          className="border-l-4 border-primary bg-muted px-8 py-6"
        >
          <p className="text-xl italic leading-8">{block.body}</p>
          {block.title && (
            <footer className="mt-3 text-sm font-medium text-muted-foreground">
              {block.title}
            </footer>
          )}
        </blockquote>
      );

    case "shared.media": {
      const src = mediaUrl(block.file?.url);
      if (!src) return null;
      return (
        <img
          key={`${block.__component}-${block.id}`}
          src={src}
          alt={block.file?.alternativeText ?? ""}
          className="w-full object-cover"
        />
      );
    }

    case "shared.slider":
      return (
        <div
          key={`${block.__component}-${block.id}`}
          className="grid gap-4 sm:grid-cols-2"
        >
          {(block.files ?? []).map((file) => (
            <img
              key={file.id}
              src={mediaUrl(file.url) ?? ""}
              alt={file.alternativeText ?? ""}
              className="aspect-[4/3] w-full object-cover"
            />
          ))}
        </div>
      );

    default:
      return null;
  }
};

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const locale = await getLocale();
  const t = await getTranslations("Actualites");

  const [{ data: thematics }, article] = await Promise.all([
    getThematics({ locale, populate: ["sub_themes"] }),
    getArticleBySlug(locale, slug),
  ]);

  if (!article) notFound();

  const subTheme = article.sub_theme;
  const thematic = subTheme?.thematic;

  // On demande 5 articles et on retire l'article courant pour en garder 4
  const [subThemeArticles, thematicArticles] = await Promise.all([
    subTheme
      ? getArticles({
          locale,
          filters: { "sub_theme.documentId": subTheme.documentId },
          sort: ["publishedAt:desc"],
          populate: ["cover", "sub_theme.thematic"],
          pageSize: 5,
        }).then((r) => r.data)
      : Promise.resolve([] as Article[]),
    thematic
      ? getThematicArticles(locale, thematic.documentId, 5).then((r) => r.data)
      : Promise.resolve([] as Article[]),
  ]);

  const subThemeItems = subThemeArticles
    .filter((a) => a.documentId !== article.documentId)
    .slice(0, 4)
    .map(toItem);

  const thematicItems = thematicArticles
    .filter((a) => a.documentId !== article.documentId)
    .slice(0, 4)
    .map(toItem);

  const cover = mediaUrl(article.cover?.url);
  const avatar = mediaUrl(article.author?.avatar?.url);
  const date = new Date(article.publishedAt ?? article.createdAt).toLocaleDateString(
    locale,
    { day: "numeric", month: "long", year: "numeric" }
  );

  return (
    <main className="relative">
      <Navbar thematics={thematics} />

      <MinWidthWrapper className="grid grid-cols-1 lg:grid-cols-12 gap-10 bg-background py-12">
        <article className="lg:col-span-8 flex flex-col gap-8">
          {/* TAGS */}
          <div className="flex items-center gap-2">
            {article.sub_theme?.thematic?.title && (
              <span className="bg-black px-2 py-1 text-xs font-medium uppercase text-white">
                {article.sub_theme.thematic.title}
              </span>
            )}
            {article.sub_theme?.title && (
              <span className="text-sm text-muted-foreground">
                {article.sub_theme.title}
              </span>
            )}
          </div>

          {/* TITRE */}
          <h1>{article.title}</h1>

          {/* AUTEUR ET DATE */}
          <div className="flex items-center gap-3 border-y border-border py-4">
            {avatar && (
              <img
                src={avatar}
                alt={article.author?.name ?? ""}
                className="size-10 rounded-full object-cover"
              />
            )}
            <div className="flex flex-col text-sm">
              {article.author?.name && (
                <span className="font-medium">
                  {t("by")} <span className="text-brand">{article.author.name}</span>
                </span>
              )}
              <span className="text-muted-foreground">{date}</span>
            </div>
          </div>

          {/* IMAGE DE COUVERTURE */}
          {cover && (
            <figure className="flex flex-col gap-2">
              <img
                src={cover}
                alt={article.cover?.alternativeText ?? article.title}
                className="aspect-[16/9] w-full object-cover"
              />
              {article.legend && (
                <figcaption className="text-sm text-muted-foreground">
                  {article.legend}
                </figcaption>
              )}
            </figure>
          )}

          {/* CONTENU */}
          <div className="flex flex-col gap-8">
            {(article.blocks ?? []).map(renderBlock)}
          </div>
        </article>

        <aside className="lg:col-span-4 bg-muted" />
      </MinWidthWrapper>

      {/* A LIRE AUSSI : meme sous-thematique puis meme thematique */}
      <MinWidthWrapper className="flex flex-col gap-16 bg-background pb-16">
        {subTheme && (
          <ThematicList
            thematic={subTheme}
            items={subThemeItems}
            filterParam="sous-theme"
          />
        )}
        {thematic && (
          <ThematicList thematic={thematic} items={thematicItems} />
        )}
      </MinWidthWrapper>

      <Footer />
    </main>
  );
}