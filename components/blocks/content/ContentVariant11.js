"use client";
import Bounded from "@/components/wrappers/Bounded";
import styled from "styled-components";
import Heading from "@/components/ui/Heading";
import RichtextField from "@/components/ui/RichtextField";
import { ConditionalBlurFade } from "@/components/ui/RevealAnimations";

// Text with a checklist box: short answer-first copy on the left and a
// "Good fit if you..." style checklist card on the right.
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
  .b__content__variant11 {
    &__row {
      --bs-gutter-x: 2rem;
      --bs-gutter-y: 2rem;
      @media (min-width: 1200px) {
        --bs-gutter-x: 4.5rem;
      }
    }
    &__box {
      background: rgb(255, 250, 247);
      border: 1px solid #f6e3d6;
      border-radius: 18px;
      padding: 1.75rem;
    }
    &__box-heading {
      font-family: var(--t-font-family-heading);
      font-weight: 600;
      font-size: 1.2rem;
      margin-bottom: 1rem;
    }
    &__list {
      list-style: none;
      margin: 0;
      padding: 0;
      li {
        display: flex;
        gap: 10px;
        align-items: flex-start;
        margin-bottom: 0.75rem;
        &:last-child {
          margin-bottom: 0;
        }
      }
      svg {
        flex: none;
        width: 20px;
        height: 20px;
        margin-top: 3px;
        color: var(--t-primary-branding-color);
      }
    }
  }
`;

const Check = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

const ContentVariant11 = ({ data = {}, index }) => {
  const items = data.box_items || [];
  return (
    <Bounded
      id={data._key}
      type={data._type}
      scopedCss={data.scoped_css}
      index={index}
      className="b__content__variant11 overflow-hidden relative"
    >
      <Wrapper>
        <div className="container relative">
          <div className="row b__content__variant11__row items-start">
            <div className="col-lg-6">
              <ConditionalBlurFade enabled={data.enable_animations} delay={0}>
                {data.label && <span className="c__eyebrow">{data.label}</span>}
                <Heading tag={data.heading_tag || "h2"} className="u__h2">
                  {data.heading}
                </Heading>
                {data.content && (
                  <RichtextField className="u__h6 mt-[1rem]" content={data.content} />
                )}
              </ConditionalBlurFade>
            </div>
            {items.length > 0 && (
              <div className="col-lg-6">
                <ConditionalBlurFade enabled={data.enable_animations} delay={0.1}>
                  <div className="b__content__variant11__box">
                    {data.box_heading && (
                      <div className="b__content__variant11__box-heading">
                        {data.box_heading}
                      </div>
                    )}
                    <ul className="b__content__variant11__list">
                      {items.map((item, i) => (
                        <li key={i}>
                          <Check />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </ConditionalBlurFade>
              </div>
            )}
          </div>
        </div>
      </Wrapper>
    </Bounded>
  );
};

export default ContentVariant11;
