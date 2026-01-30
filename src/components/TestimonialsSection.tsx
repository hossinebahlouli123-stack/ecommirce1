import { Star } from "lucide-react";

const testimonials = [
  {
    name: "فاطمة من الدار البيضاء",
    text: "والله راه شي حاجة خطيرة! دابا اللحم كيبقى طري أسابيع فالكونجيلاتور بلا ما ياخذ ريحة. مبقيتش كنرمي والو 👏",
    rating: 5,
    avatar: "👩"
  },
  {
    name: "محمد من مراكش",
    text: "أنا صياد وهاد الآلة نقذتني. الحوت كيبقى طري بحال ملي صدتو. شكرا بزاف 🐟",
    rating: 5,
    avatar: "👨"
  },
  {
    name: "خديجة من فاس",
    text: "كنت كنخسر بزاف ديال الخضرة كل أسبوع. دابا كنشري مرة فالشهر وكنحافظ على كلشي طري. توفير كبير! 💰",
    rating: 5,
    avatar: "👩‍🍳"
  },
  {
    name: "يوسف من أكادير",
    text: "سهلة بزاف فالاستعمال، حتى مراتي اللي ما كتفهمش فالتقنية كتستعملها بسهولة. نصحت بيها كل العائلة 👍",
    rating: 5,
    avatar: "👨‍👩‍👧"
  },
  {
    name: "سعاد من الرباط",
    text: "أحسن استثمار درتو للكوزينة ديالي. الماكلة كتبقى صحية وطرية. مرتاحة بزاف! ⭐",
    rating: 5,
    avatar: "👩‍🦱"
  },
  {
    name: "أحمد من طنجة",
    text: "التوصيل كان سريع والآلة خدامة مزيان. جربتها مع اللحم والخضرة والفواكه، كلشي تمام! 🔥",
    rating: 5,
    avatar: "👨‍💼"
  }
];

const TestimonialsSection = () => {
  return (
    <section className="section-padding bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <span className="badge-fresh mb-4 inline-block">آراء الزبناء</span>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4">
            شنو <span className="text-gradient">كيقولو الناس</span>؟ 💬
          </h2>
          <p className="text-muted-foreground text-lg">
            مغاربة بحالك جربوها وعجباتهم!
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="card-feature">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-primary-light flex items-center justify-center text-2xl">
                  {testimonial.avatar}
                </div>
                <div>
                  <h4 className="font-bold text-foreground text-sm">
                    {testimonial.name}
                  </h4>
                  <div className="flex gap-0.5">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                "{testimonial.text}"
              </p>
            </div>
          ))}
        </div>

        {/* Trust stats */}
        <div className="mt-12 grid grid-cols-3 gap-4 max-w-2xl mx-auto">
          <div className="text-center p-4 bg-card rounded-2xl shadow-soft">
            <div className="text-2xl md:text-3xl font-bold text-primary">+2000</div>
            <div className="text-xs md:text-sm text-muted-foreground">زبون راضي</div>
          </div>
          <div className="text-center p-4 bg-card rounded-2xl shadow-soft">
            <div className="text-2xl md:text-3xl font-bold text-primary">4.9/5</div>
            <div className="text-xs md:text-sm text-muted-foreground">تقييم</div>
          </div>
          <div className="text-center p-4 bg-card rounded-2xl shadow-soft">
            <div className="text-2xl md:text-3xl font-bold text-primary">98%</div>
            <div className="text-xs md:text-sm text-muted-foreground">راضين</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
