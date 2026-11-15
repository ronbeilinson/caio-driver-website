import { defineField, defineType } from "sanity";

export const contactPage = defineType({
  name: "contactPage",
  title: "Contact page",
  type: "document",
  fields: [
    defineField({
      name: "photo",
      title: "Photo",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "photoAlt",
      title: "Photo alt text",
      type: "string",
    }),
    defineField({
      name: "location",
      title: "Location line",
      description: "e.g. San Francisco, CA",
      type: "string",
    }),
  ],
  preview: {
    prepare: () => ({ title: "Contact page" }),
  },
});
