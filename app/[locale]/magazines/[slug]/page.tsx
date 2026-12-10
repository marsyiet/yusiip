import Footer from "@/components/custom/footer";
import MinWidthWrapper from "@/components/custom/min-width-wrapper";
import Navbar from "@/components/custom/navbar";
import RichBlocks from "@/components/custom/rich-blocks";
import { Badge } from "@/components/ui/badge";
import { getMagazineBySlug, getThematics, mediaUrl } from "@/lib/strapi";
import { getLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function MagazinePage({ params }: Props) {
  const { slug } = await params;
  const locale = await getLocale();
  const t = await getTranslations("Magazine");

  const [{ data: thematics }, magazine] = await Promise.all([
    getThematics({ locale, populate: ["sub_themes"] }),
    getMagazineBySlug(locale, slug),
  ]);

  if (!magazine) notFound();

  const cover = mediaUrl(magazine.cover?.url);
  const files = magazine.file ?? [];

  return (
    <main className="relative">
      <Navbar thematics={thematics} />

      <MinWidthWrapper className="grid grid-cols-1 lg:grid-cols-12 gap-10 bg-background py-12">
        <div className="lg:col-span-8 flex flex-col gap-8">
          <Badge className="bg-brand uppercase font-semibold">{t("title")}</Badge>
          <h1>{magazine.title}</h1>

          {cover && (
            <img
              src={cover}
              alt={magazine.cover?.alternativeText ?? magazine.title}
              className="aspect-[16/12] w-full object-cover object-top"
            />
          )}

          {magazine.description && (
            <div>
              <RichBlocks content={magazine.description} />
            </div>
          )}

          {files.length > 0 && (
            <div className="flex flex-col gap-3">
              {files.map((f) => (
                <a
                  key={f.id}
                  href={mediaUrl(f.url) ?? "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-brand text-lg hover:underline"
                >
                  {files.length === 1 ? t("download") : `${t("download")} : ${f.name}`}
                </a>
              ))}
            </div>
          )}
        </div>

        <aside className="lg:col-span-4 bg-muted" />
      </MinWidthWrapper>

      <Footer />
    </main>
  );
}