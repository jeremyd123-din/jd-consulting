"use client";
import Bounded from "@/components/wrappers/Bounded";
import styled from "styled-components";
import { stegaClean } from "@sanity/client/stega";
import Heading from "@/components/ui/Heading";
import Description from "@/components/ui/Description";
import { ConditionalBlurFade } from "@/components/ui/RevealAnimations";

// Comparison table. Columns can be highlighted (e.g. the option you sell).
// Cell values: "yes" shows a check, "no" a dash, "partial" a "Partly" pill;
// anything else shows as text.
const Wrapper = styled.div`
  .c__eyebrow {
    display: inline-block;
    font-size: 0.8rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--t-primary-branding-color);
    margin-bottom: 0.75rem;
  }
  .b__content__variant12 {
    &__scroll {
      overflow-x: auto;
      margin-top: 2.5rem;
    }
    &__table {
      width: 100%;
      min-width: 640px;
      border-collapse: separate;
      border-spacing: 0;
      th {
        font-family: var(--t-font-family-heading);
        font-weight: 600;
        font-size: 1.15rem;
        padding: 1.25rem 1rem;
        text-align: center;
        vertical-align: bottom;
      }
      td {
        padding: 1rem;
        border-top: 1px solid #efe9f2;
        text-align: center;
        font-size: 0.95rem;
      }
      td:first-child {
        text-align: left;
        font-weight: 500;
      }
      .is-highlight {
        background: #fff6ef;
      }
      th.is-highlight {
        background: var(--t-primary-branding-color);
        color: #fff;
        border-radius: 16px 16px 0 0;
      }
      tr:last-child td.is-highlight {
        border-radius: 0 0 16px 16px;
      }
    }
    &__badge {
      display: block;
      font-size: 0.7rem;
      font-weight: 500;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      opacity: 0.9;
    }
    &__mark {
      display: inline-grid;
      place-items: center;
      width: 28px;
      height: 28px;
      border-radius: 50%;
      svg {
        width: 16px;
        height: 16px;
      }
      &--yes {
        background: #e3f7ea;
        color: #1f9d55;
      }
      &--no {
        background: #f1f1f4;
        color: #9aa0ad;
      }
    }
    &__partial {
      font-size: 0.8rem;
      font-weight: 600;
      color: #a36a12;
      background: #fff3d9;
      padding: 3px 10px;
      border-radius: 999px;
    }
  }
`;

const Cell = ({ value }) => {
  const v = (stegaClean(value) || "").trim();
  const key = v.toLowerCase();
  if (key === "yes") {
    return (
      <span className="b__content__variant12__mark b__content__variant12__mark--yes">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20 6 9 17l-5-5" />
        </svg>
        <span className="sr-only">Yes</span>
      </span>
    );
  }
  if (key === "no") {
    return (
      <span className="b__content__variant12__mark b__content__variant12__mark--no">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
          <path d="M5 12h14" />
        </svg>
        <span className="sr-only">No</span>
      </span>
    );
  }
  if (key === "partial" || key === "partly") {
    return <span className="b__content__variant12__partial">Partly</span>;
  }
  return <span>{value}</span>;
};

const ContentVariant12 = ({ data = {}, index }) => {
  const columns = data.columns || [];
  const rows = data.rows || [];
  return (
    <Bounded
      id={data._key}
      type={data._type}
      scopedCss={data.scoped_css}
      index={index}
      className="b__content__variant12 overflow-hidden relative"
    >
      <Wrapper>
        <div className="container relative">
          <ConditionalBlurFade enabled={data.enable_animations} delay={0}>
            <div className="text-center mx-auto" style={{ maxWidth: 760 }}>
              {data.label && <span className="c__eyebrow">{data.label}</span>}
              <Heading tag={data.heading_tag || "h2"} className="u__h2">
                {data.heading}
              </Heading>
              {data.description && (
                <Description className="u__h6 mt-[0.75rem]">{data.description}</Description>
              )}
            </div>
          </ConditionalBlurFade>
          <ConditionalBlurFade enabled={data.enable_animations} delay={0.1}>
            <div className="b__content__variant12__scroll">
              <table className="b__content__variant12__table">
                <thead>
                  <tr>
                    <th style={{ width: "28%" }}>
                      <span className="sr-only">Feature</span>
                    </th>
                    {columns.map((col) => (
                      <th
                        key={col._key}
                        scope="col"
                        className={stegaClean(col.highlight) ? "is-highlight" : undefined}
                      >
                        {col.badge && (
                          <span className="b__content__variant12__badge">{col.badge}</span>
                        )}
                        {col.title}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row._key}>
                      <td>{row.label}</td>
                      {columns.map((col, i) => (
                        <td
                          key={col._key}
                          className={stegaClean(col.highlight) ? "is-highlight" : undefined}
                        >
                          <Cell value={(row.cells || [])[i]} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ConditionalBlurFade>
        </div>
      </Wrapper>
    </Bounded>
  );
};

export default ContentVariant12;
