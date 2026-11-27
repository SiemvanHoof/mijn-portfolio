import type { Block } from "payload";

export const heroBlock: Block = {
  slug: "hero",
  interfaceName: "HeroBlockData",
  labels: { singular: "Hero", plural: "Hero's" },
  fields: [
    {
      name: "title",
      type: "textarea",
      label: "Titel",
      required: true,
      admin: { description: "Elke regel wordt een aparte regel die omhoog schuift." },
    },
    {
      type: "row",
      fields: [
        { name: "place", type: "text", label: "Tekst linksboven", defaultValue: "Uit Veldhoven, NL" },
        { name: "showClock", type: "checkbox", label: "Klokje rechtsboven", defaultValue: true },
      ],
    },
    {
      name: "marquee",
      type: "textarea",
      label: "Woorden in de marquee",
      admin: { description: "Eén woord of korte zin per regel. Leeg laten = geen marquee." },
    },
    {
      name: "images",
      type: "upload",
      relationTo: "media",
      hasMany: true,
      label: "Beelden in het midden",
      maxRows: 8,
      admin: { description: "Wisselen elkaar af. Leeg laten = geen beeld." },
    },
  ],
};