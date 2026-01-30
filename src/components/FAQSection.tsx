import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "واش ساهل الاستعمال؟",
    answer: "نعم! سهلة بزاف. غير زر واحد وكتخدم أوتوماتيكيا. حتى اللي ما عمرو استعمل آلة بحال هادي غادي يقدر يستعملها من أول مرة. معاها دليل بالصور."
  },
  {
    question: "واش كتشد مع جميع أنواع الماكلة؟",
    answer: "أيه! كتخدم مع اللحوم، الحوت، الخضرة، الفواكه، الجبن، وحتى المأكولات الجافة بحال الشيبس والكاوكاو. تقريبا أي حاجة بغيتي تحافظ عليها طرية."
  },
  {
    question: "واش كتتشحن ولا بالكهرباء؟",
    answer: "كتخدم بالكهرباء (220V) - نفس البريزة العادية ديال الدار. ما كتحتاجش شي تشحين خاص."
  },
  {
    question: "كيفاش كيوصل الطلب؟",
    answer: "التوصيل سريع لجميع مدن المغرب! كتوصلك للباب ديالك. الدفع عند الاستلام متوفر. عادة التوصيل كياخذ 2-5 أيام حسب المدينة."
  },
  {
    question: "الأكياس فين نشريهم من بعد؟",
    answer: "معاها أكياس مجانية فالبداية! ومن بعد تقدر تشري أكياس إضافية من عندنا. الأكياس قابلة لإعادة الاستعمال عدة مرات."
  },
  {
    question: "واش عندها ضمان؟",
    answer: "نعم! عندنا ضمان على جودة المنتج. إلا كان شي عيب فالصناعة، كنبدلوها ليك. رضا الزبون أولوية ديالنا."
  },
  {
    question: "واش كتاخذ بزاف ديال البلاصة؟",
    answer: "لا! حجمها صغير ومناسب. تقدر تحطها فأي ركن فالكوزينة. مصممة باش ما تاخذش البلاصة."
  }
];

const FAQSection = () => {
  return (
    <section className="section-padding bg-card">
      <div className="container mx-auto">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="badge-fresh mb-4 inline-block">أسئلة شائعة</span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4">
              عندك <span className="text-gradient">سؤال</span>؟ 🤷
            </h2>
            <p className="text-muted-foreground text-lg">
              هنا الأجوبة على الأسئلة اللي كيطرحوها الناس بزاف
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-muted rounded-2xl px-6 border-none"
              >
                <AccordionTrigger className="text-right font-bold text-foreground hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
