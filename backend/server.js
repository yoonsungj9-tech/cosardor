// backend/server.js

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose'); // Mongoose import
require('dotenv').config(); // .env 파일 로드

console.log('--- 환경 변수 로드 상태 ---');
console.log('PORT:', process.env.PORT);
console.log('MONGODB_URI:', process.env.MONGODB_URI); // 이 값이 출력되는지 확인!
console.log('---------------------------');

const app = express();
const port = process.env.PORT || 5000;

// 미들웨어 설정
app.use(cors()); 
app.use(express.json());

// ------------------------------------------------------------------
// ⭐ MongoDB 연결 설정 ⭐
// ------------------------------------------------------------------
const uri = process.env.MONGODB_URI; // .env 파일에서 URI 가져오기
mongoose.connect(uri)
    .then(() => console.log('MongoDB connection successful!')) // 성공 시 메시지
    .catch(err => console.error('MongoDB connection failed:', err)); // 실패 시 메시지

// API 라우팅 예시 (나중에 여기에 제품 관련 API가 추가됩니다)
app.get('/', (req, res) => {
    res.send('Cosmetic Backend Server is running and connected to DB!');
});

// backend/server.js 에 추가
const Product = require('./models/product'); // 방금 만든 모델 가져오기

// 서버가 연결되면 샘플 데이터 하나 저장해보기 (테스트용)
async function seedData() {
    try {
        const existing = await Product.findOne({ name: '촉촉 수분 크림' });
        if (!existing) {
            const sampleProduct = new Product({
                name: '촉촉 수분 크림',
                price: 25000,
                description: '피부를 촉촉하게 만들어주는 수분 크림입니다.',
                imageUrl: 'https://via.placeholder.com/150',
                category: '스킨케어'
            });
            await sampleProduct.save();
            console.log('✅ 샘플 상품 데이터가 저장되었습니다!');
        }
    } catch (err) {
        console.error('❌ 데이터 저장 실패:', err);
    }
}

// DB 연결 성공 후 실행되도록 mongoose.connect 부분의 .then 안에 seedData()를 넣습니다.
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('✅ MongoDB 연결 성공!');
        seedData(); // 데이터 저장 함수 실행
    })

// 모든 상품 정보를 가져오는 API
app.get('/api/products', async (req, res) => {
    try {
        const products = await Product.find(); // DB에서 모든 상품 조회
        res.json(products); // 프론트엔드에 JSON 형식으로 전송
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});
    
// 서버 리스닝
app.listen(port, () => {
    console.log(`Server is running on port: ${port}`);
    console.log(`Access server at http://localhost:${port}`);
});