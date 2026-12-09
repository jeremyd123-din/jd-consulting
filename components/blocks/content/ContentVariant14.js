"use client";
import Bounded from "@/components/wrappers/Bounded";
import styled from "styled-components";
import Heading from "@/components/ui/Heading";
import Description from "@/components/ui/Description";
import RichtextField from "@/components/ui/RichtextField";
import { ConditionalBlurFade } from "@/components/ui/RevealAnimations";

// Numbered steps: centered heading, then numbered steps in a row on desktop
// (stacked on mobile), with optional rich text underneath.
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
  .b__content__variant14 {
    &__steps {
      list-style: none;
      margin: 2.5rem 0 0;
      padding: 0;
      display: grid;
      grid-template-columns: 1fr;
      gap: 1.5rem;
      position: relative;
      @media (min-width: 992px) {
        grid-template-columns: repeat(var(--steps-count, 5), 1fr);
        &:before {
          content: "";
          position: absolute;
          top: 27px;
          left: 8%;
          right: 8%;
          height: 2px;
          background: repeating-linear-gradient(
            90deg,
            var(--t-primary-branding-color) 0 8px,
            transparent 8px 16px
          );
        }
      }
    }
    &__step {
      position: relative;
      display: flex;
      gap: 1rem;
      @media (min-width: 992px) {
        display: block;
        text-align: center;
      }
    }
    &__num {
      flex: none;
      width: 56px;
      height: 56px;
      border-radius: 50%;
      background: var(--t-primary-branding-color);
      color: #fff;
      font-family: var(--t-font-family-heading);
      font-size: 1.35rem;
      font-weight: 700;
      display: grid;
      place-items: center;
      position: relative;
      @media (min-width: 992px) {
        margin: 0 auto 1.1rem;
      }
    }
    &__step-heading {
      font-family: var(--t-font-family-heading);
      font-weight: 600;
      font-size: 1.15rem;
      margin-bottom: 0.3rem;
    }
    &__step-text {
      font-size: 0.95rem;
      opacity: 0.8;
      margin: 0;
    }
    &__footer {
      margin-top: 2.5rem;
      text-align: center;
    }
  }
`;

const ContentVariant14 = ({ data = {}, index }) => {
  const steps = data.repeater || [];
  return (
    <Bounded
      id={data._key}
      type={data._type}
      scopedCss={data.scoped_css}
      index={index}
      className="b__content__variant14 overflow-hidden relative"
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
            <ol
              className="b__content__variant14__steps"
              style={{ "--steps-count": steps.length || 5 }}
            >
              {steps.map((step, i) => (
                <li className="b__content__variant14__step" key={step._key}>
                  <div className="b__content__variant14__num" aria-hidden="true">
                    {i + 1}
                  </div>
                  <div>
                    <div className="b__content__variant14__step-heading">{step.heading}</div>
                    {step.description && (
                      <p className="b__content__variant14__step-text">{step.description}</p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
            {data.footer && (
              <div className="b__content__variant14__footer">
                <RichtextField className="u__h6" content={data.footer} />
              </div>
            )}
          </ConditionalBlurFade>
        </div>
      </Wrapper>
    </Bounded>
  );
};

export default ContentVariant14;
