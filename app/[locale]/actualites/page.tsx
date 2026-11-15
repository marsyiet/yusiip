import Footer from "@/components/custom/footer";
import MinWidthWrapper from "@/components/custom/min-width-wrapper";
import Navbar from "@/components/custom/navbar";
import Pagination from "@/components/custom/pagination";
import RowList, { type RowItem } from "@/components/custom/row-list";
import { Separator } from "@/components/ui/separator";
import {
  articleExcerpt,
  getArticles,
  getSubTheme,
  getThematic,
  getThematics,
  mediaUrl,
} from "@/lib/strapi";
import { getLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";

const PAGE_SIZE = 20;

type Props = {
  searchParams: Promise<{
    thematique?: string;
    "sous-theme"?: string;
    nomination?: string;
    q?: string;
    page?: string;
  }>;
};

export default async function ActualitesPage({ searchParams }: Props) {
  const {
    thematique,
    "sous-theme": sousTheme,
    nomination,
    q,
    page: pageParam,
  } = await searchParams;
  const locale = await getLocale();
  const t = await getTranslations("Actualites");
  const page = Math.max(1, Number.parseInt(pageParam ?? "1", 10) || 1);
  const query = q?.trim() ?? "";

  const { data: thematics } = await getThematics({
    locale,
    populate: ["sub_themes"],
  });

  let title = t("all");
  const filters: Record<string, string | boolean> = {};
  const params: Record<string, string> = {};

  try {
    if (thematique) {
      const { data } = await getThematic(thematique, { locale });
      title = t("newsIn", { name: data.title });
      filters["sub_theme.thematic.documentId"] = thematique;
      params.thematique = thematique;
    } else if (sousTheme) {
      const { data } = await getSubTheme(sousTheme, { locale });
      title = t("newsIn", { name: data.title });
      filters["sub_theme.documentId"] = sousTheme;
      params["sous-theme"] = sousTheme;
    } else if (nomination === "true") {
      title = t("nominations");
      filters["nomination"] = true;
      params.nomination = "true";
    }
  } catch {
    notFound();
  }

  if (query) {
    title = t("searchResults", { query });
    params.q = query;
  }

  const { data: articles, meta } = await getArticles({
    locale,
    filters,
    search: query || undefined,
    sort: ["publishedAt:desc"],
    page,
    pageSize: PAGE_SIZE,
    extra: {
      "populate[cover]": "true",
      "populate[sub_theme][populate][thematic]": "true",
      "populate[blocks][on][shared.rich-text][populate]": "*",
    },
  });

  const items: RowItem[] = articles.map((a) => ({
    id: a.documentId,
    title: a.title,
    image: mediaUrl(a.cover?.url) ?? "/images/une-vue-de-yaounde.jpg",
    href: `/article/${a.slug}`,
    thematic: a.sub_theme?.thematic?.title,
    subTheme: a.sub_theme?.title,
    excerpt: articleExcerpt(a),
  }));

  return (
    <main className="relative">
      <Navbar thematics={thematics} />

      <MinWidthWrapper className="grid grid-cols-1 lg:grid-cols-14 gap-10 bg-background py-12">
        <div className="lg:col-span-10 flex flex-col gap-2">
          <Separator className="data-[orientation=horizontal]:h-0.5 bg-primary" />
          <h3 className="pb-5">{title}</h3>

          {items.length === 0 ? (
            <p className="py-10 text-muted-foreground">
              {query ? t("noResults", { query }) : t("empty")}
            </p>
          ) : (
            <>
              <RowList items={items} />
              <Pagination
                page={page}
                pageCount={meta.pagination.pageCount}
                basePath="/actualites"
                params={params}
              />
            </>
          )}
        </div>

        <aside className="lg:col-span-4 bg-muted" />
      </MinWidthWrapper>

      <Footer />
    </main>
  );
}