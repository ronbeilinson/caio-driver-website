import { defineField, defineType } from "sanity";

export const aboutPage = defineType({
  name: "aboutPage",
  title: "About page",
  type: "document",
  fields: [
    defineField({
      name: "photo",
      title: "Headshot",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "photoAlt",
      title: "Headshot alt text",
      type: "string",
    }),
    defineField({
      name: "paragraphs",
      title: "Bio paragraphs",
      description: "Each paragraph is a separate entry.",
      type: "array",
      of: [{ type: "text", rows: 4 }],
    }),
    defineField({
      name: "credits",
      title: "Published-in credits",
      description: "Linked outlets shown at the end of the bio.",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "label", title: "Label", type: "string" }),
            defineField({ name: "href", title: "URL", type: "url" }),
          ],
          preview: { select: { title: "label", subtitle: "href" } },
        },
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: "About page" }),
  },
});
