<template>
  <header class="site-header">
    <div class="container nav-row">
      <div class="brand"><router-link to="/">K-Cosmetic</router-link></div>
      <nav>
        <router-link to="/">홈</router-link>
        <router-link to="/products">상품</router-link>
        <router-link to="/about">회사소개</router-link>
        <router-link to="/contact">문의</router-link>
      </nav>
    </div>
  </header>
</template>

<script>
export default {
  name: 'Navbar'
}
</script>

<style scoped>
.site-header { background: #fff; border-bottom: 1px solid #eee; }
.nav-row { display: flex; align-items: center; justify-content: space-between; padding: 12px 0; }
.brand a { font-weight: 700; color: #e91e63; font-size: 1.1rem; }
nav a { margin-left: 12px; color: #333; }
</style>
