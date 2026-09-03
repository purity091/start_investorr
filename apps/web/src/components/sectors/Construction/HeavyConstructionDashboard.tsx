import React from 'react';
import SectorDashboardTemplate, { SectorDashboardProps } from '../../features/dashboard/SectorDashboardTemplate';
import { HardHat, Globe, TrendingUp, Zap } from 'lucide-react';

const config: SectorDashboardProps = {
  title: 'البناء الثقيل والبنية التحتية',
  titleEn: 'Heavy Construction',
  subtitle: 'الهندسة المدنية، المرافق الضخمة، والإنشاءات الصناعية لمواجهة أزمات الاقتصاد والمناخ',
  icon: HardHat,
  accent: 'orange',
  pdfLabel: 'تقرير البناء الثقيل (PDF)',

  kpis: [
    { label: 'الأعلى إنفاقاً على البنية التحتية', value: 'الصين', unit: 'استثمار كنسبة من الناتج المحلي', icon: Globe },
    { label: 'أكبر قطاع إنفاق أمريكي', value: 'الطرق السريعة', unit: 'وشبكات الشوارع', icon: TrendingUp },
    { label: 'العلامة الأغلى للبنية التحتية للاتصالات', value: 'Huawei', unit: 'المرتبة الأولى عالمياً', icon: Zap },
  ],

  topMarkets: [
    { 
      label: 'القوة الاستثمارية الضخمة', 
      country: 'الصين', 
      note: 'تتصدر العالم في حجم ونسبة الإنفاق على البنية التحتية، خاصة في شبكات الطاقة والسكك الحديدية فائقة السرعة.',
      icon: Globe
    },
    { 
      label: 'سوق تحديث الشبكات المتقادمة', 
      country: 'الولايات المتحدة', 
      note: 'تخصص ميزانيات ضخمة لتحديث الطرق السريعة المتقادمة وشبكات المياه والكهرباء الحيوية.',
      icon: HardHat
    },
    { 
      label: 'رائد مشاريع الطاقة العملاقة', 
      country: 'كندا / المملكة المتحدة', 
      note: 'تركز هذه الأسواق على تنفيذ مشاريع بنية تحتية هندسية ضخمة في مجالات الطاقة النووية والبديلة.',
      icon: Zap
    }
  ],

  navItems: ['نظرة عامة', 'رؤى الصناعة', 'حجم السوق', 'قطاعات السوق', 'اتجاهات الصناعة', 'قادة الصناعة', 'تعريف الصناعة'],

  sections: [
    {
      id: 'overview',
      title: 'نظرة عامة',
      subtitle: 'Overview',
      content: (
        <div className="space-y-6 text-right">
          <p>
            تسبّب نقص البنية التحتية والمرافق الصناعية والهندسة المدنية في تفاقم العديد من التحديات التي واجهها الاقتصاد العالمي في السنوات الماضية. بسبب التضخم المتزايد والتوترات الجيوسياسية، تطلبت أوروبا بناء بنية تحتية ومرافق طاقة جديدة لتنويع إمداداتها من الطاقة.
          </p>
          <p>
            في السنوات التي أعقبت جائحة كورونا، أدى الازدحام في الموانئ إلى تفاقم مشاكل سلسلة التوريد، وتسببت الاختناقات في المطارات في العديد من التأخيرات، مما زاد من أهمية البنية التحتية اللوجستية والرقمية أكثر من أي وقت مضى.
          </p>
          <p>
            بالإضافة إلى ذلك، هناك حاجة ملحة إلى بنية تحتية مرنة ومقاومة قادرة على تحمّل الظواهر الجوية المتطرفة التي تزداد احتمالية وقوعها بسبب تغير المناخ. وبالتالي، فإن جودة البنية التحتية والاستثمار في الإنشاءات الثقيلة يمثلان درعاً لمواجهة هذه الأزمات وتسهيل النمو الاقتصادي.
          </p>
        </div>
      ),
    },
    {
      id: 'market-size',
      title: 'حجم السوق العالمي',
      subtitle: 'Global Infrastructure Spending',
      content: (
        <div className="space-y-6">
          <p>
            يختلف الإنفاق على البنية التحتية بشكل كبير من بلد إلى آخر لأسباب متعددة، منها تقادم شبكات بعض الدول وحاجتها الماسة للتحديث والتجديد. وبشكل عام، فإن الاستثمار في البنية التحتية كان أعلى في البلدان النامية بالنسبة لحجم اقتصاداتها مقارنةً بدول أوروبا الغربية مثلاً.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-2 gap-4 pt-4">
            {[
              { val: 'الصين', desc: 'الأعلى من حيث النسبة للناتج الإجمالي' },
              { val: 'تحديث الطرق', desc: 'يمتلك نصيب الأسد من الإنفاق محلياً' },
            ].map((stat) => (
              <div key={stat.desc} className="bg-white border border-slate-100 rounded-2xl p-6 text-center shadow-sm">
                <p className="text-2xl font-black text-orange-600">{stat.val}</p>
                <p className="text-sm font-semibold text-slate-500 mt-2">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: 'segments',
      title: 'قطاعات السوق',
      subtitle: 'Water Infrastructure Improvements',
      dark: true,
      content: (
        <div className="space-y-6 text-right">
          <p>
            يمكن أن تتسبب التغيرات المناخية في حدوث جفاف أو فيضانات مدمرة. وعليه، يمكن بناء هياكل ضخمة كالجدران البحرية أو السدود من خلال الهندسة المتطورة للمساعدة في حماية المجتمعات من الفيضانات، وتأمين وحماية الإنتاج الزراعي المتضرر من الجفاف.
          </p>
          <p>
            ورغم هذه التحديات، انخفض الناتج الإنشائي للبنية التحتية الجديدة للمياه في المملكة المتحدة مثلاً في السنوات الأخيرة، إلا أن مناطق أخرى أكثر عرضة لندرة المياه أو الكوارث الطبيعية تستعد لرصد مستويات هائلة من الإنفاق الرأسمالي لمواجهة هذه المعوقات.
          </p>
        </div>
      ),
    },
    {
      id: 'trends',
      title: 'اتجاهات الصناعة',
      subtitle: 'Infrastructure Focus Types',
      content: (
        <div className="space-y-6">
          <div className="flex items-start gap-6">
            <div className="flex-1">
              <p>
                إن البنية التحتية عالية الجودة ضرورية للنمو الاقتصادي لأنها تُسهل عمل أي صناعة. على سبيل المثال، تخصص فرنسا الجزء الأكبر من إنفاقها في الهندسة المدنية لأعمال الطرق، وبدرجة أقل لتوصيلات المياه.
              </p>
              <p className="mt-4">
                في المقابل، كانت بعض أكبر المشاريع العملاقة في كندا والمملكة المتحدة مرتبطة بشكل وثيق ببنيتها التحتية للطاقة بهدف تحقيق الأمان والتنويع الاستراتيجي للطاقة.
              </p>
            </div>
            <div className="hidden md:flex flex-col items-center justify-center p-8 bg-orange-50 rounded-2xl border border-orange-100 shrink-0">
               <HardHat size={48} className="text-orange-600 mb-4" />
               <p className="text-xl font-black text-orange-900">طرق ومواصلات</p>
               <p className="text-xs font-bold text-slate-500 mt-1 uppercase">الأولوية الأولى عالمياً</p>
            </div>
          </div>
        </div>
      ),
    },
  ],

  leaders: [
    { name: 'Fluor Corporation', country: 'الولايات المتحدة', note: 'رائد الإنشاءات الصناعية عالمياً' },
    { name: 'KBR Inc.', country: 'الولايات المتحدة', note: 'تكنولوجيا وبناء مجمعات طاقة كبرى' },
    { name: 'Huawei', country: 'الصين', note: 'أكبر علامة تجارية للبنية التحتية للاتصالات' },
    { name: 'State Grid', country: 'الصين', note: 'رائدة التمديدات الكهربائية عالمياً' },
    { name: 'Vinci', country: 'فرنسا', note: 'أعمال طرق وبنية تحتية أوروبية ضخمة' },
  ],

  definition: `يغطي قسم البناء الثقيل كلاً من بناء البنية التحتية، والإنشاءات الصناعية العملاقة، والهندسة المدنية لإدارة وصيانة الأشغال العامة. تتضمن هذه الصناعة بناء الطرق والطرق السريعة، الكباري والممرات المائية، السدود، المطارات، والسكك الحديدية. كما تفصّل تكاليف الإنشاءات الصناعية كالمناجم ومحطات المعالجة وتوليد الكهرباء.`,

  industryInsights: [
    'الصين تقود بشكل كاسح الاستثمارات الموجهة لتوسيع شبكات نقل الكهرباء الفائقة',
    'البنية التحتية للاتصالات أصبحت المحرك الموازي لشبكات النقل التقليدية لضمان النمو القطاعي',
    'التوجه نحو تطوير مرافق الطاقة يشمل كلاً من الطاقات المتجددة وخطوط الأنابيب الاستراتيجية للنفط والغاز',
    'الإنفاق الحكومي هو المحرك والشريان الرئيسي لتنفيذ المشاريع الكبرى (Heavy Construction)',
  ],

  tags: ['Infrastructure', 'Civil Engineering', 'Energy Networks', 'Highways', 'Water Supply', 'Telecoms'],
};

const HeavyConstructionDashboard: React.FC<Partial<SectorDashboardProps>> = (props) => <SectorDashboardTemplate {...config} {...props} />;

export default HeavyConstructionDashboard;
