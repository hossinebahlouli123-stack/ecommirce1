import { ShieldCheck, Snowflake, Clock, Coins, Leaf, Sparkles, Utensils } from "lucide-react";

const benefits = [
  {
    icon: Clock,
    title: "كتبقى الماكلة طريّة مدة أطول",
    description: "اللحم والحوت كيبقاو طريين 5 مرات أكثر من العادي",
    emoji: "⏰"
  },
  {
    icon: Coins,
    title: "كتوفر الفلوس من التبذير",
    description: "ما غاديش ترمي الماكلة اللي فسدات، كل درهم كيحتسب",
    emoji: "💰"
  },
  {
    icon: Sparkles,
    title: "ساهلة فالاستعمال بزاف",
    description: "زر واحد وسالات المسألة، حتى الصغار يقدرو يستعملوها",
    emoji: "✨"
  },
  {
    icon: Utensils,
    title: "مناسبة لجميع أنواع الماكلة",
    description: "اللحوم، الحوت، الخضرة، الفواكه، حتى الشيبس!",
    emoji: "🍖"
  },
  {
    icon: Snowflake,
    title: "مثالية للكونجيلاتور",
    description: "الماكلة ما كتاخذش ريحة الكونجيلاتور أبدا",
    emoji: "❄️"
  },
  {
    icon: ShieldCheck,
    title: "نظافة وصحة 100%",
    description: "بلا هوا = بلا باكتيريا = ماكلة صحية",
    emoji: "🛡️"
  },
  {
    icon: Leaf,
    title: "صديقة للبيئة",
    description: "الأكياس قابلة لإعادة الاستعمال، حافظ على البيئة",
    emoji: "🌿"
  }
];

const BenefitsSection = () => {
  return (
    <section className="section-padding bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <span className="badge-fresh mb-4 inline-block">فوائد لا تُحصى</span>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4">
            علاش هاد الآلة <span className="text-gradient">ضرورية</span> فكل كوزينة؟ 🏠
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            اكتشف كيفاش غادي تغير حياتك فالمطبخ وتوفر عليك الوقت والفلوس
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <div 
              key={index} 
              className="card-feature text-center group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary-light flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="text-3xl">{benefit.emoji}</span>
              </div>
              <h3 className="font-bold text-lg text-foreground mb-2">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground text-sm">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
