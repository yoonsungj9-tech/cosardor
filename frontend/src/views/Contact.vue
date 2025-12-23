<template>
  <div class="container">
    <h2>Contact Us</h2>
    <form class="contact-form" @submit.prevent="submit">
      <div>
        <label>이름</label>
        <input v-model="name" required />
      </div>
      <div>
        <label>이메일</label>
        <input v-model="email" type="email" required />
      </div>
      <div>
        <label>메시지</label>
        <textarea v-model="message" required></textarea>
      </div>
      <button type="submit">전송</button>
    </form>
  </div>
</template>

<script>
export default {
  name: 'ContactView',
  data() {
    return { name: '', email: '', message: '' }
  },
  methods: {
    submit() {
      alert('메시지가 전송되었습니다 (데모).')
      this.name = this.email = this.message = ''
    }
  }
}
</script>

<style scoped>
.contact-form { max-width: 600px; display: grid; gap: 10px; }
.contact-form label { display: block; margin-bottom: 6px; }
.contact-form input, .contact-form textarea { width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 6px; }
.contact-form button { background: #e91e63; color: #fff; padding: 10px 14px; border: none; border-radius: 6px; }
</style>
