<script lang="ts">
  import { page } from "$app/stores";
  import { absoluteUrl, SITE } from "$lib/site";
  import { jsonLd } from "$lib/seo/feeds";

  export let title: string = SITE.title;
  export let description: string = SITE.description;
  export let image: string = SITE.defaultImage;
  export let imageAlt: string = "Salman, full-stack engineer";
  export let type: "website" | "article" | "book" | "profile" = "website";
  export let canonical: string | undefined = undefined;
  export let schema: unknown = undefined;
  export let publishedTime: string | undefined = undefined;

  $: url = canonical ?? absoluteUrl($page.url.pathname);
  $: fullImage = absoluteUrl(image);
  $: ld = schema ? `<script type="application/ld+json">${jsonLd(schema)}</` + `script>` : "";
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={url} />
  <meta property="og:site_name" content="Salman" />
  <meta property="og:type" content={type} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={url} />
  <meta property="og:image" content={fullImage} />
  <meta property="og:image:alt" content={imageAlt} />
  {#if publishedTime}<meta property="article:published_time" content={publishedTime} />{/if}
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:site" content={SITE.twitterHandle} />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={fullImage} />
  {@html ld}
</svelte:head>
