import { ChevronDown } from "lucide-react";
import heroImage from "@/assets/photo_2025-10-11_13-43-07.jpg";

const HeroSection = () => {
  const scrollToOrder = () => {
    document.getElementById("order")?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToHowToUse = () => {
    document.getElementById("how-to-use")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
      {/* Floating badge */}
      <div className="absolute top-4 right-4 md:top-8 md:right-8 z-10">
        <span className="badge-offer">
          🔥 عرض محدود
        </span>
      </div>

      <div className="container mx-auto section-padding">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-right order-2 lg:order-1 fade-in-up">
            <span className="badge-fresh mb-4 inline-block">
              ✨ جديد فالسوق المغربي
            </span>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black leading-tight mb-4 text-foreground">
              ماكلتك طرية 
              <span className="text-gradient"> 5 مرات أكثر</span>
              <br />
              بلا ما تخسر فلوسك! 💰
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-6 max-w-xl mx-auto lg:mx-0 lg:mr-0">
              آلة تغليف بالفراغ كتحافظ على الماكلة ديالك طرية وصحية، وكتوفر عليك الفلوس من التبذير 🥩🥦🐟
            </p>

            {/* Hook for FB/TikTok */}
            <div className="bg-card rounded-2xl p-4 mb-8 shadow-card max-w-lg mx-auto lg:mx-0 lg:mr-0">
              <p className="text-base md:text-lg font-semibold text-foreground">
                ⚡ 30 ثانية غادي تفهم علاش خاصك هاد الآلة:
              </p>
              <ul className="text-muted-foreground text-sm md:text-base mt-2 space-y-1">
                <li>✅ اللحم كيبقى طري شهور بلا ريحة</li>
                <li>✅ بزاف ديال الفلوس كتوفرها</li>
                <li>✅ سهلة بحال الألعاب</li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button onClick={scrollToOrder} className="btn-cta pulse-glow text-xl">
                🛒 طلب دابا
              </button>
              <button onClick={scrollToHowToUse} className="btn-secondary">
                شوف كيفاش خدامة
              </button>
            </div>
          </div>

          {/* Product Image */}
          <div className="order-1 lg:order-2 flex justify-center">
            <div className="relative floating-animation">
              <div className="absolute inset-0 bg-primary/20 rounded-3xl blur-3xl transform scale-90"></div>
              <img 
                src={heroImage} 
                alt="آلة تغليف الماكلة بالفراغ" 
                className="relative z-10 w-full max-w-lg rounded-3xl shadow-float"
              />
              {/* Trust badges */}
              <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                <span className="bg-card px-3 py-1.5 rounded-full text-xs font-semibold shadow-soft flex items-center gap-1">
                  ⭐ 4.9/5
                </span>
                <span className="bg-card px-3 py-1.5 rounded-full text-xs font-semibold shadow-soft flex items-center gap-1">
                  🚚 توصيل سريع
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-slow">
        <ChevronDown className="w-8 h-8 text-muted-foreground" />
      </div>
    </section>
  );
};

export default HeroSection;
