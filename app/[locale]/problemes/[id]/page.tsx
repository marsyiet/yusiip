import Footer from "@/components/custom/footer";
import MinWidthWrapper from "@/components/custom/min-width-wrapper";
import Navbar from "@/components/custom/navbar";
import RichBlocks from "@/components/custom/rich-blocks";
import { getProblem, getThematics, mediaUrl, type Problem } from "@/lib/strapi";
import { getLocale } from "next-intl/server";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ id: string }>;
};

const isImage = (url: string) =>
  /\.(jpe?g|png|webp|avif|gif|svg)(\?.*)?$/i.test(url);

export default async function ProblemePage({ params }: Props) {
  const { id } = await params;
  const locale = await getLocale();

  const { data: thematics } = await getThematics({
    locale,
    populate: ["sub_themes"],
  });

  let problem: Problem;
  try {
    const res = await getProblem(id, {
      locale,
      populate: ["images", "thematic"],
    });
    problem = res.data;
  } catch {
    notFound();
  }

  const images = (problem.images ?? []).filter((img) => isImage(img.url));
  const [main, ...others] = images;
  const mainSrc = mediaUrl(main?.url);

  return (
    <main className="relative">
      <Navbar thematics={thematics} />

      <MinWidthWrapper className="grid grid-cols-1 lg:grid-cols-12 gap-10 bg-background py-12">
        <article className="lg:col-span-8 flex flex-col gap-8">
          {/* TAG */}
          {problem.thematic?.title && (
            <div className="flex items-center gap-2">
              <span className="bg-black px-2 py-1 text-xs font-medium uppercase text-white">
                {problem.thematic.title}
              </span>
            </div>
          )}

          {/* TITRE */}
          <h1>{problem.title}</h1>

          {/* IMAGE PRINCIPALE ET LEGENDE */}
          {mainSrc && (
            <figure className="flex flex-col gap-2">
              <img
                src={mainSrc}
                alt={main?.alternativeText ?? problem.title}
                className="aspect-[16/9] w-full object-cover"
              />
              {problem.legend && (
                <figcaption className="text-sm text-muted-foreground">
                  {problem.legend}
                </figcaption>
              )}
            </figure>
          )}

          {/* CONTENU */}
          {problem.content && <RichBlocks content={problem.content} />}

          {/* AUTRES IMAGES */}
          {others.length > 0 && (
            <div className="grid gap-4 sm:grid-cols-2">
              {others.map((img) => (
                <img
                  key={img.id}
                  src={mediaUrl(img.url) ?? ""}
                  alt={img.alternativeText ?? problem.title}
                  className="aspect-[4/3] w-full object-cover"
                />
              ))}
            </div>
          )}
        </article>

        <aside className="lg:col-span-4 bg-muted" />
      </MinWidthWrapper>

      <Footer />
    </main>
  );
}