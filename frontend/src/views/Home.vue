<template>
  <div class="container home-hero">
    <section>
      <h1>Welcome to K-Cosmetic</h1>
      <p>Premium Korean skincare and makeup products curated for radiant skin.</p>
      <router-link to="/products" class="cta">상품 보기</router-link>
    </section>
    <section class="features">
      <div class="feature">자연 성분</div>
      <div class="feature">저자극 포뮬러</div>
      <div class="feature">빠른 배송</div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'HomeView'
}
</script>

<style scoped>
.home-hero { text-align: center; padding: 40px 0; background: #E8B4B8; color: #fff; }
.home-hero h1 { font-size: 2.2rem; margin-bottom: 8px; }
.home-hero p { margin-bottom: 16px; }
.cta { display: inline-block; background: #e91e63; color: #fff; padding: 10px 16px; border-radius: 6px; }
.features { display: flex; justify-content: center; gap: 12px; margin-top: 28px; }
.feature { background: rgba(255,255,255,0.1); padding: 14px 18px; border-radius: 8px; box-shadow: 0 1px 4px rgba(0,0,0,0.06); color: #fff; }
</style>
