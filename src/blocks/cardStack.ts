import type { Block } from "payload";
import { styleField } from "./style";

export const cardStackBlock: Block = {
  slug: "cardStack",
  interfaceName: "CardStackBlockData",
  labels: { singular: "Kaartenstapel", plural: "Kaartenstapels" },
  fields: [
    { name: "label", type: "text", label: "Label", defaultValue: "Werkwijze" },
    {
      name: "heading",
      type: "textarea",
      label: "Kop",
      required: true,
      admin: { description: "Elke regel wordt een aparte regel." },
    },
    { name: "text", type: "textarea", label: "Korte tekst" },
    {
      name: "cards",
      type: "array",
      label: "Kaarten",
      labels: { singular: "Kaart", plural: "Kaarten" },
      minRows: 1,
      admin: { initCollapsed: true },
      fields: [
        {
          type: "row",
          fields: [
            { name: "code", type: "text", label: "Code (bijv. KB)", maxLength: 4 },
            {
              name: "color",
              type: "select",
              label: "Kleur",
              defaultValue: "grey",
              options: [
                { label: "Lichtgrijs", value: "grey" },
                { label: "Zand", value: "sand" },
                { label: "Salie", value: "sage" },
                { label: "Blauwgrijs", value: "blue" },
                { label: "Eigen kleur", value: "custom" },
              ],
            },
            {
              name: "customColor",
              type: "text",
              label: "Kleurcode",
              admin: {
                description: "Bijv. #ece6dc. Kies een lichte kleur, de tekst is donker.",
                condition: (_, siblingData) => siblingData?.color === "custom",
              },
              validate: (value: string | null | undefined) =>
                !value || /^#[0-9a-fA-F]{6}$/.test(value) || "Gebruik een kleurcode zoals #ece6dc",
            },
          ],
        },
        {
          name: "title",
          type: "textarea",
          label: "Titel",
          required: true,
          admin: { description: "Twee korte regels werkt het mooist." },
        },
        {
          name: "tags",
          type: "text",
          hasMany: true,
          label: "Tags",
          admin: { description: "Typ een tag en druk op Enter." },
        },
        { name: "text", type: "textarea", label: "Tekst" },
        { name: "image", type: "upload", relationTo: "media", label: "Beeld" },
        {
          type: "row",
          fields: [
            { name: "buttonLabel", type: "text", label: "Knoptekst", defaultValue: "Start een project" },
            { name: "buttonLink", type: "text", label: "Knoplink", defaultValue: "/contact" },
          ],
        },
      ],
    },
    styleField,
  ],
};