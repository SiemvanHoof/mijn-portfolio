import Section from "./Section";
import HeroBlock from "./HeroBlock";
import IntroBlock from "./IntroBlock";
import TextBlock from "./TextBlock";
import ImageBlock from "./ImageBlock";
import ProjectGridBlock from "./ProjectGridBlock";
import CardStackBlock from "./CardStackBlock";
import type { Page } from "@/payload-types";

type Props = { blocks: Page["layout"] };

export default function RenderBlocks({ blocks }: Props) {
  if (!blocks || blocks.length === 0) return null;

  return (
    <>
      {blocks.map((block, i) => {
        const key = block.id ?? i;

        // De hero is altijd schermvullend en heeft geen stijlkeuzes
        if (block.blockType === "hero") {
          return <HeroBlock key={key} block={block} />;
        }

        const animate = block.style?.animate !== false;
        let content: React.ReactNode = null;

        switch (block.blockType) {
          case "intro":
            content = <IntroBlock block={block} animate={animate} />;
            break;
          case "text":
            content = <TextBlock block={block} animate={animate} />;
            break;
          case "image":
            content = <ImageBlock block={block} animate={animate} />;
            break;
          case "projectGrid":
            content = <ProjectGridBlock block={block} animate={animate} />;
            break;
          case "cardStack":
            content = <CardStackBlock block={block} animate={animate} />;
            break;
        }

        if (!content) return null;

        return (
          <Section key={key} style={block.style}>
            {content}
          </Section>
        );
      })}
    </>
  );
}