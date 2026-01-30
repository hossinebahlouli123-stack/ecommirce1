import { Check } from "lucide-react";
import whyImage from "@/assets/photo_2025-10-11_13-43-06.jpg";

const features = [
  "تقنية سحب الهوا القوية",
  "سدادة حرارية متينة",
  "أكياس مجانية مع الآلة",
  "سهلة التنظيف",
  "حجم صغير ما كتاخذش البلاصة",
  "ضمان الجودة"
];

const WhyThisSection = () => {
  return (
    <section className="section-padding bg-card">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <span className="badge-fresh mb-4 inline-block">الأفضل فالسوق</span>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-6">
                علاش هاد <span className="text-gradient">الآلة</span> وماشي غيرها؟ 🏆
              </h2>
              
              <ul className="space-y-4">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-primary-foreground" />
                    </div>
                    <span className="text-foreground font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-float bg-card/50">
                <img
                  src={whyImage}
                  alt="صورة توضيحية للآلة"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyThisSection;
