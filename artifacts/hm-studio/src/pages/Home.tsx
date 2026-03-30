import { PageLayout } from "@/components/layout/PageLayout";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Link } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import {
  MessageCircle,
  MapPin,
  Phone,
  Mail,
  Clock,
  Star,
  ChevronDown,
} from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

const bookingSchema = z.object({
  name: z.string().min(2, "Vui lòng nhập họ và tên"),
  phone: z.string().min(8, "Vui lòng nhập số điện thoại"),
  address: z.string().optional(),
  date: z.string().optional(),
  package: z.string().optional(),
  message: z.string().optional(),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

export default function Home() {
  const { toast } = useToast();

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      name: "",
      phone: "",
      address: "",
      date: "",
      package: "",
      message: "",
    },
  });

  function onSubmit(data: BookingFormValues) {
    const message =
      "KHÁCH ĐẶT LỊCH CHỤP ẢNH HM STUDIO%0A%0A" +
      "Họ tên: " +
      data.name +
      "%0A" +
      "SĐT: " +
      data.phone +
      "%0A" +
      "Địa chỉ: " +
      (data.address || "Không có") +
      "%0A" +
      "Ngày cưới: " +
      (data.date || "Chưa chọn") +
      "%0A" +
      "Gói chụp: " +
      (data.package || "Chưa chọn") +
      "%0A" +
      "Lời nhắn: " +
      (data.message || "Không có");

    const zaloLink = "https://zalo.me/0975599316";
    window.open(zaloLink + "?text=" + message);

    window.open(zaloLink, "_blank");
  }

  return (
    <PageLayout>
      {/* 1. Hero Section */}
      <section className="relative h-[100dvh] min-h-[600px] w-full flex items-center justify-center overflow-hidden bg-foreground">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/gold-8.jpg"
            alt="Vietnamese Wedding Couple"
            className="w-full h-full object-cover object-top"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-black/50" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
          <AnimatedSection direction="down" delay={0.1}>
            <p className="text-secondary uppercase tracking-[0.3em] text-xs md:text-sm mb-6 font-medium font-sans">
              HM Wedding Studio
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.3}>
            <h2 className="text-white text-sm mb-3">
              Studio chụp ảnh cưới đẹp tại Hưng Yên
            </h2>
            <p className="text-white/90 font-light text-lg md:text-xl max-w-2xl mx-auto mb-10 text-balance">
              HM Wedding Studio là địa chỉ chuyên chụp ảnh cưới tại Hưng Yên với
              nhiều concept hiện đại và phong cách tự nhiên. Chúng tôi cung cấp
              dịch vụ chụp ảnh cưới studio, chụp ảnh cưới ngoại cảnh và chụp ảnh
              prewedding cho các cặp đôi.
            </p>
          </AnimatedSection>

          <AnimatedSection
            delay={0.7}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/gallery"
              className="w-full sm:w-auto px-8 py-4 border border-white text-white hover:bg-white hover:text-foreground transition-all duration-300 tracking-widest uppercase text-xs font-semibold"
            >
              Xem Album
            </Link>
            <Link
              href="#booking"
              className="w-full sm:w-auto px-8 py-4 bg-primary text-white hover:bg-white hover:text-primary transition-all duration-300 tracking-widest uppercase text-xs font-semibold"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("booking")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Đặt Lịch Ngay
            </Link>
          </AnimatedSection>
        </div>

        {/* Scroll Down Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/70"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <span className="text-[10px] uppercase tracking-widest">
            Cuộn Xuống
          </span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/70 to-transparent" />
        </motion.div>
      </section>

      {/* 2. About / Intro Section */}
      <section className="py-24 md:py-32 px-6 lg:px-8 bg-background relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection direction="right">
            <div className="relative">
              <span className="text-8xl text-secondary opacity-30 font-serif absolute -top-10 -left-6 leading-none">
                "
              </span>
              <h2 className="text-3xl md:text-5xl font-serif text-foreground leading-tight mb-8 relative z-10">
                Mỗi khoảnh khắc là một câu chuyện tình yêu không thể kể lại bằng
                lời...
              </h2>
              <div className="w-16 h-[1px] bg-primary mb-8" />
              <p className="text-muted-foreground font-light leading-relaxed text-lg mb-10">
                Tại HM Wedding Studio, chúng tôi tin rằng nhiếp ảnh không chỉ là
                việc bấm máy. Đó là việc bắt giữ những rung cảm tinh tế, những
                cái nắm tay xiết chặt, và nụ cười rạng rỡ. Phong cách của chúng
                tôi là sự kết hợp hoàn hảo giữa ánh sáng điện ảnh, sự lãng mạn
                và tính chân thực.
              </p>

              <div className="grid grid-cols-2 gap-8 pt-8 border-t border-border">
                <div>
                  <div className="text-3xl font-serif text-primary mb-1">
                    500+
                  </div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">
                    Cặp Đôi
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-serif text-primary mb-1">
                    8 Năm
                  </div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">
                    Kinh Nghiệm
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-serif text-primary mb-1">
                    15
                  </div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">
                    Giải Thưởng
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-serif text-primary mb-1">
                    50+
                  </div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">
                    Địa Điểm
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection
            direction="left"
            className="relative h-full flex items-center justify-center"
          >
            <div className="grid grid-cols-2 gap-4 h-[600px] w-full">
              <div className="mt-12 h-[90%] overflow-hidden rounded-sm relative group">
                <img
                  src="/images/gold-6.jpg"
                  alt="Bride portrait"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="mb-12 h-[90%] overflow-hidden rounded-sm relative group">
                <img
                  src="/images/gold-4.jpg"
                  alt="Groom and Bride"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* 3. Wedding Album Gallery */}
      <section className="py-24 px-4 md:px-8 bg-card">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif mb-4 text-foreground">
            Album Cưới
          </h2>
          <div className="w-16 h-[2px] bg-secondary mx-auto mb-6" />
          <p className="text-muted-foreground font-light">
            Những câu chuyện tình yêu được kể qua lăng kính của HM Wedding
            Studio
          </p>
        </AnimatedSection>

        <div className="max-w-7xl mx-auto columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {[
            "/images/gold-1.jpg",
            "/images/gallery-2.jpg",
            "/images/gold-11.jpg",
            "/images/gallery-6.jpg",
            "/images/gold-13.jpg",
            "/images/gallery-9.jpg",
            "/images/gold-3.jpg",
            "/images/gallery-13.jpg",
          ].map((src, i) => (
            <AnimatedSection
              key={i}
              delay={i * 0.1}
              className="break-inside-avoid relative group overflow-hidden bg-muted"
            >
              <img
                src={src}
                alt={`Wedding moment ${i + 1}`}
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-overlay" />
            </AnimatedSection>
          ))}
        </div>

        <div className="text-center mt-16">
          <Link
            href="/gallery"
            className="inline-flex px-8 py-3 border border-foreground text-foreground hover:bg-foreground hover:text-white transition-colors uppercase tracking-widest text-xs font-semibold"
          >
            Xem Thêm Thư Viện
          </Link>
        </div>
      </section>

      {/* 4. Concept Studio Section */}
      <section className="py-24 bg-[#2A1C20] text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-16 text-center">
          <AnimatedSection>
            <h2 className="text-4xl md:text-5xl font-serif mb-4 text-white">
              Ảnh Concept Studio
            </h2>
            <div className="w-16 h-[2px] bg-secondary mx-auto mb-6" />
            <p className="text-white/70 font-light text-lg">
              Sáng tạo không giới hạn trong không gian studio hiện đại
            </p>
          </AnimatedSection>
        </div>

        <div className="max-w-[100vw] overflow-x-auto pb-8 hide-scrollbar">
          <div className="flex gap-4 px-6 md:px-8 w-max">
            {[
              "/images/concept-1.jpg",
              "/images/concept-2.jpg",
              "/images/concept-3.jpg",
              "/images/concept-4.jpg",
              "/images/concept-5.jpg",
              "/images/concept-6.jpg",
              "/images/concept-7.jpg",
              "/images/concept-8.jpg",
              "/images/concept-9.jpg",
              "/images/concept-10.jpg",
              "/images/concept-11.jpg",
            ].map((src, i) => (
              <AnimatedSection key={i} delay={i * 0.08} direction="left">
                <div className="w-[280px] md:w-[360px] h-[400px] md:h-[500px] group overflow-hidden relative">
                  <img
                    src={src}
                    alt={`Studio Concept ${i + 1}`}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
      <div className="text-center mt-16">
        <Link
          href="/pricing"
          className="inline-flex px-8 py-4 bg-primary text-white hover:bg-foreground transition-colors uppercase tracking-widest text-xs font-semibold"
        >
          Xem Bảng Giá Chi Tiết
        </Link>
      </div>
      {/* 6. Testimonials */}
      <section className="py-24 bg-accent/30 relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif mb-4 text-foreground">
              Khách Hàng Nói Gì
            </h2>
            <div className="w-16 h-[2px] bg-primary mx-auto" />
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Minh Anh & Quốc Huy",
                text: "HM Studio đã ghi lại những khoảnh khắc đẹp nhất trong ngày cưới của chúng tôi. Nhiếp ảnh gia rất chuyên nghiệp và tận tâm!",
                initials: "M&Q",
              },
              {
                name: "Thu Thảo & Văn Đức",
                text: "Ảnh cưới của chúng tôi vượt xa mọi mong đợi. Các góc chụp sáng tạo, chỉnh sửa màu sắc tuyệt vời!",
                initials: "T&V",
              },
              {
                name: "Phương Linh & Hoàng Nam",
                text: "Dịch vụ chu đáo từ đầu đến cuối. Sẽ giới thiệu HM Studio cho tất cả bạn bè!",
                initials: "P&H",
              },
            ].map((review, i) => (
              <AnimatedSection
                key={i}
                delay={i * 0.15}
                className="bg-white p-8 rounded-sm shadow-sm relative"
              >
                <div className="flex gap-1 text-secondary mb-6">★★★★★</div>
                <p className="text-muted-foreground font-light mb-8 italic min-h-[80px]">
                  "{review.text}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center font-serif text-sm">
                    {review.initials}
                  </div>
                  <div>
                    <h4 className="font-serif text-foreground">
                      {review.name}
                    </h4>
                    <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
                      Khách Hàng
                    </span>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Contact & Booking Section */}
      <section id="booking" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
            {/* Left info */}
            <AnimatedSection direction="right" className="w-full lg:w-5/12">
              <h2 className="text-4xl md:text-5xl font-serif mb-6 text-foreground">
                Liên Hệ & Đặt Lịch
              </h2>
              <p className="text-muted-foreground font-light mb-12 text-lg">
                Hãy để chúng tôi lắng nghe câu chuyện của bạn và cùng tạo nên
                những kỷ niệm đẹp nhất.
              </p>

              <div className="space-y-8 text-foreground font-light">
                <div className="flex gap-4">
                  <MapPin className="w-6 h-6 text-primary shrink-0" />
                  <div>
                    <h4 className="font-semibold uppercase tracking-widest text-xs mb-2">
                      Địa Chỉ
                    </h4>
                    <p className="text-muted-foreground">
                      Bến xe cũ - An Thái - Triệu Việt Vương <br />
                      Hưng Yên
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Phone className="w-6 h-6 text-primary shrink-0" />
                  <div>
                    <h4 className="font-semibold uppercase tracking-widest text-xs mb-2">
                      Điện Thoại
                    </h4>
                    <p className="text-muted-foreground">
                      097 55 99 316 - 0869 599 503
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Mail className="w-6 h-6 text-primary shrink-0" />
                  <div>
                    <h4 className="font-semibold uppercase tracking-widest text-xs mb-2">
                      Email
                    </h4>
                    <p className="text-muted-foreground">
                      hmstudiovippro@gmail.com
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-6 h-6 text-primary shrink-0 flex items-center justify-center">
                    🕒
                  </div>
                  <div>
                    <h4 className="font-semibold uppercase tracking-widest text-xs mb-2">
                      Giờ Mở Cửa
                    </h4>
                    <p className="text-muted-foreground">
                      Thứ 2 - Thứ 6: 8:00 - 20:00
                      <br />
                      Thứ 7 ,Chủ Nhật: 7:00 - 20:00
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-12 w-full h-[250px] bg-muted relative overflow-hidden group">
                {/* Map Placeholder Image */}
                <img
                  src="/images/hero.jpg"
                  alt="Studio Map Location"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                  <span className="text-white uppercase tracking-widest text-xs font-semibold px-4 py-2 border border-white">
                    Xem Bản Đồ
                  </span>
                </div>
              </div>
            </AnimatedSection>

            {/* Right form */}
            <AnimatedSection
              direction="left"
              delay={0.2}
              className="w-full lg:w-7/12"
            >
              <div className="bg-card p-8 md:p-12 shadow-sm border border-border">
                <Form {...form}>
                  <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="uppercase tracking-widest text-[10px] text-muted-foreground">
                              Họ và Tên *
                            </FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Cô dâu & Chú rể"
                                className="border-0 border-b border-border rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary bg-transparent"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage className="text-xs" />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="uppercase tracking-widest text-[10px] text-muted-foreground">
                              Số điện thoại *
                            </FormLabel>
                            <FormControl>
                              <Input
                                placeholder="09xx xxx xxx"
                                className="border-0 border-b border-border rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary bg-transparent"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage className="text-xs" />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="address"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="uppercase tracking-widest text-[10px] text-muted-foreground">
                              Địa chỉ
                            </FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Nhập địa chỉ của bạn"
                                className="border-0 border-b border-border rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary bg-transparent"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage className="text-xs" />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="date"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="uppercase tracking-widest text-[10px] text-muted-foreground">
                              Ngày Cưới Dự Kiến
                            </FormLabel>
                            <FormControl>
                              <Input
                                type="date"
                                className="border-0 border-b border-border rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary bg-transparent text-foreground"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage className="text-xs" />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="package"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="uppercase tracking-widest text-[10px] text-muted-foreground">
                            Gói Dịch Vụ Quan Tâm *
                          </FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger className="border-0 border-b border-border rounded-none px-0 focus:ring-0 focus:border-primary bg-transparent shadow-none">
                                <SelectValue placeholder="Chọn một gói dịch vụ" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="basic">
                                Gói Studio 1 (6.900.000 VNĐ)
                              </SelectItem>
                              <SelectItem value="popular">
                                Gói Studio 2 (8.900.000 VNĐ)
                              </SelectItem>
                              <SelectItem value="premium">
                                Gói Studio 3 (10.500.000 VNĐ)
                              </SelectItem>
                              <SelectItem value="custom">
                                Gói Tùy Chỉnh
                              </SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage className="text-xs" />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="uppercase tracking-widest text-[10px] text-muted-foreground">
                            Lời Nhắn
                          </FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Chia sẻ ý tưởng hoặc yêu cầu đặc biệt của bạn..."
                              className="resize-none border-0 border-b border-border rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary bg-transparent min-h-[100px]"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage className="text-xs" />
                        </FormItem>
                      )}
                    />

                    <Button
                      type="submit"
                      disabled={form.formState.isSubmitting}
                      className="w-full mt-8 py-6 bg-primary text-white tracking-widest uppercase text-xs font-semibold hover:bg-foreground transition-colors disabled:opacity-50"
                    >
                      {form.formState.isSubmitting
                        ? "Đang Gửi..."
                        : "Gửi Yêu Cầu"}
                    </Button>
                  </form>
                </Form>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Floating Zalo/WhatsApp Button */}
      <a
        href="#"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#0068FF] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
        aria-label="Chat Zalo"
      >
        <MessageCircle className="w-7 h-7" />
      </a>
    </PageLayout>
  );
}
