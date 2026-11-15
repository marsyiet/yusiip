import Anounces from "@/components/custom/anounces";
import DossierList, { type DossierItem } from "@/components/custom/dossier-list";
import Footer from "@/components/custom/footer";
import GridList from "@/components/custom/grid-list";
import Hero from "@/components/custom/hero";
import MinWidthWrapper from "@/components/custom/min-width-wrapper";
import Navbar from "@/components/custom/navbar";
import ThematicFeature from "@/components/custom/thematic-feature";
import ThematicList from "@/components/custom/thematic-list";
import Une, { type UneItem } from "@/components/custom/une";
import VerticalList from "@/components/custom/vertical-list";
import { Separator } from "@/components/ui/separator";
import {
  getArticles,
  getEditorialFeatures,
  getLatestProblems,
  getNominationArticles,
  getThematicArticles,
  getThematics,
  getUneArticles,
  mediaUrl,
  type Article,
} from "@/lib/strapi";
import { getLocale, getTranslations } from "next-intl/server";

const toItem = (a: Article): UneItem => ({
  id: a.documentId,
  title: a.title,
  image: mediaUrl(a.cover?.url) ?? "/images/une-vue-de-yaounde.jpg",
  thematic: a.sub_theme?.thematic?.title ?? "",
  subTheme: a.sub_theme?.title ?? "",
  href: `/article/${a.slug}`,
});

export default async function Home() {
  const locale = await getLocale();

  const [{ data: thematics }, { data: articles }, { data: features }] =
    await Promise.all([
      getThematics({ locale, populate: ["sub_themes"] }),
      getUneArticles(locale),
      getEditorialFeatures({
        locale,
        populate: ["cover"],
        sort: ["publishedAt:desc"],
        pageSize: 4,
      }),
    ]);

  const thematicLists = await Promise.all(
    thematics.map(async (thematic) => {
      const { data } = await getThematicArticles(locale, thematic.documentId);
      return { thematic, items: data.map(toItem) };
    })
  );

  const dossierItems: DossierItem[] = features.map((f) => ({
    id: f.documentId,
    title: f.title,
    image: mediaUrl(f.cover?.url) ?? "/images/une-vue-de-yaounde.jpg",
    href: `/dossier/${f.documentId}`,
  }));

  // Sous-thématique Numérique, retrouvée parmi celles des thématiques
  const numerique = thematics
    .flatMap((t) => t.sub_themes ?? [])
    .find((s) =>
      ["numérique", "numerique", "digital"].includes(s.title.trim().toLowerCase())
    );

  const numeriqueItems = numerique
    ? (
      await getArticles({
        locale,
        filters: { "sub_theme.documentId": numerique.documentId },
        sort: ["publishedAt:desc"],
        populate: ["cover", "sub_theme.thematic"],
        pageSize: 5,
      })
    ).data.map(toItem)
    : [];

  const { data: problems } = await getLatestProblems(locale, 9);

  const t = await getTranslations("GridList");
  const { data: nominations } = await getNominationArticles(locale, 6);

  return (
    <main className="relative">
      <Navbar thematics={thematics} />
      <Hero />
      <MinWidthWrapper className="grid grid-cols-1 lg:grid-cols-14 gap-10 bg-background">
        <Une className="lg:col-span-10" items={articles.map(toItem)} />
        <div className="lg:col-span-4 flex flex-col gap-8">
          <Anounces />
          <Separator className='data-[orientation=horizontal]:h-0.5 bg-primary' />
          <div className="h-full mb-12">
            <VerticalList problems={problems} />
          </div>
        </div>
      </MinWidthWrapper>
      <MinWidthWrapper className="flex flex-col gap-16 bg-background pb-16">
        {thematicLists.map(({ thematic, items }) => (
          <ThematicList key={thematic.documentId} thematic={thematic} items={items} />
        ))}

        <DossierList items={dossierItems} />

        <div className="grid grid-cols-1 lg:grid-cols-14 gap-10 bg-background">
          <div className="lg:col-span-10">
            {numerique && (
              <ThematicFeature
                thematic={numerique}
                items={numeriqueItems}
                filterParam="sous-theme"
              />
            )}
          </div>
          <div className="lg:col-span-4 bg-muted">
          </div>
        </div>
        <GridList
          title={t("nominations")}
          items={nominations.map(toItem)}
          href="/actualites?nomination=true"
          linkLabel={t("seeAll")}
        />
      </MinWidthWrapper>
      <Footer />
    </main>
  );
}