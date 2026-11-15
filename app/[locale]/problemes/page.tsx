import Footer from "@/components/custom/footer";
import MinWidthWrapper from "@/components/custom/min-width-wrapper";
import Navbar from "@/components/custom/navbar";
import Pagination from "@/components/custom/pagination";
import RowList, { type RowItem } from "@/components/custom/row-list";
import { Separator } from "@/components/ui/separator";
import {
  blocksExcerpt,
  getProblems,
  getThematics,
  mediaUrl,
} from "@/lib/strapi";
import { getLocale, getTranslations } from "next-intl/server";

const PAGE_SIZE = 20;

type Props = {
  searchParams: Promise<{ page?: string }>;
};

export default async function ProblemesPage({ searchParams }: Props) {
  const { page: pageParam } = await searchParams;
  const locale = await getLocale();
  const t = await getTranslations("Problemes");
  const page = Math.max(1, Number.parseInt(pageParam ?? "1", 10) || 1);

  const [{ data: thematics }, { data: problems, meta }] = await Promise.all([
    getThematics({ locale, populate: ["sub_themes"] }),
    getProblems({
      locale,
      sort: ["publishedAt:desc"],
      populate: ["images", "thematic"],
      page,
      pageSize: PAGE_SIZE,
    }),
  ]);

  const items: RowItem[] = problems.map((p) => ({
    id: p.documentId,
    title: p.title,
    image: mediaUrl(p.images?.[0]?.url) ?? "/images/une-vue-de-yaounde.jpg",
    href: `/problemes/${p.documentId}`,
    thematic: p.thematic?.title,
    excerpt: blocksExcerpt(p.content, 300),
  }));

  return (
    <main className="relative">
      <Navbar thematics={thematics} />

      <MinWidthWrapper className="grid grid-cols-1 lg:grid-cols-14 gap-10 bg-background py-12">
        <div className="lg:col-span-10 flex flex-col gap-2">
          <Separator className="data-[orientation=horizontal]:h-0.5 bg-primary" />
          <h3 className="pb-5">{t("title")}</h3>

          {items.length === 0 ? (
            <p className="py-10 text-muted-foreground">{t("empty")}</p>
          ) : (
            <>
              <RowList items={items} />
              <Pagination
                page={page}
                pageCount={meta.pagination.pageCount}
                basePath="/problemes"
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