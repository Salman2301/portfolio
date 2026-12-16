<script>
  import "./app.css";
  import Header from "../component/global/Header.svelte";
  import Footer from "../component/global/Footer.svelte";
</script>

<a class="skip-link" href="#main">Skip to content</a>
<Header />
<main id="main">
  <slot />
</main>
<Footer />
