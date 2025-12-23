// backend/models/Product.js
const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
    name: { type: String, required: true },    // 상품 이름
    price: { type: Number, required: true },   // 가격
    description: { type: String },             // 설명
    imageUrl: { type: String },                // 상품 이미지 주소
    category: { type: String },                // 카테고리 (스킨, 로션 등)
    createdAt: { type: Date, default: Date.now } // 등록 시간
});

module.exports = mongoose.model('Product', ProductSchema);