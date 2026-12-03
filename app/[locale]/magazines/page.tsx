import Footer from "@/components/custom/footer";
import MinWidthWrapper from "@/components/custom/min-width-wrapper";
import Navbar from "@/components/custom/navbar";
import Pagination from "@/components/custom/pagination";
import RowList, { type RowItem } from "@/components/custom/row-list";
import { Separator } from "@/components/ui/separator";
import {
    blocksExcerpt,
    getMagazines,
    getThematics,
    mediaUrl,
} from "@/lib/strapi";
import { getLocale, getTranslations } from "next-intl/server";

const PAGE_SIZE = 20;

type Props = {
    searchParams: Promise<{ page?: string }>;
};

export default async function MagazinesPage({ searchParams }: Props) {
    const { page: pageParam } = await searchParams;
    const locale = await getLocale();
    const t = await getTranslations("MagazineList");
    const page = Math.max(1, Number.parseInt(pageParam ?? "1", 10) || 1);

    const [{ data: thematics }, { data: magazines, meta }] = await Promise.all([
        getThematics({ locale, populate: ["sub_themes"] }),
        getMagazines({
            locale,
            populate: ["cover"],
            sort: ["publishedAt:desc"],
            page,
            pageSize: PAGE_SIZE,
        }),
    ]);

    const items: RowItem[] = magazines.map((m) => ({
        id: m.documentId,
        title: m.title,
        image: mediaUrl(m.cover?.url) ?? "/images/une-vue-de-yaounde.jpg",
        href: `/magazines/${m.slug}`,
        excerpt: blocksExcerpt(m.description) || undefined,
    }));

    return (
        <main className="relative">
            <Navbar thematics={thematics} />

            <MinWidthWrapper className="grid grid-cols-1 lg:grid-cols-14 gap-10 bg-background py-12">
                <div className="lg:col-span-10 flex flex-col gap-2">
                    <Separator className="data-[orientation=horizontal]:h-0.5 bg-primary" />
                    <h3 className='pb-5 font-serif text-neutral-700'>
                        {t.rich('title', {
                            accent: (chunks) => (
                                <span className='font-serif text-brand'>{chunks}</span>
                            ),
                        })}
                    </h3>

                    {items.length === 0 ? (
                        <p className="py-10 text-muted-foreground">{t("empty")}</p>
                    ) : (
                        <>
                            <RowList items={items} />
                            <Pagination
                                page={page}
                                pageCount={meta.pagination.pageCount}
                                basePath="/magazines"
                                params={{}}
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