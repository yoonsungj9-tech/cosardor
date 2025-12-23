<template>
  <div id="app">
    <nav class="navbar">
      <div class="logo" @click="scrollTo('home')">COSARDOR</div>
      <ul class="menu">
        <li @click="scrollTo('company')">COMPANY</li>
        <li @click="scrollTo('business')">BUSINESS</li>
        <li @click="scrollTo('portfolio')">PORTFOLIO</li>
        <li @click="scrollTo('notice')">NOTICE</li>
        <li @click="scrollTo('consulting')">CONSULTING</li>
        <li @click="scrollTo('location')">LOCATION</li>
      </ul>
    </nav>

    <header id="home" class="full-section hero">
      <div class="hero-content">
        <h1 class="brand-name">COSARDOR</h1>
        <p class="slogan">Premium Beauty Solution & Creative Artistry</p>
        <div class="divider"></div>
        <button class="btn-outline" @click="scrollTo('company')">VIEW STORY</button>
      </div>
    </header>

    <section id="company" class="full-section content-section">
      <h2 class="section-title">COMPANY</h2>
      <div class="text-box">
        <p>COSARDOR는 단순한 화장품을 넘어, 예술적 감각과 과학적 혁신을 결합합니다.</p>
        <p>우리는 모든 사람이 자신만의 고유한 아름다움을 발견할 수 있도록 돕습니다.</p>
      </div>
    </section>

    <section id="business" class="full-section content-section bg-light">
      <h2 class="section-title">BUSINESS</h2>
      <div class="business-grid">
        <div class="b-card"><h3>R&D Center</h3><p>독자적 성분 연구</p></div>
        <div class="b-card"><h3>Global Export</h3><p>전 세계 20개국 수출</p></div>
        <div class="b-card"><h3>Brand Design</h3><p>브랜딩 컨설팅</p></div>
      </div>
    </section>

    <section id="portfolio" class="full-section content-section">
      <h2 class="section-title">PORTFOLIO</h2>
      <div class="gallery-grid">
        <div class="gallery-item" v-for="n in 3" :key="n">
          <div class="image-box">PRODUCT {{ n }}</div>
          <h3>Collection {{ n }}</h3>
        </div>
      </div>
    </section>

    <section id="notice" class="full-section content-section bg-light">
      <h2 class="section-title">NOTICE</h2>
      <ul class="notice-list">
        <li><span>2025.12.24</span> 2026 신규 라인업 런칭 안내</li>
        <li><span>2025.12.10</span> 글로벌 뷰티 엑스포 참가 소식</li>
        <li><span>2025.11.20</span> COSARDOR 공식 홈페이지 리뉴얼</li>
      </ul>
    </section>

    <section id="consulting" class="full-section content-section">
      <h2 class="section-title">CONSULTING</h2>
      <div class="contact-container">
        <p>전문적인 뷰티 비즈니스 컨설팅을 경험해 보세요.</p>
        <div class="inquiry-form">
          <input type="text" placeholder="Name / Company" v-model="form.name">
          <input type="email" placeholder="Email" v-model="form.email">
          <textarea placeholder="Tell us about your project" rows="4" v-model="form.message"></textarea>
          <button @click="sendInquiry" class="btn-submit">SUBMIT REQUEST</button>
        </div>
      </div>
    </section>

    <footer id="location" class="footer-section">
      <div class="footer-content">
        <h2 class="section-title white">LOCATION</h2>
        <div id="map" class="map-placeholder"></div>
        <p>경기도 용인시 기흥구 서천로201번길 14, 프리미엄원희캐슬 기흥서천 330, 341, 343, 344호</p>
        <p>Tel: 010-3687-6993 | Email: cosardor@naver.com</p>
        <div class="copyright">© 2025 COSARDOR. All Rights Reserved.</div>
      </div>
    </footer>
  </div>
</template>

<script>
/* global kakao */
export default {
  data() {
    return {
      form: { name: '', email: '', message: '' }
    }
  },
  mounted() {
    this.loadKakaoMap();
  },
  methods: {
    // 부드러운 화면 전환(스크롤) 함수
    scrollTo(id) {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    },
    sendInquiry() {
      alert('Your request has been submitted to COSARDOR.');
      this.form = { name: '', email: '', message: '' };
    },
    loadKakaoMap() {
      // 카카오맵 API 스크립트 로드
      const script = document.createElement('script');
      script.src = 'https://dapi.kakao.com/v2/maps/sdk.js?appkey=f7fe92005ca62890bdb1f2edc77f2796&libraries=services';
      script.onload = () => {
        this.initMap();
      };
      document.head.appendChild(script);
    },
    initMap() {
      const container = document.getElementById('map');
      const options = {
        center: new kakao.maps.LatLng(37.275, 127.115), // 용인시 기흥구 근처 좌표 (대략)
        level: 3
      };
      const map = new kakao.maps.Map(container, options);

      // 주소로 좌표 검색
      const geocoder = new kakao.maps.services.Geocoder();
      geocoder.addressSearch('경기도 용인시 기흥구 서천로201번길 14', (result, status) => {
        if (status === kakao.maps.services.Status.OK) {
          const coords = new kakao.maps.LatLng(result[0].y, result[0].x);
          map.setCenter(coords);

          const marker = new kakao.maps.Marker({
            map: map,
            position: coords
          });

          const infowindow = new kakao.maps.InfoWindow({
            content: '<div style="width:150px;text-align:center;padding:6px 0;">COSARDOR</div>'
          });
          infowindow.open(map, marker);
        }
      });
    }
  }
}
</script>

<style>
:root {
  --rose-gold: #b76e79;
  --text-dark: #2c2c2c;
}

* { margin: 0; padding: 0; box-sizing: border-box; }
html { scroll-behavior: smooth; } /* 브라우저 기본 부드러운 스크롤 */
body { font-family: 'Playfair Display', serif; color: var(--text-dark); overflow-x: hidden; }

/* 네비게이션 */
.navbar { display: flex; justify-content: space-between; align-items: center; padding: 0 8%; height: 80px; background: rgba(255,255,255,0.95); position: fixed; width: 100%; top: 0; z-index: 1000; border-bottom: 1px solid #eee; }
.logo { font-size: 1.6rem; font-weight: 900; color: var(--rose-gold); letter-spacing: 3px; cursor: pointer; }
.menu { display: flex; list-style: none; gap: 30px; }
.menu li { font-size: 0.8rem; font-weight: 700; cursor: pointer; letter-spacing: 1px; transition: 0.3s; }
.menu li:hover { color: var(--rose-gold); }

/* 공통 섹션 스타일 */
.full-section { min-height: 100vh; padding-top: 100px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; }
.content-section { padding: 120px 10%; }
.bg-light { background-color: #fdfaf9; }
.section-title { font-size: 2.5rem; letter-spacing: 6px; margin-bottom: 50px; color: var(--rose-gold); }

/* 섹션별 상세 스타일 */
.hero { background: linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=1470&auto=format&fit=crop'); background-size: cover; background-position: center; color: white; }
.brand-name { font-size: 5rem; letter-spacing: 12px; }
.divider { width: 60px; height: 1px; background: white; margin: 30px auto; }
.btn-outline { padding: 15px 45px; background: transparent; border: 1px solid white; color: white; cursor: pointer; transition: 0.3s; font-weight: bold; }
.btn-outline:hover { background: white; color: var(--rose-gold); }

.business-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 30px; width: 100%; }
.b-card { padding: 40px; border: 1px solid #eee; background: white; border-bottom: 3px solid var(--rose-gold); }

.gallery-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px; width: 100%; }
.image-box { height: 300px; background: #eee; display: flex; align-items: center; justify-content: center; color: #999; margin-bottom: 15px; }

.notice-list { list-style: none; width: 100%; max-width: 800px; text-align: left; }
.notice-list li { padding: 20px; border-bottom: 1px solid #eee; display: flex; gap: 20px; }
.notice-list li span { color: var(--rose-gold); font-weight: bold; }

.inquiry-form { display: flex; flex-direction: column; gap: 15px; width: 100%; max-width: 600px; }
.inquiry-form input, .inquiry-form textarea { padding: 15px; border: 1px solid #ddd; outline: none; }
.btn-submit { padding: 18px; background: var(--rose-gold); color: white; border: none; font-weight: bold; cursor: pointer; letter-spacing: 2px; }

.footer-section { padding: 100px 8% 50px; background: #1a1a1a; color: #888; text-align: center; }
.section-title.white { color: #fff; }
.map-placeholder { height: 300px; background: #333; margin: 30px 0; display: flex; align-items: center; justify-content: center; }
</style>