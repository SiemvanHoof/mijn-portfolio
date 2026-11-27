import { getPayload } from "payload";
import config from "@payload-config";
import RenderBlocks from "@/components/blocks/RenderBlocks";
import Hero from "@/components/Hero";
import WorkGrid from "@/components/WorkGrid";
import Process from "@/components/Process";

// Altijd de nieuwste versie uit de database tonen
export const dynamic = "force-dynamic";

async function getHomePage() {
  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection: "pages",
    where: { slug: { equals: "home" } },
    limit: 1,
    depth: 2,
    overrideAccess: false,
  });
  return docs[0] ?? null;
}

export default async function Home() {
  const page = await getHomePage();

  // Nog geen gepubliceerde "home"-pagina in Payload? Dan de oude homepage.
  if (!page?.layout?.length) {
    return (
      <main>
        <Hero />
        <WorkGrid />
        <Process />
      </main>
    );
  }

  // Begint de pagina niet met een hero, dan ruimte vrijhouden voor de header
  const startsWithHero = page.layout[0]?.blockType === "hero";

  return (
    <main className={startsWithHero ? "" : "pt-24 md:pt-32"}>
      <RenderBlocks blocks={page.layout} />
    </main>
  );
}