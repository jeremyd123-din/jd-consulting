import { defineField } from "sanity";
import { copyPaste } from "@superside-oss/sanity-plugin-copy-paste";
import { scopedCss, generateHeadingTagField } from "../defaultFields";

// Shared fields for the v2 page template blocks (ContentVariant10 to 14).
export const blockCategory = "content";

export const v2Groups = [
  { name: "content", title: "Content" },
  { name: "style", title: "Style" },
];

export const v2BaseFields = () => [
  defineField(copyPaste),
  defineField(scopedCss),
  defineField({
    name: "block_category",
    title: "Block Category",
    type: "string",
    initialValue: blockCategory,
    readOnly: true,
    hidden: true,
  }),
];

export const v2HeadingFields = () => [
  defineField({
    name: "label",
    title: "Eyebrow Label",
    description: "Small uppercase label above the heading (optional)",
    type: "string",
    group: "content",
  }),
  defineField({
    name: "heading",
    title: "Heading",
    type: "string",
    group: "content",
  }),
  generateHeadingTagField({ name: "heading_tag", title: "Heading Tag" }),
];

export const v2AnimationField = () =>
  defineField({
    name: "enable_animations",
    title: "Enable Animations",
    type: "boolean",
    initialValue: () => true,
    group: "style",
  });

export const iconSvgField = () =>
  defineField({
    name: "icon_svg",
    title: "Icon SVG",
    description: "Paste an SVG, for example from lucide.dev",
    type: "text",
    rows: 3,
  });
