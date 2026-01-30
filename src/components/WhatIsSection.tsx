const WhatIsSection = () => {
  return (
    <section className="section-padding bg-card">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <span className="badge-fresh mb-4 inline-block">شنو هي؟</span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4">
              آلة <span className="text-gradient">تغليف الماكلة بالفراغ</span> 🔬
            </h2>
          </div>

          <div className="bg-muted rounded-3xl p-6 md:p-10">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <p className="text-lg text-foreground leading-relaxed mb-6">
                  هاد الآلة <strong>كتسحب الهوا كامل</strong> من الكيس ديال الماكلة وكتسدو بالحرارة. 
                  الماكلة كتبقى معزولة تماما على الهوا والباكتيريا! 🦠❌
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  النتيجة؟ <span className="text-primary font-semibold">اللحم، الحوت، الخضرة</span> كيبقاو طريين وبنينين مدة طويلة بزاف، سواء فالكونجيلاتور ولا الثلاجة.
                </p>
                <div className="flex flex-wrap gap-3">
                  <span className="bg-card px-4 py-2 rounded-xl text-sm font-medium shadow-soft">🥩 لحوم</span>
                  <span className="bg-card px-4 py-2 rounded-xl text-sm font-medium shadow-soft">🐟 حوت</span>
                  <span className="bg-card px-4 py-2 rounded-xl text-sm font-medium shadow-soft">🥕 خضرة</span>
                  <span className="bg-card px-4 py-2 rounded-xl text-sm font-medium shadow-soft">🍎 فواكه</span>
                  <span className="bg-card px-4 py-2 rounded-xl text-sm font-medium shadow-soft">🧀 جبن</span>
                </div>
              </div>
              <div className="relative">
                <div className="bg-primary/10 rounded-3xl p-6">
                  <div className="text-center">
                    <div className="text-6xl mb-4">📦➡️🌬️➡️✅</div>
                    <p className="text-sm text-muted-foreground">
                      حط الماكلة ← سحب الهوا ← مسدود ومحمي!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatIsSection;
