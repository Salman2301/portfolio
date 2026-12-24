// schema.org JSON-LD objects for search engines and AI assistants.
import { absoluteUrl, SITE } from "../site";
import { BOOK } from "../content/book";
import type { PostMeta } from "../blog/parse";

export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE.name,
    alternateName: SITE.fullName,
    url: SITE.url,
    email: `mailto:${SITE.email}`,
    jobTitle: SITE.role,
    worksFor: { "@type": "Organization", name: SITE.company, url: SITE.companyLink },
    sameAs: [SITE.social.github, SITE.social.linkedin, SITE.social.twitter, SITE.social.devto, SITE.social.terminal],
    knowsAbout: ["TypeScript", "Svelte", "React", "Next.js", "Node.js", "PostgreSQL", "End-to-end testing", "MCP", "AI agents", "LLM evals"],
  };
}

export function bookSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Book",
    name: BOOK.title,
    alternativeHeadline: BOOK.subtitle,
    author: { "@type": "Person", name: BOOK.author, url: SITE.url },
    url: absoluteUrl("/book"),
    image: absoluteUrl(BOOK.cover),
    description: BOOK.blurb,
    numberOfPages: BOOK.pages,
    bookFormat: "https://schema.org/EBook",
    inLanguage: "en",
    offers: {
      "@type": "Offer",
      price: BOOK.priceValue,
      priceCurrency: BOOK.currency,
      url: BOOK.buyUrl,
      availability: "https://schema.org/InStock",
    },
  };
}

export function postSchema(post: PostMeta) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { "@type": "Person", name: SITE.name, url: SITE.url },
    url: absoluteUrl(`/blog/${post.slug}`),
    mainEntityOfPage: post.canonical ?? absoluteUrl(`/blog/${post.slug}`),
    image: post.image ? absoluteUrl(post.image) : absoluteUrl(SITE.defaultImage),
    keywords: post.tags.join(", "),
  };
}
