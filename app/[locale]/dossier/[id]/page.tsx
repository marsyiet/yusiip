import Footer from "@/components/custom/footer";
import MinWidthWrapper from "@/components/custom/min-width-wrapper";
import Navbar from "@/components/custom/navbar";
import RichBlocks from "@/components/custom/rich-blocks";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  articleExcerpt,
  getEditorialFeature,
  getFeatureArticles,
  getThematics,
  mediaUrl,
  type EditorialFeature,
} from "@/lib/strapi";
import { getLocale, getTranslations } from "next-intl/server";
import Link from "next/link";
import { notFound } from "next/navigation";
import React from "react";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function DossierPage({ params }: Props) {
  const { id } = await params;
  const locale = await getLocale();
  const t = await getTranslations("Dossier");

  const { data: thematics } = await getThematics({
    locale,
    populate: ["sub_themes"],
  });

  let feature: EditorialFeature;
  try {
    const res = await getEditorialFeature(id, { locale, populate: ["cover"] });
    feature = res.data;
  } catch {
    notFound();
  }

  const { data: articles } = await getFeatureArticles(locale, feature.documentId);
  const cover = mediaUrl(feature.cover?.url);
  

  return (
    <main className="relative">
      <Navbar thematics={thematics} />

      <MinWidthWrapper className="grid grid-cols-1 lg:grid-cols-12 gap-10 bg-background py-12">
        <div className="lg:col-span-8 flex flex-col gap-8">
          <Badge className="bg-brand uppercase font-semibold">{t("title")}</Badge>
          <h1>{feature.title}</h1>

          {cover && (
            <img
              src={cover}
              alt={feature.cover?.alternativeText ?? feature.title}
              className="aspect-[16/9] w-full object-cover"
            />
          )}

          {feature.description && (
            <div>
              <RichBlocks content={feature.description} />
            </div>
          )}

          {/* ARTICLES DU DOSSIER : liste verticale */}
          {articles.length > 0 && (
            <div className="flex flex-col gap-2 pt-4">
              <Separator className="data-[orientation=horizontal]:h-0.5 bg-primary" />
              <h3 className="pb-5">{t("articles")}</h3>

              <div className="flex flex-col gap-6">
                {articles.map((a, i) => {
                  const href = `/article/${a.slug}`;
                  const excerpt = articleExcerpt(a);
                  return (
                    <React.Fragment key={a.documentId}>
                      {i > 0 && <Separator />}
                      <div className="flex flex-col gap-4 sm:flex-row sm:gap-5">
                        <Link href={href} className="sm:w-48 sm:shrink-0">
                          <img
                            src={mediaUrl(a.cover?.url) ?? "/images/une-vue-de-yaounde.jpg"}
                            alt={a.title}
                            className="aspect-[4/3] w-full object-cover"
                          />
                        </Link>
                        <div className="flex flex-col gap-2">
                          {a.sub_theme?.title && (
                            <span className="text-sm text-muted-foreground">
                              {a.sub_theme.title}
                            </span>
                          )}
                          <h4>
                            <Link href={href} className="hover:underline">
                              {a.title}
                            </Link>
                          </h4>
                          {excerpt && (
                            <p className="line-clamp-3 text-sm text-muted-foreground">
                              {excerpt}
                            </p>
                          )}
                        </div>
                      </div>
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <aside className="lg:col-span-4 bg-muted" />
      </MinWidthWrapper>

      <Footer />
    </main>
  );
}