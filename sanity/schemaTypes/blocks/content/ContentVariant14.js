import { defineField, defineType } from "sanity";
import { generateRichtextField } from "../defaultFields";
import { v2Groups, v2BaseFields, v2HeadingFields, v2AnimationField } from "./_sharedV2";

const ContentVariant14 = defineType({
  name: "ContentVariant14",
  title: "Content Variant 14 (Numbered Steps)",
  type: "object",
  _menuCategory: "content",
  groups: v2Groups,
  fields: [
    ...v2BaseFields(),
    ...v2HeadingFields(),
    defineField({ name: "description", title: "Description", type: "text", rows: 3, group: "content" }),
    defineField({
      name: "repeater",
      title: "Steps",
      type: "array",
      group: "content",
      validation: (Rule) => Rule.max(6),
      of: [
        {
          type: "object",
          name: "step_item",
          fields: [
            defineField({ name: "heading", title: "Heading", type: "string" }),
            defineField({ name: "description", title: "Description", type: "text", rows: 2 }),
          ],
          preview: { select: { title: "heading" } },
        },
      ],
    }),
    generateRichtextField({ name: "footer", title: "Text Under the Steps" }),
    v2AnimationField(),
  ],
  preview: {
    select: { heading: "heading" },
    prepare: ({ heading }) => ({ title: heading || "Heading needs to be set", subtitle: "Content Variant 14" }),
  },
});

export default ContentVariant14;
