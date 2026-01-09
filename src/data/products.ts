export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  categorySlug: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  description: string;
  features: string[];
  colors: string[];
  coverage: string;
  dryTime: string;
  finish: string;
  isNew?: boolean;
  isBestSeller?: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  productCount: number;
}

export const categories: Category[] = [
  {
    id: "1",
    name: "Sơn Nội Thất",
    slug: "son-noi-that",
    description: "Các loại sơn cao cấp dành cho không gian nội thất, tạo nên vẻ đẹp sang trọng cho ngôi nhà của bạn.",
    image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=800",
    productCount: 24,
  },
  {
    id: "2",
    name: "Sơn Ngoại Thất",
    slug: "son-ngoai-that",
    description: "Sơn bền màu, chống thấm và chống nấm mốc cho mặt ngoài công trình.",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800",
    productCount: 18,
  },
  {
    id: "3",
    name: "Sơn Chống Thấm",
    slug: "son-chong-tham",
    description: "Giải pháp chống thấm hiệu quả cho mọi bề mặt công trình.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800",
    productCount: 12,
  },
  {
    id: "4",
    name: "Sơn Công Nghiệp",
    slug: "son-cong-nghiep",
    description: "Sơn chuyên dụng cho các công trình công nghiệp và nhà xưởng.",
    image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800",
    productCount: 15,
  },
  {
    id: "5",
    name: "Sơn Gỗ & Kim Loại",
    slug: "son-go-kim-loai",
    description: "Bảo vệ và làm đẹp các bề mặt gỗ và kim loại.",
    image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800",
    productCount: 20,
  },
  {
    id: "6",
    name: "Sơn Trang Trí",
    slug: "son-trang-tri",
    description: "Sơn hiệu ứng đặc biệt tạo điểm nhấn cho không gian.",
    image: "https://images.unsplash.com/photo-1525909002-1b05e0c869d8?w=800",
    productCount: 16,
  },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Sơn Nội Thất Cao Cấp Premium",
    slug: "son-noi-that-cao-cap-premium",
    category: "Sơn Nội Thất",
    categorySlug: "son-noi-that",
    price: 850000,
    originalPrice: 1000000,
    image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800",
    images: [
      "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800",
      "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=800",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800",
    ],
    description: "Sơn nội thất cao cấp với công nghệ lọc không khí tiên tiến, giúp không gian sống luôn trong lành và tươi mới. Sản phẩm có độ phủ cao, dễ lau chùi và bền màu theo thời gian.",
    features: [
      "Công nghệ lọc không khí tiên tiến",
      "Kháng khuẩn và kháng nấm mốc",
      "Dễ lau chùi, không để lại vết ố",
      "Độ phủ cao, tiết kiệm chi phí",
      "Bảo hành lên đến 10 năm",
    ],
    colors: ["#FFFFFF", "#F5F5DC", "#E6E6FA", "#F0FFF0", "#FFF0F5"],
    coverage: "12-14 m²/lít/lớp",
    dryTime: "2-4 giờ",
    finish: "Mờ cao cấp",
    isNew: true,
    isBestSeller: true,
  },
  {
    id: "2",
    name: "Sơn Ngoại Thất Chống Thấm Ultra",
    slug: "son-ngoai-that-chong-tham-ultra",
    category: "Sơn Ngoại Thất",
    categorySlug: "son-ngoai-that",
    price: 920000,
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800",
    images: [
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800",
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800",
    ],
    description: "Sơn ngoại thất với công nghệ chống thấm vượt trội, bảo vệ công trình khỏi tác động của thời tiết khắc nghiệt.",
    features: [
      "Chống thấm tuyệt đối",
      "Chống rêu mốc hiệu quả",
      "Bền màu dưới ánh nắng mặt trời",
      "Tự làm sạch khi mưa",
    ],
    colors: ["#FFFFFF", "#FFFAF0", "#FDF5E6", "#FAF0E6"],
    coverage: "10-12 m²/lít/lớp",
    dryTime: "4-6 giờ",
    finish: "Mờ",
    isBestSeller: true,
  },
  {
    id: "3",
    name: "Sơn Chống Thấm Đa Năng Pro",
    slug: "son-chong-tham-da-nang-pro",
    category: "Sơn Chống Thấm",
    categorySlug: "son-chong-tham",
    price: 750000,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800",
    images: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800",
    ],
    description: "Giải pháp chống thấm toàn diện cho mọi bề mặt, từ sân thượng đến tường nhà.",
    features: [
      "Chống thấm ngược và xuôi",
      "Đàn hồi cao, che phủ vết nứt",
      "Kháng UV và hóa chất",
    ],
    colors: ["#FFFFFF", "#808080"],
    coverage: "0.8-1.2 kg/m²",
    dryTime: "6-8 giờ",
    finish: "Mờ",
    isNew: true,
  },
  {
    id: "4",
    name: "Sơn Epoxy Công Nghiệp",
    slug: "son-epoxy-cong-nghiep",
    category: "Sơn Công Nghiệp",
    categorySlug: "son-cong-nghiep",
    price: 1200000,
    image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800",
    images: [
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800",
    ],
    description: "Sơn epoxy chất lượng cao cho sàn công nghiệp, chịu lực và chịu mài mòn tốt.",
    features: [
      "Chịu tải trọng lớn",
      "Kháng hóa chất",
      "Dễ vệ sinh",
      "Chống trơn trượt",
    ],
    colors: ["#808080", "#228B22", "#4169E1", "#FFD700"],
    coverage: "8-10 m²/lít/lớp",
    dryTime: "24 giờ",
    finish: "Bóng",
  },
  {
    id: "5",
    name: "Sơn Gỗ Bóng Cao Cấp",
    slug: "son-go-bong-cao-cap",
    category: "Sơn Gỗ & Kim Loại",
    categorySlug: "son-go-kim-loai",
    price: 680000,
    image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800",
    images: [
      "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800",
    ],
    description: "Sơn gỗ cao cấp tạo lớp phủ bóng đẹp, bảo vệ bề mặt gỗ khỏi mối mọt và thời tiết.",
    features: [
      "Giữ vân gỗ tự nhiên",
      "Chống mối mọt",
      "Chống ẩm và UV",
    ],
    colors: ["#8B4513", "#A0522D", "#D2691E", "#DEB887"],
    coverage: "10-12 m²/lít/lớp",
    dryTime: "4-6 giờ",
    finish: "Bóng",
  },
  {
    id: "6",
    name: "Sơn Hiệu Ứng Đá Granite",
    slug: "son-hieu-ung-da-granite",
    category: "Sơn Trang Trí",
    categorySlug: "son-trang-tri",
    price: 1500000,
    image: "https://images.unsplash.com/photo-1525909002-1b05e0c869d8?w=800",
    images: [
      "https://images.unsplash.com/photo-1525909002-1b05e0c869d8?w=800",
    ],
    description: "Sơn hiệu ứng đá granite sang trọng, tạo điểm nhấn độc đáo cho không gian.",
    features: [
      "Hiệu ứng đá tự nhiên",
      "Không bong tróc",
      "Che khuyết điểm tường",
    ],
    colors: ["#696969", "#A9A9A9", "#D3D3D3"],
    coverage: "4-6 m²/lít",
    dryTime: "24 giờ",
    finish: "Nhám",
    isNew: true,
  },
  {
    id: "7",
    name: "Sơn Lót Nội Thất Cao Cấp",
    slug: "son-lot-noi-that-cao-cap",
    category: "Sơn Nội Thất",
    categorySlug: "son-noi-that",
    price: 450000,
    image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=800",
    images: [
      "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=800",
    ],
    description: "Sơn lót chất lượng cao, tăng độ bám dính và độ bền cho lớp sơn phủ.",
    features: [
      "Tăng độ bám dính",
      "Kháng kiềm cao",
      "Dễ thi công",
    ],
    colors: ["#FFFFFF"],
    coverage: "14-16 m²/lít/lớp",
    dryTime: "2 giờ",
    finish: "Mờ",
  },
  {
    id: "8",
    name: "Sơn Kim Loại Chống Gỉ",
    slug: "son-kim-loai-chong-gi",
    category: "Sơn Gỗ & Kim Loại",
    categorySlug: "son-go-kim-loai",
    price: 580000,
    image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800",
    images: [
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800",
    ],
    description: "Sơn chống gỉ chuyên dụng cho bề mặt kim loại, bảo vệ lâu dài khỏi ăn mòn.",
    features: [
      "Chống gỉ sét hiệu quả",
      "Bám dính tốt",
      "Chịu thời tiết khắc nghiệt",
    ],
    colors: ["#000000", "#808080", "#008000", "#0000FF", "#FF0000"],
    coverage: "10-12 m²/lít/lớp",
    dryTime: "4-6 giờ",
    finish: "Bán bóng",
  },
];

export const getProductBySlug = (slug: string): Product | undefined => {
  return products.find((p) => p.slug === slug);
};

export const getProductsByCategory = (categorySlug: string): Product[] => {
  return products.filter((p) => p.categorySlug === categorySlug);
};

export const getCategoryBySlug = (slug: string): Category | undefined => {
  return categories.find((c) => c.slug === slug);
};

export const searchProducts = (query: string): Product[] => {
  const lowerQuery = query.toLowerCase();
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(lowerQuery) ||
      p.description.toLowerCase().includes(lowerQuery) ||
      p.category.toLowerCase().includes(lowerQuery)
  );
};
