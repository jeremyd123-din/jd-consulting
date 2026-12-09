import { defineField, defineType } from "sanity";
import { v2Groups, v2BaseFields, v2HeadingFields, v2AnimationField } from "./_sharedV2";

const ContentVariant12 = defineType({
  name: "ContentVariant12",
  title: "Content Variant 12 (Comparison Table)",
  type: "object",
  _menuCategory: "content",
  groups: v2Groups,
  fields: [
    ...v2BaseFields(),
    ...v2HeadingFields(),
    defineField({ name: "description", title: "Description", type: "text", rows: 3, group: "content" }),
    defineField({
      name: "columns",
      title: "Columns",
      type: "array",
      group: "content",
      of: [
        {
          type: "object",
          name: "comparison_column",
          fields: [
            defineField({ name: "title", title: "Title", type: "string" }),
            defineField({ name: "badge", title: "Badge", type: "string", description: "Small label above the title (optional)" }),
            defineField({ name: "highlight", title: "Highlight this column", type: "boolean", initialValue: false }),
          ],
          preview: { select: { title: "title", subtitle: "badge" } },
        },
      ],
    }),
    defineField({
      name: "rows",
      title: "Rows",
      type: "array",
      group: "content",
      of: [
        {
          type: "object",
          name: "comparison_row",
          fields: [
            defineField({ name: "label", title: "Row Label", type: "string" }),
            defineField({
              name: "cells",
              title: "Cells (one per column, in order)",
              description: 'Type "yes" for a check, "no" for a dash, "partial" for a Partly pill, or any short text',
              type: "array",
              of: [{ type: "string" }],
            }),
          ],
          preview: { select: { title: "label" } },
        },
      ],
    }),
    v2AnimationField(),
  ],
  preview: {
    select: { heading: "heading" },
    prepare: ({ heading }) => ({ title: heading || "Heading needs to be set", subtitle: "Content Variant 12" }),
  },
});

export default ContentVariant12;
