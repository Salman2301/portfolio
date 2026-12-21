// Recommendations from LinkedIn and five-star Fiverr reviews, copied word for word.
// Add one only as it reads at its source, with the name and date the source shows.

export interface Recommendation {
  name: string;
  /** The recommender's own LinkedIn headline. */
  headline: string;
  /** How LinkedIn describes the working relationship. */
  relation: string;
  /** The day LinkedIn dates it, YYYY-MM-DD. */
  date: string;
  /** Paragraphs are separated by a blank line (\n\n), as at the source. */
  text: string;
  /** Where it was written. */
  source: "LinkedIn" | "Fiverr";
}

/** Where the recommendations can be read at their source. */
export const RECOMMENDATIONS_URL = "https://www.linkedin.com/in/asalman2301/details/recommendations/";
export const SOURCE_URLS: Record<Recommendation["source"], string> = {
  LinkedIn: RECOMMENDATIONS_URL,
  Fiverr: "https://www.fiverr.com/salman2301",
};

export const RECOMMENDATIONS: Recommendation[] = [
  {
    name: "Dev Dalia",
    headline: "Founding Engineer | Building AI-powered products from zero to production",
    relation: "Dev worked with Salman on the same team",
    date: "2026-12-21",
    text: "He's thoughtful, dependable and easy to work with. Over time he contributed to almost every part of the product, from billing and chat to file sharing and the mobile app, and he was always willing to pick up whatever the team needed.\n\nWhat I appreciated most was his patience. He took on a long list of security, payment fixes and long pending mobile app, work that often goes unnoticed, and saw it through with real care. He brought the same care to the small details that make a product nicer to use.\n\nI really enjoyed working with him and learned from the way he approaches problems. Any team would be happy to have him.",
    source: "LinkedIn",
  },
  {
    name: "Mohammed Bahumaish",
    headline: "ML Engineer | Voice AI",
    relation: "Mohammed was senior to Salman but didn’t manage Salman directly",
    date: "2025-09-16",
    text: "I had the opportunity to work closely with Salman and was always impressed by his ability to handle pressure and solve complex technical problems. What truly stands out about Salman is his great attitude and collaborative spirit. He's always approachable and willing to help, making him a valuable and reliable team member. He's not only technically proficient but also a genuinely great person to work with.",
    source: "LinkedIn",
  },
  {
    name: "raulmercado145",
    headline: "Fiverr client, 5 stars",
    relation: "Hired Salman on Fiverr for Wix work",
    date: "2018-11-25",
    text: "Salman has to be one of the best Wix coders on the platform. I work with Wix and consistently look to him for help. If you need to add functionality to your website then rest easy making the order. Salman will deliver.",
    source: "Fiverr",
  },
  {
    name: "bluemindtrader",
    headline: "Fiverr client, 5 stars",
    relation: "Hired Salman on Fiverr for Wix work",
    date: "2018-10-02",
    text: "Extremelly knowledgeable and professional. He was able to deliver a very complex task for my Wix website that others here on Fiverr told me that it was impossible to do. I am very happy with the final results.",
    source: "Fiverr",
  },
  {
    name: "A Fiverr client",
    headline: "Fiverr client, 5 stars",
    relation: "Hired Salman on Fiverr to fix their site",
    date: "2018-12-13",
    text: "This guy is awesome. Had my site fixed super fast and did exactly what I needed. No communication errors or any lengthy explaining. Just went straight to work on it. Thanks again man!",
    source: "Fiverr",
  },
  {
    name: "trixlion1",
    headline: "Fiverr client, 5 stars",
    relation: "Hired Salman on Fiverr",
    date: "2018-11-15",
    text: "He was really quick to deliver and great to work with, really recommend him!",
    source: "Fiverr",
  },
];
