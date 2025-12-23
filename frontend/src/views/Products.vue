<template>
  <div class="container">
    <h2>상품 목록</h2>
    <div v-if="products.length > 0" class="product-grid">
      <div v-for="product in products" :key="product._id" class="product-card">
        <div class="image-box">
          <img :src="product.imageUrl || 'https://via.placeholder.com/150'" alt="상품 이미지">
        </div>
        <div class="info">
          <h3>{{ product.name }}</h3>
          <p class="desc">{{ product.description }}</p>
          <p class="price">{{ product.price.toLocaleString() }}원</p>
          <span class="category">{{ product.category }}</span>
        </div>
      </div>
    </div>
    <div v-else class="loading">
      <p>상품 정보를 불러오는 중입니다...</p>
    </div>
  </div>
</template>

<script>
import axios from 'axios'

export default {
  name: 'ProductsView',
  data() {
    return {
      products: []
    }
  },
  mounted() {
    this.getProducts()
  },
  methods: {
    async getProducts() {
      try {
        const response = await axios.get('http://localhost:5000/api/products')
        this.products = response.data
      } catch (error) {
        console.error('데이터 로드 실패:', error)
      }
    }
  }
}
</script>

<style scoped>
.product-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 20px; padding: 20px 0; }
.product-card { border: 1px solid #eee; border-radius: 10px; overflow: hidden; box-shadow: 0 2px 5px rgba(0,0,0,0.06); background: #fff; }
.image-box img { width: 100%; height: 160px; object-fit: cover; }
.info { padding: 12px; text-align: left; }
.price { color: #e91e63; font-weight: 700; }
.category { font-size: 0.75rem; background: #f7f7f7; padding: 4px 6px; border-radius: 4px; }
</style>
