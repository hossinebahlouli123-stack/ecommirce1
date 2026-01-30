const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-12 px-4">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-3xl mb-4">🥩❄️🥦</div>
          <h3 className="text-xl font-bold mb-2">
            آلة تغليف الماكلة بالفراغ
          </h3>
          <p className="text-background/70 mb-6">
            حافظ على ماكلتك طرية وصحية لمدة أطول
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <span className="text-sm text-background/60">📞 خدمة الزبناء متوفرة</span>
            <span className="text-sm text-background/60">•</span>
            <span className="text-sm text-background/60">🚚 توصيل لجميع المدن</span>
            <span className="text-sm text-background/60">•</span>
            <span className="text-sm text-background/60">💳 الدفع عند الاستلام</span>
          </div>

          <button 
            onClick={() => document.getElementById("order")?.scrollIntoView({ behavior: "smooth" })}
            className="btn-cta mb-8"
          >
            🛒 طلب دابا
          </button>

          <div className="border-t border-background/20 pt-6">
            <p className="text-sm text-background/50">
              © 2025 جميع الحقوق محفوظة
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
