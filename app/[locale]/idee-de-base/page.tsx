import StaticPage from "@/components/custom/static-page";
import { Separator } from "@/components/ui/separator";
import { getTranslations } from "next-intl/server";

export default async function IdeeDeBasePage() {
  const t = await getTranslations("BasicIdea");
  const points = t.raw("points") as string[];

  return (
    <StaticPage>
      <section className="flex flex-col gap-2">
        <Separator className="data-[orientation=horizontal]:h-0.5 bg-primary" />

        <div className="grid gap-10 pt-8 md:grid-cols-2">
          {/* IMAGE FIXE A GAUCHE PENDANT LE DEFILEMENT */}
          <div className="md:sticky md:top-36 md:self-start">
            <img
              src="/images/a propos1.webp"
              alt={t("title")}
              className="w-full object-cover"
            />
          </div>

          <div className="flex flex-col gap-5">
            <h1 className="text-brand">{t("title")}</h1>
            <h3>{t("subtitle")}</h3>
            <p className="text-justify text-lg leading-8">{t("p1")}</p>
            <p className="text-justify text-lg leading-8">{t("p2")}</p>
          </div>
        </div>
      </section>

      <section className="flex flex-col">
        {points.map((point) => (
          <p
            key={point}
            className="border-t border-border py-6 text-justify text-lg leading-8"
          >
            {point}
          </p>
        ))}
      </section>
    </StaticPage>
  );
}