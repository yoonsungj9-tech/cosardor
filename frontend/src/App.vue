<template>
  <div id="app">
    <nav class="navbar">
      <div class="logo" @click="scrollTo('home')">
        <img class="logo-img" src="@/assets/logo.png" alt="COSARDOR logo">
        <span class="logo-text">COSARDOR</span>
      </div>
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
    <p class="highlight"><strong>COSARDOR</strong>는 과학적 혁신과 예술적 감각이 공존하는 프리미엄 뷰티 솔루션을 지향합니다.</p>
    <br>
    <p>우리는 고도의 R&D 역량을 통해 최상의 포뮬러를 개발하며,</p>
    <p>기획부터 생산까지 전 과정에서 브랜드의 가치를 완성하는 파트너십을 제공합니다.</p>
    <p>철저한 품질 관리를 통해 글로벌 시장을 리드하는 뷰티 비즈니스의 중심이 되겠습니다.</p>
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
    loadKakaoMap() {
      // 이미 로드된 경우 바로 초기화
      if (window.kakao && window.kakao.maps) {
        window.kakao.maps.load(() => this.initMap());
        return;
      }

      // 중복 로드 방지
      const scriptId = 'kakao-map-sdk';
      if (document.getElementById(scriptId)) return;

      const script = document.createElement('script');
      script.id = scriptId;
      script.src = 'https://dapi.kakao.com/v2/maps/sdk.js?appkey=f7fe92005ca62890bdb1f2edc77f2796&autoload=false&libraries=services';
      script.onload = () => {
        window.kakao.maps.load(() => this.initMap());
      };
      document.head.appendChild(script);
    },
    initMap() {
      const container = document.getElementById('map');
      if (!container || !window.kakao || !window.kakao.maps) return;

      const map = new window.kakao.maps.Map(container, {
        center: new window.kakao.maps.LatLng(37.275, 127.115), // 용인시 기흥구 근처
        level: 3
      });

      const geocoder = new window.kakao.maps.services.Geocoder();
      geocoder.addressSearch('경기도 용인시 기흥구 서천로201번길 14', (result, status) => {
        if (status !== window.kakao.maps.services.Status.OK) return;
        const coords = new window.kakao.maps.LatLng(result[0].y, result[0].x);
        map.setCenter(coords);

        const marker = new window.kakao.maps.Marker({
          map,
          position: coords
        });

        const infowindow = new window.kakao.maps.InfoWindow({
          content: '<div style="width:150px;text-align:center;padding:6px 0;">COSARDOR</div>'
        });
        infowindow.open(map, marker);
      });
    },
    scrollTo(id) {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    },
    sendInquiry() {
      alert('Your request has been submitted to COSARDOR.');
      this.form = { name: '', email: '', message: '' };
    }
  }
}
</script>

<style>
:root {
  /* 1. 배경색 수정: 화이트 대신 연한 로즈/샴페인 톤 사용 */
  --bg-soft-rose: #FDF2F0;       /* 전체 배경 (이미지 무드 반영) */
  --bg-section: #F9E4E1;         /* 섹션 구분 (조금 더 진한 핑크) */

  /* 2. 포인트 컬러: 이미지에서 추출한 메인 로즈골드 */
  --rose-gold: #B76E79;          
  
  /* 3. 새롭게 추가: 이미지 스타일의 그라데이션 변수 */
  --rose-gold-grad: linear-gradient(to right, #B76E79, #E0B078, #F9E4E1);

  /* 4. 본문 색상: 로즈골드와 잘 어울리는 다크 브라운으로 수정 */
  --text-dark: #3E3636;          
}

* { margin: 0; padding: 0; box-sizing: border-box; }
html { scroll-behavior: smooth; } /* 브라우저 기본 부드러운 스크롤 */
body {
  background-color: var(--bg-soft-rose);
  color: var(--text-dark);
  font-family: 'Montserrat', 'Noto Sans KR', sans-serif;
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased; /* 글자를 더 매끄럽게 */
}

/* 로고와 브랜드 이름은 더 굵고 넓게 (Luxury 느낌) */
.logo, .brand-name {
  font-family: 'Montserrat', sans-serif;
  font-weight: 900;
  letter-spacing: 0.2em; /* 자간을 넓히면 훨씬 고급스럽습니다 */
  text-transform: uppercase;
}
.logo { display: flex; align-items: center; gap: 10px; }
.logo-img { height: 32px; width: auto; object-fit: contain; }
.logo-text { color: var(--rose-gold); font-size: 1.1rem; letter-spacing: 0.18em; }

/* 섹션 제목 */
.section-title {
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  font-size: 2.2rem;
  letter-spacing: 5px;
  color: var(--rose-gold);
}

/* 본문 설명 (가독성 강조) */
.text-box p, .desc, .info-text {
  font-family: 'Noto Sans KR', sans-serif;
  font-weight: 300; /* 얇은 폰트가 세련되어 보입니다 */
  line-height: 1.8;
  letter-spacing: -0.02em;
}

/* 네비게이션 */
.navbar { display: flex; justify-content: space-between; align-items: center; padding: 0 8%; height: 80px; background: rgba(255,255,255,0.95); position: fixed; width: 100%; top: 0; z-index: 1000; border-bottom: 1px solid #eee; }
.logo { font-size: 1.6rem; font-weight: 900; color: var(--rose-gold); letter-spacing: 3px; cursor: pointer; }
.menu { display: flex; list-style: none; gap: 30px; }
.menu li { font-size: 0.8rem; font-weight: 700; cursor: pointer; letter-spacing: 1px; transition: 0.3s; }
.menu li:hover { color: var(--rose-gold); }

/* 공통 섹션 스타일 */
.full-section { min-height: 100vh; padding-top: 100px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; }
.content-section { padding: 120px 10%; background-color: #ffffff; }
.bg-light { background-color: var(--bg-section) !important;}
.section-title { color: var(--rose-gold);
  text-shadow: 1px 1px 2px rgba(0,0,0,0.08); /* 미세한 그림자로 가독성 향상 */}

/* 섹션별 상세 스타일 */
.hero { background: linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=1470&auto=format&fit=crop'); background-size: cover; background-position: center; color: white; }
.brand-name { font-size: 5rem; letter-spacing: 12px; }
.divider { width: 60px; height: 1px; background: white; margin: 30px auto; }
.btn-outline { padding: 15px 45px; background: transparent; border: 1px solid white; color: white; cursor: pointer; transition: 0.3s; font-weight: bold; }
.btn-outline:hover { background: white; color: var(--rose-gold); }

.business-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 30px; width: 100%; }
.b-card { padding: 40px; border: none; background: #ffffff; border-bottom: 3px solid var(--rose-gold);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.06); }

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
.map-placeholder { aspect-ratio: 1 / 1; width: 100%; max-width: 600px; background: #333; margin: 30px auto; display: flex; align-items: center; justify-content: center; }
</style>