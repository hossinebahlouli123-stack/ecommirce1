import step1Image from "@/assets/photo_2025-10-11_13-43-07.jpg";
import step2Image from "@/assets/photo_2025-10-11_13-43-08 (2).jpg";
import step3Image from "@/assets/photo_2025-10-11_13-43-08 (3).jpg";
import step4Image from "@/assets/photo_2025-10-11_13-43-08.jpg";

const steps = [
  {
    number: "1",
    title: "حط الماكلة فالكيس",
    description: "اللحم، الحوت، الخضرة... أي حاجة بغيتي تحافظ عليها",
    emoji: "🥩"
  },
  {
    number: "2", 
    title: "دخل الكيس فالآلة",
    description: "حط طرف الكيس فالآلة وسدها",
    emoji: "📥"
  },
  {
    number: "3",
    title: "عيط على الزر",
    description: "زر واحد وكتبدا تسحب الهوا أوتوماتيكيا",
    emoji: "👆"
  },
  {
    number: "4",
    title: "سالا! الماكلة محمية",
    description: "الكيس مسدود بالحرارة والماكلة طرية لأسابيع",
    emoji: "✅"
  }
];

const HowToUseSection = () => {
  return (
    <section id="how-to-use" className="section-padding bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <span className="badge-fresh mb-4 inline-block">سهولة مطلقة</span>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4">
            كيفاش <span className="text-gradient">تستعملها</span>؟ 🤔
          </h2>
          <p className="text-muted-foreground text-lg">
            4 خطوات بسيطة وسالات المسألة!
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Connector line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 -left-3 w-6 h-0.5 bg-primary/30"></div>
                )}
                
                <div className="card-feature text-center relative">
                  {/* Step number */}
                  <div className="absolute -top-4 right-1/2 transform translate-x-1/2 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                    {step.number}
                  </div>
                  
                  {step.number === "1" ? (
                    <img
                      src={step1Image}
                      alt="الخطوة الأولى"
                      className="mb-4 mt-4 w-24 h-24 object-cover rounded-xl mx-auto shadow-soft"
                    />
                  ) : step.number === "2" ? (
                    <img
                      src={step2Image}
                      alt="الخطوة الثانية"
                      className="mb-4 mt-4 w-24 h-24 object-cover rounded-xl mx-auto shadow-soft"
                    />
                  ) : step.number === "3" ? (
                    <img
                      src={step3Image}
                      alt="الخطوة الثالثة"
                      className="mb-4 mt-4 w-24 h-24 object-cover rounded-xl mx-auto shadow-soft"
                    />
                  ) : step.number === "4" ? (
                    <img
                      src={step4Image}
                      alt="الخطوة الرابعة"
                      className="mb-4 mt-4 w-24 h-24 object-cover rounded-xl mx-auto shadow-soft"
                    />
                  ) : (
                    <div className="text-5xl mb-4 mt-4">{step.emoji}</div>
                  )}
                  <h3 className="font-bold text-lg text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button 
            onClick={() => document.getElementById("order")?.scrollIntoView({ behavior: "smooth" })}
            className="btn-cta"
          >
            🛒 طلب دابا - التوصيل سريع
          </button>
        </div>
      </div>
    </section>
  );
};

export default HowToUseSection;
