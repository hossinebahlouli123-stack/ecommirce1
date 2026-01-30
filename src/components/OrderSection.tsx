import { Truck, Shield, Phone } from "lucide-react";

const OrderSection = () => {
  return (
    <section id="order" className="section-padding bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <span className="badge-offer mb-4 inline-block text-base">
              🔥 عرض محدود - طلب دابا!
            </span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4">
              <span className="text-gradient">حافظ على ماكلتك</span> ابتداء من اليوم! 🎉
            </h2>
            <p className="text-muted-foreground text-lg">
              ما تضيعش الفرصة - العرض لوقت محدود فقط
            </p>
          </div>

          {/* Order Card */}
          <div className="bg-card rounded-3xl p-6 md:p-10 shadow-float max-w-2xl mx-auto">
            {/* Package details */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 bg-primary-light text-primary-dark px-4 py-2 rounded-full text-sm font-semibold mb-4">
                🎁 الباكاج الكامل
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-foreground mb-4">
                آلة تغليف بالفراغ + أكياس مجانية
              </h3>
              
              <div className="flex items-center justify-center gap-4 mb-6">
                <span className="text-3xl md:text-4xl font-black text-secondary">
                  199 درهم
                </span>
                <span className="text-xl text-muted-foreground line-through">
                  229 درهم
                </span>
              </div>
            </div>

            {/* What's included */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="text-center p-3 bg-muted rounded-xl">
                <div className="text-2xl mb-1">📦</div>
                <div className="text-xs text-muted-foreground">الآلة</div>
              </div>
              <div className="text-center p-3 bg-muted rounded-xl">
                <div className="text-2xl mb-1">🛍️</div>
                <div className="text-xs text-muted-foreground">10 أكياس</div>
              </div>
              <div className="text-center p-3 bg-muted rounded-xl">
                <div className="text-2xl mb-1">📖</div>
                <div className="text-xs text-muted-foreground">دليل</div>
              </div>
            </div>

            {/* CTA Button */}
            <a
              href="https://wa.me/message/RQUBZSQBQ6P2C1"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cta w-full text-xl py-5 pulse-glow mb-6 text-center inline-block"
            >
              🛒 طلب دابا - الدفع عند الاستلام
            </a>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="flex flex-col items-center gap-2">
                <Truck className="w-6 h-6 text-primary" />
                <span className="text-xs text-muted-foreground">توصيل سريع</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Shield className="w-6 h-6 text-primary" />
                <span className="text-xs text-muted-foreground">ضمان الجودة</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Phone className="w-6 h-6 text-primary" />
                <span className="text-xs text-muted-foreground">دعم الزبناء</span>
              </div>
            </div>
          </div>

          {/* Urgency */}
          <div className="text-center mt-8">
            <p className="text-muted-foreground">
              ⚡ <span className="font-semibold text-foreground">المخزون محدود</span> - لا تضيع الفرصة!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrderSection;
