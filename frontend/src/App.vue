<template>
  <div id="app">
    <Navbar />
    <main>
      <router-view />
    </main>
    <AppFooter />
  </div>
</template>

<script>
import Navbar from './components/Navbar.vue'
import AppFooter from './components/Footer.vue'

export default {
  components: {
    Navbar,
    AppFooter
  }
}
</script>

<style>
/* 전역 기본 스타일 - 레이아웃 관련 */
html, body, #app { height: 100%; margin: 0; }
body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial; color: #333; }
main { padding: 20px; min-height: calc(100vh - 140px); }

/* 앵커(링크) 밑줄 제거 - 전역 적용 */
a, a:link, a:visited, a:hover, a:active {
  text-decoration: none;
  color: inherit;
}

/* 기본 utility */
.container { max-width: 1100px; margin: 0 auto; }
</style>