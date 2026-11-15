import StaticPage from "@/components/custom/static-page";
import { Separator } from "@/components/ui/separator";
import { getTranslations } from "next-intl/server";

export default async function MotsClesPage() {
  const t = await getTranslations("Keywords");
  const items = t.raw("items") as string[];

  return (
    <StaticPage>
      <section className="flex flex-col gap-2">
        <Separator className="data-[orientation=horizontal]:h-0.5 bg-primary" />
        <h1 className="pb-6 pt-8 text-brand">{t("title")}</h1>

        <ul className="flex flex-col">
          {items.map((item) => (
            <li key={item} className="border-t border-border py-4 text-lg leading-8">
              {item}
            </li>
          ))}
        </ul>
      </section>
    </StaticPage>
  );
}