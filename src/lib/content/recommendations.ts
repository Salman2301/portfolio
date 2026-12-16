// Recommendations received on LinkedIn, copied word for word from the profile.
// Add one only as it reads there, with the name, headline and date LinkedIn shows.

export interface Recommendation {
  name: string;
  /** The recommender's own LinkedIn headline. */
  headline: string;
  /** How LinkedIn describes the working relationship. */
  relation: string;
  /** The day LinkedIn dates it, YYYY-MM-DD. */
  date: string;
  text: string;
}

/** Where the recommendations can be read at their source. */
export const RECOMMENDATIONS_URL = "https://www.linkedin.com/in/asalman2301/details/recommendations/";

export const RECOMMENDATIONS: Recommendation[] = [
  {
    name: "Mohammed Bahumaish",
    headline: "ML Engineer | Voice AI",
    relation: "Mohammed was senior to Salman but didn’t manage Salman directly",
    date: "2025-09-16",
    text: "I had the opportunity to work closely with Salman and was always impressed by his ability to handle pressure and solve complex technical problems. What truly stands out about Salman is his great attitude and collaborative spirit. He's always approachable and willing to help, making him a valuable and reliable team member. He's not only technically proficient but also a genuinely great person to work with.",
  },
];
