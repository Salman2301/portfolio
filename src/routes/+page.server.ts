import { parseContributions, type Contributions } from "$lib/github/contributions";
import { SITE } from "$lib/site";

// Read once, when the site is built; the heatmap is as fresh as the last deploy.
export async function load({ fetch }): Promise<{ contributions: Contributions }> {
  const user = SITE.social.github.replace(/\/$/, "").split("/").pop();
  try {
    const res = await fetch(`https://github.com/users/${user}/contributions`);
    if (!res.ok) throw new Error(String(res.status));
    return { contributions: parseContributions(await res.text()) };
  } catch {
    return { contributions: { total: 0, days: [] } };
  }
}
