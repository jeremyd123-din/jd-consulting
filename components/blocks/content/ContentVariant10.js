"use client";
import Bounded from "@/components/wrappers/Bounded";
import styled from "styled-components";
import parse from "html-react-parser";
import { stegaClean } from "@sanity/client/stega";
import { ConditionalBlurFade } from "@/components/ui/RevealAnimations";

// Facts strip: a row of short facts in one white card, usually placed right
// under the hero. With "overlap_previous" on, it pulls up over the hero.
const Wrapper = styled.div`
  .b__content__variant10 {
    &__bar {
      display: grid;
      grid-template-columns: 1fr;
      background: var(--t-cp-base-white);
      border-radius: 18px;
      box-shadow: 0 20px 50px rgba(41, 22, 67, 0.12);
      overflow: hidden;
      @media (min-width: 768px) {
        grid-template-columns: repeat(2, 1fr);
      }
      @media (min-width: 1200px) {
        grid-template-columns: repeat(var(--facts-count, 4), 1fr);
      }
    }
    &__item {
      display: flex;
      gap: 14px;
      align-items: center;
      padding: 1.5rem 1.6rem;
      border-bottom: 1px solid #f0ebf3;
      @media (min-width: 1200px) {
        border-bottom: 0;
        border-right: 1px solid #f0ebf3;
        &:last-child {
          border-right: 0;
        }
      }
    }
    &__icon {
      flex: none;
      width: 46px;
      height: 46px;
      border-radius: 12px;
      background: #fff1e7;
      color: var(--t-primary-branding-color);
      display: grid;
      place-items: center;
      svg {
        width: 22px;
        height: 22px;
      }
    }
    &__value {
      display: block;
      font-family: var(--t-font-family-heading);
      font-weight: 600;
      font-size: 1.35rem;
      line-height: 1.2;
    }
    &__label {
      font-size: 0.9rem;
      opacity: 0.75;
    }
  }
`;

const ContentVariant10 = ({ data = {}, index }) => {
  const items = data.repeater || [];
  const overlap = stegaClean(data.overlap_previous);
  return (
    <Bounded
      id={data._key}
      type={data._type}
      scopedCss={data.scoped_css}
      index={index}
      className="b__content__variant10 relative"
    >
      <Wrapper>
        <div
          className="container relative u__z-index-1"
          style={overlap ? { marginTop: "-3rem" } : undefined}
        >
          <ConditionalBlurFade enabled={data.enable_animations} delay={0}>
            <div
              className="b__content__variant10__bar"
              style={{ "--facts-count": items.length || 4 }}
            >
              {items.map((item) => (
                <div className="b__content__variant10__item" key={item._key}>
                  {item.icon_svg && (
                    <div className="b__content__variant10__icon">
                      {parse(stegaClean(item.icon_svg))}
                    </div>
                  )}
                  <div>
                    <span className="b__content__variant10__value">
                      {item.value}
                    </span>
                    {item.label && (
                      <span className="b__content__variant10__label">
                        {item.label}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </ConditionalBlurFade>
        </div>
      </Wrapper>
    </Bounded>
  );
};

export default ContentVariant10;
