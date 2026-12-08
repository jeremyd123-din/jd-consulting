"use client";
import styled from "styled-components";
import Image from "next/image";
import { siteAuthor } from "@/lib/author";

const Wrapper = styled.aside`
  &.c__author-box {
    display: flex;
    gap: 1.5rem;
    align-items: flex-start;
    margin-top: 3rem;
    padding: 1.5rem;
    border: 2px solid var(--t-border-color);
    border-radius: var(--t-global-image-border-radius, 12px);
    @media (max-width: 575px) {
      flex-direction: column;
    }
  }
  .c__author-box__photo {
    flex: 0 0 96px;
    width: 96px;
    height: 96px;
    border-radius: 50%;
    overflow: hidden;
    position: relative;
    img {
      object-fit: cover;
      object-position: 50% 30%;
    }
  }
  .c__author-box__label {
    margin: 0 0 0.25rem;
  }
  .c__author-box__name {
    margin: 0 0 0.75rem;
  }
  .c__author-box__bio {
    margin: 0 0 0.75rem;
  }
  .c__author-box__link {
    color: var(--t-primary-branding-color);
  }
`;

const AuthorBox = () => {
  return (
    <Wrapper className="c__author-box" aria-label="About the author">
      <div className="c__author-box__photo">
        <Image
          src={siteAuthor.image}
          alt={siteAuthor.name}
          fill={true}
          sizes="96px"
        />
      </div>
      <div>
        <p className="c__author-box__label u__small u__text-light">
          About the author
        </p>
        <p className="c__author-box__name u__h5 u__f-600">
          <a href={siteAuthor.aboutUrl}>{siteAuthor.name}</a>
        </p>
        <p className="c__author-box__bio">{siteAuthor.bio}</p>
        <a
          className="c__author-box__link"
          href={siteAuthor.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer me"
        >
          Connect with Jeremy on LinkedIn
        </a>
      </div>
    </Wrapper>
  );
};

export default AuthorBox;
