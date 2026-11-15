import StaticPage from "@/components/custom/static-page";
import { Separator } from "@/components/ui/separator";
import { getTranslations } from "next-intl/server";

export default async function AProposPage() {
  const t = await getTranslations("About");

  const objectives = t.raw("objectives") as string[];
  const themes = t.raw("themes") as { title: string; text: string }[];
  const traits = t.raw("traits") as { term: string; text: string }[];

  return (
    <StaticPage>
      {/* INTRODUCTION */}
      <section className="flex flex-col gap-2">
        <Separator className="data-[orientation=horizontal]:h-0.5 bg-primary" />
        <div className="grid items-center gap-10 pt-8 md:grid-cols-2">
          <div className="flex flex-col gap-5">
            <h1 className="text-brand">{t("title")}</h1>
            <p className="text-justify text-lg leading-8">{t("intro")}</p>
          </div>
          <img
            src="/images/a propos2.png"
            alt={t("title")}
            className="w-full object-cover"
          />
        </div>
      </section>

      {/* OBJECTIFS */}
      <section className="flex flex-col gap-5">
        <p className="text-justify text-lg leading-8">{t("presentation")}</p>
        <ul className="list-disc space-y-3 pl-6 text-lg leading-8">
          {objectives.map((objective) => (
            <li key={objective}>{objective}</li>
          ))}
        </ul>
      </section>

      {/* THEMATIQUES */}
      <section className="flex flex-col gap-6">
        <p className="text-justify text-lg leading-8">{t("themesIntro")}</p>
        {themes.map((theme) => (
          <div key={theme.title} className="flex flex-col gap-3 border-t border-border pt-6">
            <h3>{theme.title}</h3>
            <p className="text-justify leading-7 text-muted-foreground">{theme.text}</p>
          </div>
        ))}
      </section>

      {/* PROJET COLLABORATIF ET AUTRES INFORMATIONS */}
      <section className="grid gap-12 lg:grid-cols-2">
        <div className="flex flex-col gap-5">
          <Separator className="data-[orientation=horizontal]:h-0.5 bg-primary" />
          <h3 className="pb-2">{t("collabTitle")}</h3>
          <ul className="list-disc space-y-3 pl-6 leading-7">
            {traits.map((trait) => (
              <li key={trait.term} className="text-justify">
                <strong>{trait.term}</strong>, {trait.text}
              </li>
            ))}
          </ul>
          <p className="text-justify leading-7">{t("collabEnd")}</p>
        </div>

        <div className="flex flex-col gap-5">
          <Separator className="data-[orientation=horizontal]:h-0.5 bg-primary" />
          <h3 className="pb-2">{t("otherTitle")}</h3>
          <p className="text-justify leading-7">{t("other1")}</p>
          <p className="text-justify leading-7">{t("other2")}</p>
        </div>
      </section>
    </StaticPage>
  );
}