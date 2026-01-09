export interface NewsArticle {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  date: string;
  category: string;
  readTime: string;
}

export const newsArticles: NewsArticle[] = [
  {
    id: "1",
    title: "Xu hướng màu sơn 2024: Những gam màu làm chủ không gian sống",
    slug: "xu-huong-mau-son-2024",
    excerpt: "Khám phá những xu hướng màu sắc mới nhất trong năm 2024, từ những tông màu đất ấm áp đến những gam xanh dương thanh bình.",
    content: `
      <p>Năm 2024 đánh dấu sự trở lại mạnh mẽ của những gam màu tự nhiên, ấm áp và bền vững. Các chuyên gia thiết kế nội thất dự đoán rằng người tiêu dùng sẽ hướng đến những không gian sống mang lại cảm giác an toàn, thư thái và kết nối với thiên nhiên.</p>
      
      <h2>1. Màu xanh đất (Terracotta)</h2>
      <p>Terracotta tiếp tục là lựa chọn hàng đầu cho những ai yêu thích phong cách Địa Trung Hải hoặc rustic. Màu sắc này mang đến sự ấm áp và gần gũi với tự nhiên.</p>
      
      <h2>2. Xanh xô thơm (Sage Green)</h2>
      <p>Gam xanh nhẹ nhàng này tạo cảm giác thư thái, phù hợp cho phòng ngủ và không gian làm việc tại nhà.</p>
      
      <h2>3. Be ấm (Warm Beige)</h2>
      <p>Một biến thể mới của màu trung tính, be ấm mang lại sự sang trọng mà không kém phần ấm cúng.</p>
    `,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800",
    author: "Nguyễn Văn An",
    date: "2024-01-15",
    category: "Xu hướng",
    readTime: "5 phút",
  },
  {
    id: "2",
    title: "Hướng dẫn chọn sơn phù hợp cho từng không gian",
    slug: "huong-dan-chon-son-phu-hop",
    excerpt: "Mỗi không gian trong nhà có những yêu cầu riêng về loại sơn. Tìm hiểu cách chọn sơn phù hợp để đạt hiệu quả tốt nhất.",
    content: `
      <p>Việc lựa chọn đúng loại sơn cho từng không gian không chỉ ảnh hưởng đến thẩm mỹ mà còn đến độ bền và khả năng bảo vệ bề mặt.</p>
      
      <h2>Phòng khách</h2>
      <p>Nên sử dụng sơn có độ bóng mờ hoặc mờ, dễ lau chùi và có khả năng che phủ tốt.</p>
      
      <h2>Phòng bếp</h2>
      <p>Chọn sơn chống ẩm, kháng dầu mỡ và dễ vệ sinh. Sơn bán bóng là lựa chọn lý tưởng.</p>
      
      <h2>Phòng tắm</h2>
      <p>Sơn chống thấm, kháng nấm mốc là bắt buộc để đảm bảo độ bền trong môi trường ẩm ướt.</p>
    `,
    image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=800",
    author: "Trần Thị Hoa",
    date: "2024-01-10",
    category: "Hướng dẫn",
    readTime: "7 phút",
  },
  {
    id: "3",
    title: "Bí quyết sơn nhà đẹp như chuyên gia",
    slug: "bi-quyet-son-nha-dep",
    excerpt: "Những mẹo nhỏ giúp bạn có thể tự sơn nhà với kết quả chuyên nghiệp mà không cần thuê thợ.",
    content: `
      <p>Sơn nhà tưởng chừng đơn giản nhưng để có được bề mặt hoàn hảo, bạn cần biết một số bí quyết quan trọng.</p>
      
      <h2>Chuẩn bị bề mặt kỹ lưỡng</h2>
      <p>Đây là bước quan trọng nhất. Bề mặt phải sạch, khô và phẳng trước khi sơn.</p>
      
      <h2>Sử dụng đúng dụng cụ</h2>
      <p>Con lăn chất lượng cao sẽ cho lớp sơn đều hơn so với loại rẻ tiền.</p>
      
      <h2>Sơn đủ lớp</h2>
      <p>Thông thường cần 2-3 lớp sơn để đạt được độ phủ và màu sắc hoàn hảo.</p>
    `,
    image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800",
    author: "Lê Minh Đức",
    date: "2024-01-05",
    category: "Mẹo vặt",
    readTime: "6 phút",
  },
  {
    id: "4",
    title: "Công nghệ sơn mới: Tự làm sạch và lọc không khí",
    slug: "cong-nghe-son-moi",
    excerpt: "Khám phá những đột phá trong công nghệ sơn hiện đại với khả năng tự làm sạch và cải thiện chất lượng không khí.",
    content: `
      <p>Ngành công nghiệp sơn đang chứng kiến những bước tiến vượt bậc về công nghệ, mang đến những sản phẩm không chỉ đẹp mà còn thông minh.</p>
      
      <h2>Sơn quang xúc tác TiO2</h2>
      <p>Công nghệ này sử dụng ánh sáng để phân hủy các chất ô nhiễm và vi khuẩn trên bề mặt.</p>
      
      <h2>Sơn lọc không khí</h2>
      <p>Các hạt nano trong sơn có khả năng hấp thụ formaldehyde và các chất độc hại khác.</p>
    `,
    image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800",
    author: "Phạm Quốc Hưng",
    date: "2024-01-01",
    category: "Công nghệ",
    readTime: "8 phút",
  },
];

export const getNewsArticleBySlug = (slug: string): NewsArticle | undefined => {
  return newsArticles.find((a) => a.slug === slug);
};
