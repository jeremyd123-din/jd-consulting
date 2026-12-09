import { defineField, defineType } from "sanity";
import { v2Groups, v2BaseFields, v2HeadingFields, v2AnimationField, iconSvgField } from "./_sharedV2";

const ContentVariant13 = defineType({
  name: "ContentVariant13",
  title: "Content Variant 13 (Dark Band + Photo)",
  type: "object",
  _menuCategory: "content",
  groups: v2Groups,
  fields: [
    ...v2BaseFields(),
    ...v2HeadingFields(),
    defineField({ name: "description", title: "Description", type: "text", rows: 3, group: "content" }),
    defineField({
      name: "image",
      title: "Photo",
      description: "Optional. Without a photo the cards fill the right column.",
      type: "image",
      group: "content",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alt text", type: "string" })],
    }),
    defineField({
      name: "repeater",
      title: "Cards",
      type: "array",
      group: "content",
      of: [
        {
          type: "object",
          name: "band_card",
          fields: [
            iconSvgField(),
            defineField({ name: "heading", title: "Heading", type: "string" }),
            defineField({ name: "description", title: "Description", type: "text", rows: 3 }),
          ],
          preview: { select: { title: "heading" } },
        },
      ],
    }),
    v2AnimationField(),
  ],
  preview: {
    select: { heading: "heading" },
    prepare: ({ heading }) => ({ title: heading || "Heading needs to be set", subtitle: "Content Variant 13" }),
  },
});

export default ContentVariant13;
