import { defineField, defineType } from "sanity";
import { v2Groups, v2BaseFields, v2AnimationField, iconSvgField } from "./_sharedV2";

const ContentVariant10 = defineType({
  name: "ContentVariant10",
  title: "Content Variant 10 (Facts Strip)",
  type: "object",
  _menuCategory: "content",
  groups: v2Groups,
  fields: [
    ...v2BaseFields(),
    defineField({
      name: "repeater",
      title: "Facts",
      type: "array",
      group: "content",
      validation: (Rule) => Rule.max(4),
      of: [
        {
          type: "object",
          name: "fact_item",
          fields: [
            iconSvgField(),
            defineField({ name: "value", title: "Value", type: "string", description: "Short and bold, e.g. 15+ years" }),
            defineField({ name: "label", title: "Label", type: "string" }),
          ],
          preview: { select: { title: "value", subtitle: "label" } },
        },
      ],
    }),
    defineField({
      name: "overlap_previous",
      title: "Overlap the section above",
      description: "Pulls the strip up over the hero",
      type: "boolean",
      initialValue: true,
      group: "style",
    }),
    v2AnimationField(),
  ],
  preview: {
    select: { first: "repeater.0.value" },
    prepare: ({ first }) => ({ title: first || "Facts strip", subtitle: "Content Variant 10" }),
  },
});

export default ContentVariant10;
