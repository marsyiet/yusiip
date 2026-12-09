import Anounces from "@/components/custom/anounces";
import DossierList, { type DossierItem } from "@/components/custom/dossier-list";
import Footer from "@/components/custom/footer";
import GridList from "@/components/custom/grid-list";
import Hero from "@/components/custom/hero";
import MagazineList from "@/components/custom/magazine-list";
import MinWidthWrapper from "@/components/custom/min-width-wrapper";
import Navbar from "@/components/custom/navbar";
import SubFeature from "@/components/custom/sub-feature";
import SubFeature2 from "@/components/custom/sub-feature-2";
import ThematicFeature from "@/components/custom/thematic-feature";
import ThematicList from "@/components/custom/thematic-list";
import Une, { type UneItem } from "@/components/custom/une";
import VerticalList from "@/components/custom/vertical-list";
import { Separator } from "@/components/ui/separator";
import {
  getArticles,
  getEditorialFeatures,
  getLatestProblems,
  getMagazines,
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
  interview: a.interview,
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

  const allSubThemes = thematics.flatMap((t) => t.sub_themes ?? []);

  const findSubTheme = (names: string[]) =>
    allSubThemes.find((s) => names.includes(s.title.trim().toLowerCase()));

  const getSubThemeItems = async (documentId: string) =>
    (
      await getArticles({
        locale,
        filters: { "sub_theme.documentId": documentId },
        sort: ["publishedAt:desc"],
        populate: ["cover", "sub_theme.thematic"],
        pageSize: 4,
      })
    ).data.map(toItem);

  // Sous-thématique Numérique
  const numerique = findSubTheme(["numérique", "numerique", "digital"]);
  const numeriqueItems = numerique
    ? await getSubThemeItems(numerique.documentId)
    : [];

  // Deuxième sous-thématique : remplace "culture" par le titre voulu
  const sport = findSubTheme(["sport"]);
  const sportItems = sport ? await getSubThemeItems(sport.documentId) : [];

  const { data: problems } = await getLatestProblems(locale, 9);

  const t = await getTranslations("GridList");
  const { data: nominations } = await getNominationArticles(locale, 4);

  const { data: magazines } = await getMagazines({
    locale,
    populate: ["cover"],
    sort: ["publishedAt:desc"],
    pageSize: 4,
  });



  return (
    <main className="relative">
      <Navbar thematics={thematics} />
      <Hero />
      <MinWidthWrapper className="grid grid-cols-1 lg:grid-cols-14 gap-10 bg-background">
        <Une className="lg:col-span-10" items={articles.map(toItem)} />
        <div className="lg:col-span-4 flex flex-col gap-2">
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

        <div className="lg:col-span-10">
          {numerique && (
            <SubFeature
              thematic={numerique}
              items={numeriqueItems}
              filterParam="sous-theme"
            />
          )}
        </div>

        <GridList
          title={t("nominations")}
          items={nominations.map(toItem)}
          href="/actualites?nomination=true"
          linkLabel={t("seeAll")}
        />

        <div className="grid grid-cols-1 lg:grid-cols-14 gap-10">
          <div className="lg:col-span-10">
            {sport && (
              <SubFeature2
                thematic={sport}
                items={sportItems}
                filterParam="sous-theme"
              />
            )}
          </div>
          <div className="lg:col-span-4 min-h-64 bg-gray-200" />
        </div>

        <MagazineList
          items={magazines.map((m) => ({
            id: m.documentId,
            title: m.title,
            image: mediaUrl(m.cover?.url) ?? "/images/une-vue-de-yaounde.jpg",
            href: `/magazines/${m.slug}`,
          }))}
        />
      </MinWidthWrapper>
      <Footer thematics={thematics} />
    </main>
  );
}