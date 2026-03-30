import { PageLayout } from "@/components/layout/PageLayout";
import { AnimatedSection } from "@/components/AnimatedSection";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { MessageCircle, MapPin, Phone, Mail } from "lucide-react";
import { Facebook } from "lucide-react";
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

const contactSchema = z.object({
  name: z.string().min(2, "Vui lòng nhập họ và tên"),
  phone: z.string().min(8, "Vui lòng nhập số điện thoại"),
  address: z.string().optional(),
  date: z.string().optional(),
  package: z.string().optional(),
  message: z.string().optional(),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function Contact() {
  const { toast } = useToast();

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      phone: "",
      address: "",
      date: "",
      package: "",
      message: "",
    },
  });

  function onSubmit(data: ContactFormValues) {
    const text = `KHÁCH ĐẶT LỊCH TỪ WEBSITE HM STUDIO

  Tên: ${data.name}
  SĐT: ${data.phone}
  Địa chỉ: ${data.address || "Không có"}
  Ngày chụp: ${data.date || "Chưa chọn"}
  Gói dịch vụ: ${data.package || "Chưa chọn"}

  Yêu cầu thêm:
  ${data.message || "Không có"}
  `;

    const messengerURL = `https://m.me/103608892648698?ref=${encodeURIComponent(text)}`;

    window.open(messengerURL, "_blank");
  }

  return (
    <PageLayout>
      <div className="pt-32 pb-24 px-6 lg:px-8 bg-background min-h-screen">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24">
          {/* Info Side */}
          <AnimatedSection direction="right" className="w-full lg:w-5/12">
            <h1 className="text-4xl md:text-5xl font-serif mb-6 text-foreground">
              Liên Hệ & Đặt Lịch
            </h1>
            <p className="text-muted-foreground font-light text-lg mb-12">
              Chúng tôi rất vinh dự được kể lại câu chuyện của bạn. Vui lòng
              điền thông tin chi tiết vào biểu mẫu, HM Wedding Studio sẽ liên hệ
              lại với bạn trong thời gian sớm nhất.
            </p>

            <div className="space-y-8 mb-12">
              <div className="flex gap-4 items-start">
                <MapPin className="w-6 h-6 text-primary shrink-0" />
                <div>
                  <h3 className="uppercase tracking-widest text-[11px] font-semibold text-foreground mb-2">
                    Địa Chỉ
                  </h3>
                  <p className="font-light text-muted-foreground">
                    Bến xe cũ - An Thái -Triệu Việt Vương -Hưng Yên
                  </p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <Phone className="w-6 h-6 text-primary shrink-0" />
                <div>
                  <h3 className="uppercase tracking-widest text-[11px] font-semibold text-foreground mb-2">
                    Điện Thoại
                  </h3>
                  <p className="font-serif text-xl text-foreground">
                    097 55 99 316 - 0869 599 503
                  </p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <Mail className="w-6 h-6 text-primary shrink-0" />
                <div>
                  <h3 className="uppercase tracking-widest text-[11px] font-semibold text-foreground mb-2">
                    Email
                  </h3>
                  <p className="font-serif text-xl text-foreground">
                    hmstudiovippro@gmail.com
                  </p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-6 h-6 text-primary shrink-0 flex justify-center items-center">
                  🕒
                </div>
                <div>
                  <h3 className="uppercase tracking-widest text-[11px] font-semibold text-foreground mb-2">
                    Giờ Mở Cửa
                  </h3>
                  <p className="font-light text-muted-foreground">
                    Thứ 2 - Thứ 6: 8:00 - 20:00
                    <br />
                    Thứ 7 ,Chủ Nhật: 7:00 - 20:00
                  </p>
                </div>
              </div>
            </div>

            <div className="aspect-[4/3] overflow-hidden bg-secondary w-full max-w-md rounded-sm">
              <img
                src="https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=2070&auto=format&fit=crop"
                alt="Studio details"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </AnimatedSection>

          {/* Form Side */}
          <AnimatedSection
            direction="left"
            delay={0.2}
            className="w-full lg:w-7/12"
          >
            <div className="bg-card p-8 md:p-12 shadow-sm border border-border">
              <div className="flex flex-col gap-6">

              <a
              href="https://m.me/103608892648698"
              target="_blank"
              className="w-full text-center py-5 bg-blue-600 text-white tracking-widest uppercase text-xs font-semibold hover:bg-blue-700 transition"
              >
              Nhắn Tin Qua Messenger
              </a>

              <p className="text-sm text-muted-foreground text-center">
              HM Wedding Studio sẽ phản hồi ngay khi nhận được tin nhắn của bạn.
              </p>

              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </PageLayout>
  );
}
