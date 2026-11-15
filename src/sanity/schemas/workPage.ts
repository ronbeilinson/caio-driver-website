import { defineArrayMember, defineField, defineType } from "sanity";

export const workPage = defineType({
  name: "workPage",
  title: "Work page",
  type: "document",
  fields: [
    defineField({
      name: "heroImage",
      title: "Hero image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "heroAlt",
      title: "Hero image alt text",
      type: "string",
    }),
    defineField({
      name: "sections",
      title: "Sections",
      description:
        "Drag to reorder. Each section (e.g. 'short fiction', 'essays') contains its own works.",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "section",
          fields: [
            defineField({
              name: "title",
              title: "Section title",
              description: "e.g. short fiction",
              type: "string",
              validation: (r) => r.required(),
            }),
            defineField({
              name: "works",
              title: "Works",
              type: "array",
              of: [
                defineArrayMember({
                  type: "object",
                  name: "work",
                  fields: [
                    defineField({
                      name: "title",
                      title: "Title",
                      type: "string",
                      validation: (r) => r.required(),
                    }),
                    defineField({
                      name: "outlet",
                      title: "Outlet",
                      description: "e.g. Witness, ZYZZYVA",
                      type: "string",
                    }),
                    defineField({
                      name: "year",
                      title: "Year",
                      description: "e.g. 2023, forthcoming",
                      type: "string",
                    }),
                    defineField({
                      name: "description",
                      title: "Description",
                      type: "text",
                      rows: 3,
                    }),
                    defineField({
                      name: "linkLabel",
                      title: "Link label",
                      description: "e.g. Read, Listen. Leave blank for no link.",
                      type: "string",
                    }),
                    defineField({
                      name: "linkHref",
                      title: "Link URL",
                      type: "url",
                    }),
                  ],
                  preview: {
                    select: {
                      title: "title",
                      outlet: "outlet",
                      year: "year",
                    },
                    prepare: ({ title, outlet, year }) => ({
                      title,
                      subtitle: [outlet, year].filter(Boolean).join(" · "),
                    }),
                  },
                }),
              ],
            }),
          ],
          preview: {
            select: { title: "title", works: "works" },
            prepare: ({ title, works }) => ({
              title,
              subtitle: `${works?.length ?? 0} work${works?.length === 1 ? "" : "s"}`,
            }),
          },
        }),
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: "Work page" }),
  },
});
