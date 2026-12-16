<script>
  import "./app.css";
  import Header from "../component/global/Header.svelte";
  import Footer from "../component/global/Footer.svelte";
</script>

<a class="skip" href="#main">Skip to content</a>
<Header />
<main id="main">
  <slot />
</main>
<Footer />
<div class="tabbar-space" aria-hidden="true"></div>
