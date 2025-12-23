<template>
  <footer class="site-footer">
    <div class="container">
      <p>© {{ new Date().getFullYear() }} K-Cosmetic. All rights reserved.</p>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'AppFooter'
}
</script>

<style scoped>
.site-footer { border-top: 1px solid #eee; padding: 20px 0; text-align: center; color: #777; }
</style>
