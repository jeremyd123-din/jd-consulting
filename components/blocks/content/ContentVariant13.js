"use client";
import Bounded from "@/components/wrappers/Bounded";
import styled from "styled-components";
import Image from "next/image";
import parse from "html-react-parser";
import { stegaClean } from "@sanity/client/stega";
import urlFor from "@/lib/imageUrlBuilder";
import Heading from "@/components/ui/Heading";
import Description from "@/components/ui/Description";
import { ConditionalBlurFade } from "@/components/ui/RevealAnimations";

// Dark band: heading, intro and small icon cards on the left, a photo on the
// right. Without a photo, the cards move to the right column.
const Wrapper = styled.div`
  color: #fff;
  .c__eyebrow {
    display: inline-block;
    font-size: 0.8rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--t-primary-branding-color);
    margin-bottom: 0.75rem;
  }
  .c__heading,
  .c__description {
    color: #fff;
  }
  .c__description {
    opacity: 0.85;
  }
  .b__content__variant13 {
    &__row {
      --bs-gutter-x: 2rem;
      --bs-gutter-y: 2rem;
      @media (min-width: 1200px) {
        --bs-gutter-x: 4rem;
      }
    }
    &__cards {
      display: grid;
      grid-template-columns: 1fr;
      gap: 1rem;
      @media (min-width: 576px) {
        grid-template-columns: 1fr 1fr;
      }
    }
    &__card {
      background: rgba(255, 255, 255, 0.07);
      border: 1px solid rgba(255, 255, 255, 0.14);
      border-radius: 14px;
      padding: 1.25rem;
      svg {
        width: 22px;
        height: 22px;
        color: var(--t-primary-branding-color);
      }
    }
    &__card-heading {
      font-family: var(--t-font-family-heading);
      font-weight: 600;
      font-size: 1.05rem;
      margin: 0.6rem 0 0.25rem;
    }
    &__card-text {
      font-size: 0.92rem;
      opacity: 0.85;
      margin: 0;
    }
    &__photo {
      position: relative;
      border-radius: 20px;
      overflow: hidden;
      aspect-ratio: 4 / 3;
      img {
        object-fit: cover;
      }
    }
  }
`;

const Cards = ({ items }) => (
  <div className="b__content__variant13__cards">
    {items.map((item) => (
      <div className="b__content__variant13__card" key={item._key}>
        {item.icon_svg && parse(stegaClean(item.icon_svg))}
        <div className="b__content__variant13__card-heading">{item.heading}</div>
        {item.description && (
          <p className="b__content__variant13__card-text">{item.description}</p>
        )}
      </div>
    ))}
  </div>
);

const ContentVariant13 = ({ data = {}, index }) => {
  const items = data.repeater || [];
  const hasImage = !!data.image?.asset;
  return (
    <Bounded
      id={data._key}
      type={data._type}
      scopedCss={data.scoped_css}
      index={index}
      className="b__content__variant13 overflow-hidden relative"
    >
      <Wrapper>
        <div className="container relative">
          <div className="row b__content__variant13__row items-center">
            <div className="col-lg-6">
              <ConditionalBlurFade enabled={data.enable_animations} delay={0}>
                {data.label && <span className="c__eyebrow">{data.label}</span>}
                <Heading tag={data.heading_tag || "h2"} className="u__h2">
                  {data.heading}
                </Heading>
                {data.description && (
                  <Description className="u__h6 mt-[0.75rem] mb-[1.75rem]">
                    {data.description}
                  </Description>
                )}
                {hasImage && <Cards items={items} />}
              </ConditionalBlurFade>
            </div>
            <div className="col-lg-6">
              <ConditionalBlurFade enabled={data.enable_animations} delay={0.1}>
                {hasImage ? (
                  <div className="b__content__variant13__photo">
                    <Image
                      src={urlFor(data.image).width(1200).url()}
                      alt={data.image?.alt || ""}
                      fill
                      sizes="(min-width: 992px) 50vw, 100vw"
                    />
                  </div>
                ) : (
                  <Cards items={items} />
                )}
              </ConditionalBlurFade>
            </div>
          </div>
        </div>
      </Wrapper>
    </Bounded>
  );
};

export default ContentVariant13;
