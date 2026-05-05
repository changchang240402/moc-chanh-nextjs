// Mock data for nutritional products and functional beverages
export interface Product {
  id: string;
  name: string;
  category: 'supplement' | 'beverage' | 'powder' | 'tea' | 'other';
  description: string;
  price: number;
  benefits: string[];
  source: string; // Natural source
  image?: string;
  inStock: boolean;
  rating: number;
  reviews: number;
}

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Trà Ginger & Turmeric Organic',
    category: 'tea',
    description: 'Hỗn hợp thảo dược chống viêm với các gia vị ấm áp. Hoàn hảo cho tiêu hóa và hỗ trợ miễn dịch.',
    price: 125000,
    benefits: ['Chống viêm', 'Hỗ trợ tiêu hóa', 'Tăng miễn dịch', 'Ấm cơ thể'],
    source: 'Ginger hữu cơ, turmeric, hạt tiêu đen',
    inStock: true,
    rating: 4.8,
    reviews: 234,
  },
  {
    id: '2',
    name: 'Bột Protein Spirulina',
    category: 'powder',
    description: 'Bột tảo spirulina tinh khiết chứa đầy đủ protein thực vật và các chất dinh dưỡng.',
    price: 280000,
    benefits: ['Protein thực vật', 'Giải độc', 'Tăng năng lượng', 'Giàu khoáng chất'],
    source: 'Tảo spirulina từ nguồn nước nguyên sơ',
    inStock: true,
    rating: 4.6,
    reviews: 189,
  },
  {
    id: '3',
    name: 'Thức Uống Wellness Mật Ong & Chanh',
    category: 'beverage',
    description: 'Thức uống năng lượng tự nhiên với mật ong nguyên chất và nước cơm tươi. Sảng khoái và bổ dưỡng.',
    price: 95000,
    benefits: ['Năng lượng tự nhiên', 'Giàu Vitamin C', 'Dịu nhẹ', 'Cấp nước'],
    source: 'Mật ong nguyên chất, chanh tươi, nước suối',
    inStock: true,
    rating: 4.7,
    reviews: 312,
  },
  {
    id: '4',
    name: 'Chiết Xuất Rễ Ashwagandha',
    category: 'supplement',
    description: 'Chiết xuất ashwagandha cao cấp để giảm căng thẳng và hỗ trợ adaptogenic.',
    price: 165000,
    benefits: ['Giảm căng thẳng', 'Adaptogenic', 'Chất lượng giấc ngủ', 'Cân bằng tâm trạng'],
    source: 'Rễ ashwagandha hữu cơ từ Ấn Độ',
    inStock: true,
    rating: 4.9,
    reviews: 267,
  },
  {
    id: '5',
    name: 'Bột Trà Matcha Xanh',
    category: 'powder',
    description: 'Matcha cấp độ lễ nghi cao cấp từ Nhật Bản. Giàu chất chống oxy hóa và L-theanine.',
    price: 245000,
    benefits: ['Chất chống oxy hóa', 'Năng lượng bền vững', 'Tập trung lạnh', 'Tăng tốc độ chuyển hóa'],
    source: 'Lá trà xanh Nhật Bản (trồng trong bóng mát)',
    inStock: true,
    rating: 4.8,
    reviews: 456,
  },
  {
    id: '6',
    name: 'Collagen Nước Xương',
    category: 'powder',
    description: 'Bột nước xương từ bò ăn cỏ cho sức khỏe khớp, da và ruột.',
    price: 310000,
    benefits: ['Hỗ trợ khớp', 'Sức khỏe da', 'Chữa lành ruột', 'Tăng collagen'],
    source: 'Xương bò ăn cỏ, thảo dược hữu cơ',
    inStock: true,
    rating: 4.7,
    reviews: 198,
  },
  {
    id: '7',
    name: 'Thanh Năng Lượng Goji & Dates',
    category: 'other',
    description: 'Thanh ăn vặt giàu chất dinh dưỡng với quả goji, dates và hạt. Không có đường bổ sung.',
    price: 35000,
    benefits: ['Năng lượng nhanh', 'Chất chống oxy hóa', 'Ngọt tự nhiên', 'Giàu chất dinh dưỡng'],
    source: 'Quả goji, dates, hạnh nhân, óc chó',
    inStock: true,
    rating: 4.6,
    reviews: 523,
  },
  {
    id: '8',
    name: 'Bột Lá Moringa',
    category: 'powder',
    description: 'Bột siêu thực phẩm với hồ sơ dinh dưỡng ngoài lệ. Chứa hơn 90 chất dinh dưỡng.',
    price: 185000,
    benefits: ['Dinh dưỡng hoàn chỉnh', 'Tăng năng lượng', 'Hỗ trợ miễn dịch', 'Chống viêm'],
    source: 'Lá moringa hữu cơ từ Đông Nam Á',
    inStock: true,
    rating: 4.8,
    reviews: 341,
  },
  {
    id: '9',
    name: 'Thức Uống Thể Thao Nước Dừa',
    category: 'beverage',
    description: 'Thay thế chất điện giải tự nhiên với nước dừa tinh khiết. Hoàn hảo để cấp nước.',
    price: 55000,
    benefits: ['Chất điện giải', 'Cấp nước tự nhiên', 'Phục hồi năng lượng', 'Giàu khoáng chất'],
    source: 'Nước dừa non, muối biển, lime',
    inStock: true,
    rating: 4.7,
    reviews: 287,
  },
  {
    id: '10',
    name: 'Thực Phẩm Bổ Sung Rhodiola & Lion\'s Mane',
    category: 'supplement',
    description: 'Công thức kép adaptogenic để chức năng nhận thức và khả năng phục hồi stress.',
    price: 220000,
    benefits: ['Rõ ràng tinh thần', 'Giảm căng thẳng', 'Tăng cường tập trung', 'Hỗ trợ nhận thức'],
    source: 'Rễ rhodiola rosea, nấm Lion\'s Mane',
    inStock: true,
    rating: 4.9,
    reviews: 178,
  },
  {
    id: '11',
    name: 'Hỗn Hợp Hạt Chia & Hạt Lanh',
    category: 'other',
    description: 'Hỗn hợp hạt giàu Omega-3 để bổ sung dinh dưỡng. Thêm vào sinh tố hoặc sữa chua.',
    price: 75000,
    benefits: ['Axit béo Omega-3', 'Sức khỏe tiêu hóa', 'Hỗ trợ tim', 'Chất xơ cao'],
    source: 'Hạt chia hữu cơ, hạt lanh',
    inStock: true,
    rating: 4.8,
    reviews: 402,
  },
  {
    id: '12',
    name: 'Trà Rose Hip & Hibiscus',
    category: 'tea',
    description: 'Hỗn hợp trà thảo dược sôi động với Vitamin C và chất chống oxy hóa. Tự nhiên có vị chua và sảng khoái.',
    price: 105000,
    benefits: ['Tăng cường Vitamin C', 'Chất chống oxy hóa', 'Hỗ trợ miễn dịch', 'Sảng khoái'],
    source: 'Quả Rose Hip, hoa Hibiscus',
    inStock: true,
    rating: 4.6,
    reviews: 215,
  },
];

// Helper function to get products by category
export function getProductsByCategory(category: Product['category']): Product[] {
  return mockProducts.filter((product) => product.category === category);
}

// Helper function to search products
export function searchProducts(query: string): Product[] {
  const lowerQuery = query.toLowerCase();
  return mockProducts.filter(
    (product) =>
      product.name.toLowerCase().includes(lowerQuery) ||
      product.description.toLowerCase().includes(lowerQuery) ||
      product.benefits.some((benefit) => benefit.toLowerCase().includes(lowerQuery))
  );
}

// Helper function to get top rated products
export function getTopRatedProducts(limit: number = 5): Product[] {
  return [...mockProducts].sort((a, b) => b.rating - a.rating).slice(0, limit);
}
