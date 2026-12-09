import { defineField, defineType } from "sanity";
import { generateRichtextField } from "../defaultFields";
import { v2Groups, v2BaseFields, v2HeadingFields, v2AnimationField } from "./_sharedV2";

const ContentVariant11 = defineType({
  name: "ContentVariant11",
  title: "Content Variant 11 (Text + Checklist)",
  type: "object",
  _menuCategory: "content",
  groups: v2Groups,
  fields: [
    ...v2BaseFields(),
    ...v2HeadingFields(),
    generateRichtextField({ name: "content", title: "Content" }),
    defineField({ name: "box_heading", title: "Checklist Heading", type: "string", group: "content" }),
    defineField({
      name: "box_items",
      title: "Checklist Items",
      type: "array",
      group: "content",
      of: [{ type: "string" }],
    }),
    v2AnimationField(),
  ],
  preview: {
    select: { heading: "heading" },
    prepare: ({ heading }) => ({ title: heading || "Heading needs to be set", subtitle: "Content Variant 11" }),
  },
});

export default ContentVariant11;
