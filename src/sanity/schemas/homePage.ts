import { defineField, defineType } from "sanity";

export const homePage = defineType({
  name: "homePage",
  title: "Home page",
  type: "document",
  fields: [
    defineField({
      name: "leftImage",
      title: "Left panel image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "leftAlt",
      title: "Left image alt text",
      type: "string",
    }),
    defineField({
      name: "leftHref",
      title: "Left panel link",
      description: "e.g. /about",
      type: "string",
    }),
    defineField({
      name: "rightImage",
      title: "Right panel image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "rightAlt",
      title: "Right image alt text",
      type: "string",
    }),
    defineField({
      name: "rightHref",
      title: "Right panel link",
      description: "e.g. /work",
      type: "string",
    }),
  ],
  preview: {
    prepare: () => ({ title: "Home page" }),
  },
});
