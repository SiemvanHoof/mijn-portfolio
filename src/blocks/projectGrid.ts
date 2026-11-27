import type { Block } from "payload";
import { styleField } from "./style";

export const projectGridBlock: Block = {
  slug: "projectGrid",
  interfaceName: "ProjectGridBlockData",
  labels: { singular: "Projectgrid", plural: "Projectgrids" },
  fields: [
    { name: "label", type: "text", label: "Label", defaultValue: "Geselecteerd werk" },
    {
      name: "heading",
      type: "textarea",
      label: "Kop",
      required: true,
      admin: { description: "Elke regel wordt een aparte regel." },
    },
    { name: "text", type: "textarea", label: "Korte tekst" },
    {
      type: "row",
      fields: [
        {
          name: "columns",
          type: "select",
          label: "Kolommen",
          defaultValue: "three",
          options: [
            { label: "2 kolommen", value: "two" },
            { label: "3 kolommen", value: "three" },
          ],
        },
        {
          name: "limit",
          type: "number",
          label: "Aantal projecten",
          min: 1,
          admin: { description: "Leeg laten = alle projecten." },
        },
      ],
    },
    {
      type: "row",
      fields: [
        { name: "showAllLink", type: "checkbox", label: "Link naar alle projecten", defaultValue: true },
        {
          name: "allLinkLabel",
          type: "text",
          label: "Tekst van die link",
          defaultValue: "Bekijk alle projecten",
          admin: { condition: (_, siblingData) => siblingData?.showAllLink !== false },
        },
      ],
    },
    styleField,
  ],
};