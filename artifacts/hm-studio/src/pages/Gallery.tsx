import { PageLayout } from "@/components/layout/PageLayout";
import { AnimatedSection } from "@/components/AnimatedSection";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { MessageCircle } from "lucide-react";
import { useEffect } from "react";

const categories = [
  "Tất Cả",
  "Ảnh Studio",
  "Ảnh Ngoại Cảnh",
  "Ảnh Phim Trường",
];

const images = [
  {
    id: 1,
    category: "Ảnh Studio",
    url: "/images/hero.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 2,
    category: "Ảnh Studio",
    url: "/images/gallery-1.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 3,
    category: "Ảnh Studio",
    url: "/images/gallery-2.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 4,
    category: "Ảnh Studio",
    url: "/images/gallery-3.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 5,
    category: "Ảnh Studio",
    url: "/images/gallery-4.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 6,
    category: "Ảnh Studio",
    url: "/images/gallery-5.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 7,
    category: "Ảnh Studio",
    url: "/images/gallery-6.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 8,
    category: "Ảnh Studio",
    url: "/images/gallery-7.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 9,
    category: "Ảnh Studio",
    url: "/images/gallery-8.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 10,
    category: "Ảnh Studio",
    url: "/images/gallery-9.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 11,
    category: "Ảnh Studio",
    url: "/images/gallery-10.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 12,
    category: "Ảnh Studio",
    url: "/images/gallery-11.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 13,
    category: "Ảnh Studio",
    url: "/images/gallery-12.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 14,
    category: "Ảnh Studio",
    url: "/images/gallery-13.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 15,
    category: "Ảnh Studio",
    url: "/images/gallery-14.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 16,
    category: "Ảnh Studio",
    url: "/images/gallery-15.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 17,
    category: "Ảnh Studio",
    url: "/images/concept-1.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 18,
    category: "Ảnh Studio",
    url: "/images/concept-2.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 19,
    category: "Ảnh Studio",
    url: "/images/concept-3.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 20,
    category: "Ảnh Studio",
    url: "/images/concept-4.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 21,
    category: "Ảnh Studio",
    url: "/images/concept-5.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 22,
    category: "Ảnh Studio",
    url: "/images/concept-6.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 23,
    category: "Ảnh Studio",
    url: "/images/concept-7.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 24,
    category: "Ảnh Studio",
    url: "/images/concept-8.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 25,
    category: "Ảnh Studio",
    url: "/images/concept-9.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 26,
    category: "Ảnh Studio",
    url: "/images/concept-10.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 27,
    category: "Ảnh Studio",
    url: "/images/concept-11.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 28,
    category: "Ảnh Studio",
    url: "/images/white-1.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 29,
    category: "Ảnh Studio",
    url: "/images/white-2.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 30,
    category: "Ảnh Studio",
    url: "/images/white-3.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 31,
    category: "Ảnh Studio",
    url: "/images/white-4.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 32,
    category: "Ảnh Studio",
    url: "/images/white-5.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 33,
    category: "Ảnh Studio",
    url: "/images/white-6.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 34,
    category: "Ảnh Studio",
    url: "/images/white-7.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 35,
    category: "Ảnh Studio",
    url: "/images/white-8.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 36,
    category: "Ảnh Studio",
    url: "/images/white-9.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 37,
    category: "Ảnh Studio",
    url: "/images/white-10.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 38,
    category: "Ảnh Studio",
    url: "/images/white-11.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 39,
    category: "Ảnh Studio",
    url: "/images/white-12.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 40,
    category: "Ảnh Studio",
    url: "/images/white-13.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 41,
    category: "Ảnh Studio",
    url: "/images/white-14.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 42,
    category: "Ảnh Studio",
    url: "/images/white-15.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 43,
    category: "Ảnh Studio",
    url: "/images/white-16.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 44,
    category: "Ảnh Studio",
    url: "/images/gold-1.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 45,
    category: "Ảnh Studio",
    url: "/images/gold-2.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 46,
    category: "Ảnh Studio",
    url: "/images/gold-3.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 47,
    category: "Ảnh Studio",
    url: "/images/gold-4.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 48,
    category: "Ảnh Studio",
    url: "/images/gold-5.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 49,
    category: "Ảnh Studio",
    url: "/images/gold-6.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 50,
    category: "Ảnh Studio",
    url: "/images/gold-7.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 51,
    category: "Ảnh Studio",
    url: "/images/gold-8.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 52,
    category: "Ảnh Studio",
    url: "/images/gold-9.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 53,
    category: "Ảnh Studio",
    url: "/images/gold-10.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 54,
    category: "Ảnh Studio",
    url: "/images/gold-11.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 55,
    category: "Ảnh Studio",
    url: "/images/gold-12.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 56,
    category: "Ảnh Studio",
    url: "/images/gold-13.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 57,
    category: "Ảnh Studio",
    url: "/images/gold-14.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 58,
    category: "Ảnh Studio",
    url: "/images/gold-15.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 59,
    category: "Ảnh Studio",
    url: "/images/gold-16.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 60,
    category: "Ảnh Studio",
    url: "/images/white2-1.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 61,
    category: "Ảnh Studio",
    url: "/images/white2-2.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 62,
    category: "Ảnh Studio",
    url: "/images/white2-3.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 63,
    category: "Ảnh Studio",
    url: "/images/white2-4.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 64,
    category: "Ảnh Studio",
    url: "/images/white2-5.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 65,
    category: "Ảnh Studio",
    url: "/images/white2-6.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 66,
    category: "Ảnh Studio",
    url: "/images/white2-7.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 67,
    category: "Ảnh Studio",
    url: "/images/white2-8.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 68,
    category: "Ảnh Studio",
    url: "/images/white2-9.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 69,
    category: "Ảnh Studio",
    url: "/images/white2-10.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 70,
    category: "Ảnh Studio",
    url: "/images/white2-11.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 71,
    category: "Ảnh Studio",
    url: "/images/white2-12.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 72,
    category: "Ảnh Studio",
    url: "/images/white2-13.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 73,
    category: "Ảnh Studio",
    url: "/images/white2-14.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 74,
    category: "Ảnh Studio",
    url: "/images/white2-15.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 75,
    category: "Ảnh Studio",
    url: "/images/white2-16.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 76,
    category: "Ảnh Studio",
    url: "/images/white2-17.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 77,
    category: "Ảnh Studio",
    url: "/images/white2-18.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 78,
    category: "Ảnh Ngoại Cảnh",
    url: "/images/outdoor-1.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 79,
    category: "Ảnh Ngoại Cảnh",
    url: "/images/outdoor-2.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 80,
    category: "Ảnh Ngoại Cảnh",
    url: "/images/outdoor-3.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 81,
    category: "Ảnh Ngoại Cảnh",
    url: "/images/outdoor-4.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 82,
    category: "Ảnh Ngoại Cảnh",
    url: "/images/outdoor-5.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 83,
    category: "Ảnh Ngoại Cảnh",
    url: "/images/outdoor-6.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 84,
    category: "Ảnh Ngoại Cảnh",
    url: "/images/outdoor-7.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 85,
    category: "Ảnh Ngoại Cảnh",
    url: "/images/outdoor-8.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 86,
    category: "Ảnh Đính Hôn",
    url: "/images/outdoor-9.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 87,
    category: "Ảnh Ngoại Cảnh",
    url: "/images/outdoor-10.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 88,
    category: "Ảnh Ngoại Cảnh",
    url: "/images/outdoor-11.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 89,
    category: "Ảnh Ngoại Cảnh",
    url: "/images/outdoor-12.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 90,
    category: "Ảnh Ngoại Cảnh",
    url: "/images/outdoor-13.jpg",
    aspect: "aspect-[3/2]",
  },
  {
    id: 91,
    category: "Ảnh Ngoại Cảnh",
    url: "/images/outdoor-14.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 92,
    category: "Ảnh Ngoại Cảnh",
    url: "/images/outdoor-15.jpg",
    aspect: "aspect-[3/2]",
  },
  {
    id: 93,
    category: "Ảnh Ngoại Cảnh",
    url: "/images/outdoor-16.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 94,
    category: "Ảnh Ngoại Cảnh",
    url: "/images/outdoor-17.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 95,
    category: "Ảnh Ngoại Cảnh",
    url: "/images/outdoor-18.jpg",
    aspect: "aspect-[2/3]",
  },
  {
    id: 96,
    category: "Ảnh Ngoại Cảnh",
    url: "/images/outdoor-19.jpg",
    aspect: "aspect-[2/3]",
  },
];

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState("Tất Cả");
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [startPos, setStartPos] = useState({ x: 0, y: 0 });
  const handleMouseMove = (e) => {
    if (!dragging) return;

    setPosition({
      x: e.clientX - startPos.x,
      y: e.clientY - startPos.y,
    });
  };

  const handleMouseUp = () => {
    setDragging(false);
  };

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  });
  const filteredImages = images.filter((img) =>
    activeFilter === "Tất Cả" ? true : img.category === activeFilter,
  );

  return (
    <PageLayout>
      <div className="pt-32 pb-16 px-6 lg:px-8 bg-background min-h-screen">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-serif mb-6 text-foreground">
            Thư Viện Album Cưới
          </h1>
          <p className="text-muted-foreground font-light text-lg">
            Bộ sưu tập những khoảnh khắc, cảm xúc và vẻ đẹp vượt thời gian.
          </p>
        </AnimatedSection>

        {/* Filters */}
        <AnimatedSection
          delay={0.2}
          className="flex flex-wrap justify-center gap-6 md:gap-10 mb-16"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={cn(
                "uppercase tracking-widest text-xs md:text-sm font-medium pb-2 border-b-2 transition-all duration-300",
                activeFilter === cat
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground hover:border-foreground/30",
              )}
            >
              {cat}
            </button>
          ))}
        </AnimatedSection>

        {/* Masonry-style Grid */}
        <div className="max-w-7xl mx-auto columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredImages.map((img, idx) => (
            <AnimatedSection
              key={img.id}
              delay={0.1 * (idx % 3)}
              className="break-inside-avoid"
            >
              <div className="group relative overflow-hidden bg-secondary rounded-sm">
                <img
                  src={img.url}
                  alt={`${img.category} photography`}
                  className="w-full h-auto object-cover transition-transform duration-1000 group-hover:scale-105 cursor-pointer"
                  loading="lazy"
                  onClick={() => {
                    setSelectedImage(img.url);
                    setCurrentIndex(idx);
                    setZoom(1);
                    setPosition({ x: 0, y: 0 });
                  }}
                />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-500 mix-blend-overlay pointer-events-none" />
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>

      <a
        href="#"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#0068FF] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
      >
        <MessageCircle className="w-7 h-7" />
      </a>
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/95 flex items-center justify-center z-50"
          onClick={() => setSelectedImage(null)}
        >
          {/* Prev */}
          <button
            className="absolute left-6 text-white text-4xl"
            onClick={(e) => {
              e.stopPropagation();
              const prev =
                (currentIndex - 1 + filteredImages.length) %
                filteredImages.length;
              setCurrentIndex(prev);
              setSelectedImage(filteredImages[prev].url);
            }}
          >
            ‹
          </button>

          {/* Image */}
          <img
            src={selectedImage}
            draggable={false}
            className="max-h-[90%] max-w-[90%] object-contain cursor-grab"
            style={{
              transform: `scale(${zoom}) translate(${position.x}px, ${position.y}px)`,
              transition: dragging ? "none" : "transform 0.2s",
            }}
            onClick={(e) => e.stopPropagation()}
            onMouseDown={(e) => {
              setDragging(true);
              setStartPos({
                x: e.clientX - position.x,
                y: e.clientY - position.y,
              });
            }}
            onMouseMove={(e) => {
              if (!dragging) return;
              setPosition({
                x: e.clientX - startPos.x,
                y: e.clientY - startPos.y,
              });
            }}
            onMouseUp={() => setDragging(false)}
            onMouseLeave={() => setDragging(false)}
            onWheel={(e) => {
              e.preventDefault();

              const rect = e.currentTarget.getBoundingClientRect();
              const offsetX = e.clientX - rect.left - rect.width / 2;
              const offsetY = e.clientY - rect.top - rect.height / 2;

              const zoomFactor = e.deltaY < 0 ? 1.2 : 0.8;

              setZoom((prev) => {
                const newZoom = Math.min(Math.max(prev * zoomFactor, 1), 5);

                setPosition((pos) => ({
                  x: pos.x - (offsetX * (zoomFactor - 1)) / newZoom,
                  y: pos.y - (offsetY * (zoomFactor - 1)) / newZoom,
                }));

                return newZoom;
              });
            }}
          />

          {/* Next */}
          <button
            className="absolute right-6 text-white text-4xl"
            onClick={(e) => {
              e.stopPropagation();
              const next = (currentIndex + 1) % filteredImages.length;
              setCurrentIndex(next);
              setSelectedImage(filteredImages[next].url);
            }}
          >
            ›
          </button>
        </div>
      )}
    </PageLayout>
  );
}
