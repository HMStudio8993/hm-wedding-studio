import { PageLayout } from "@/components/layout/PageLayout";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Link } from "wouter";
import { MessageCircle } from "lucide-react";
import { useState } from "react";

const studioPackages = [
  {
    name: "Gói Studio 1",
    price: "6,900,000 VNĐ",
    description: "Phù hợp cho những lễ cưới nhỏ gọn hoặc chụp studio đơn giản.",
    features: [
      "2 ảnh cổng mika tráng gương",
      "1 ảnh 20x30 tráng gương",
      "5 ảnh khung treo tường Hàn Quốc",
      "Miễn phí váy + vest ngày cưới",
      "5 cặp áo dài đỡ lễ",
      "Makeup cô dâu ngày cưới",
      "Chụp 2 concept tại studio",
    ],
  },

  {
    name: "Gói Studio 2",
    price: "8,900,000 VNĐ",
    description: "Sự lựa chọn phổ biến nhất của nhiều cô dâu.",
    featured: true,
    features: [
      "2 ảnh cổng 60x90 pha lê gương",
      "1 ảnh 20x30 mika gương",
      "7 ảnh treo tường Hàn Quốc",
      "Vest + váy VIP ngày cưới",
      "1 cặp áo dài ăn hỏi",
      "Áo dài đỡ lễ",
      "Makeup cô dâu",
      "Thiệp cưới online",
      "Chụp 3 concept",
    ],
  },

  {
    name: "Gói Studio 3",
    price: "10,500,000 VNĐ",
    description: "Trải nghiệm hình ảnh cao cấp và đầy đủ nhất.",
    features: [
      "2 ảnh cổng 60x90 pha lê gương 8K",
      "1 ảnh 20x30 pha lê gương",
      "9 ảnh treo tường Hàn Quốc",
      "Vest + váy Luxury",
      "Áo dài ăn hỏi cao cấp",
      "9 cặp áo dài đỡ lễ",
      "Makeup cô dâu",
      "Thiệp cưới online Luxury",
      "1 áo dài mẹ (1 ngày)",
      "Chụp 3 concept",
    ],
  },
];

const familyPackages = [
  {
    name: "Gia Đình 1",
    price: "2,000,000 VNĐ",
    description: "Concept gia đình 3-4 người tại studio.",
    features: [
      "Tặng ảnh 50x75 mica tráng gương",
      "10 ảnh chỉnh sửa",
      "Miễn phí makeup tối đa 2 người",
      "Trả toàn bộ file gốc",
    ],
  },

  {
    name: "Gia Đình 2",
    price: "3,000,000 VNĐ",
    description: "Concept gia đình 4-6 người tại studio.",
    features: [
      "Tặng ảnh 60x90 mica tráng gương",
      "12 ảnh chỉnh sửa",
      "Miễn phí makeup 3 người",
      "Trả toàn bộ file gốc",
    ],
  },
];

const conceptPackages = [
  {
    name: "Concept cá nhân",
    price: "Từ 1,500,000 VNĐ",
    description: "Chụp concept Beauty, sinh nhật, Bầu...",
    features: [
      "1 concept",
      "12 ảnh chỉnh sửa",
      "Giá thay đổi tùy concept",
      "Chụp thêm người +50%",
    ],
  },
];

const babyPackages = [
  {
    name: "Baby",
    price: "1,000,000 VNĐ",
    description: "Gói chụp baby tại studio.",
    features: [
      "1 concept",
      "5 ảnh chỉnh sửa",
      "Tặng ảnh 40x60 mica tráng gương",
    ],
  },
];

function RenderPackages({ data }) {
  return (
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
      {data.map((tier, idx) => (
        <AnimatedSection
          key={tier.name}
          delay={0.2 + idx * 0.1}
          className={`relative bg-card p-10 border ${
            tier.featured
              ? "border-primary shadow-2xl scale-105 z-10"
              : "border-border shadow-sm"
          }`}
        >
          {tier.featured && (
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white px-6 py-1 text-[10px] uppercase tracking-widest font-bold">
              PHỔ BIẾN NHẤT
            </div>
          )}

          <h3 className="font-serif text-2xl mb-2">{tier.name}</h3>

          <div className="text-2xl text-primary mb-4">{tier.price}</div>

          <p className="text-sm text-muted-foreground mb-6">
            {tier.description}
          </p>

          <div className="w-full h-px bg-border mb-6" />

          <ul className="space-y-3 mb-8">
            {tier.features.map((feature) => (
              <li key={feature} className="flex text-sm text-muted-foreground">
                <span className="mr-2">✦</span>
                {feature}
              </li>
            ))}
          </ul>

          <Link
            href="/contact#booking-form"
            className="block w-full py-3 text-center bg-primary text-white uppercase text-xs tracking-widest hover:bg-foreground transition"
          >
            Chọn Gói Này
          </Link>
        </AnimatedSection>
      ))}
    </div>
  );
}

export default function Pricing() {
  const [activeTab, setActiveTab] = useState("prewedding");

  return (
    <PageLayout>
      <div className="pt-32 pb-24 px-6 lg:px-8 bg-background min-h-screen">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-serif mb-6">
            Bảng Giá Dịch Vụ
          </h1>

          <p className="text-muted-foreground text-lg font-light">
            Chi phí minh bạch cho trải nghiệm hình ảnh tuyệt vời nhất.
          </p>

          <div className="flex justify-center gap-6 mt-10 border-b pb-4">
            <button
              onClick={() => setActiveTab("prewedding")}
              className={`px-4 py-2 text-sm uppercase tracking-wider ${
                activeTab === "prewedding"
                  ? "text-primary border-b-2 border-primary"
                  : "text-muted-foreground"
              }`}
            >
              Prewedding
            </button>

            <button
              onClick={() => setActiveTab("family")}
              className={`px-4 py-2 text-sm uppercase tracking-wider ${
                activeTab === "family"
                  ? "text-primary border-b-2 border-primary"
                  : "text-muted-foreground"
              }`}
            >
              Gia đình
            </button>

            <button
              onClick={() => setActiveTab("concept")}
              className={`px-4 py-2 text-sm uppercase tracking-wider ${
                activeTab === "concept"
                  ? "text-primary border-b-2 border-primary"
                  : "text-muted-foreground"
              }`}
            >
              Concept
            </button>

            <button
              onClick={() => setActiveTab("baby")}
              className={`px-4 py-2 text-sm uppercase tracking-wider ${
                activeTab === "baby"
                  ? "text-primary border-b-2 border-primary"
                  : "text-muted-foreground"
              }`}
            >
              Baby
            </button>
          </div>
        </AnimatedSection>

        {activeTab === "prewedding" && <RenderPackages data={studioPackages} />}

        {activeTab === "family" && <RenderPackages data={familyPackages} />}

        {activeTab === "concept" && <RenderPackages data={conceptPackages} />}

        {activeTab === "baby" && <RenderPackages data={babyPackages} />}
      </div>

      <a href="https://m.me/103608892648698" target="_blank">
        Chọn gói
      </a>
    </PageLayout>
  );
}
