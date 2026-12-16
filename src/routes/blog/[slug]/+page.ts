import { error } from "@sveltejs/kit";
import { getPost, posts, renderPost } from "$lib/blog/posts";
import type { EntryGenerator, PageLoad } from "./$types";

export const entries: EntryGenerator = () => posts.map((p) => ({ slug: p.slug }));

export const load: PageLoad = ({ params }) => {
  const post = getPost(params.slug);
  if (!post) throw error(404, "Post not found");
  const { body, ...meta } = post;
  return { post: meta, html: renderPost(post) };
};
