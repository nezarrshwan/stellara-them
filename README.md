# Stellara Flex Theme

ثيم مبني ليتوافق هيكليًا مع Twilight في سلة مع:
- `twilight.json` في الجذر
- `src/views/layouts/master.twig`
- الصفحات المسبقة بالمسارات الرسمية داخل `src/views/pages/`
- مكونات الصفحة الرئيسية داخل `src/views/components/home/`
- صفحة المنتج المفردة في `src/views/pages/product/single.twig`
- صفحة قوائم المنتجات في `src/views/pages/product/index.twig`

## قبل الرفع إلى GitHub
ارفع **محتويات هذا المجلد نفسه** إلى جذر المستودع، بحيث يكون `twilight.json` في root مباشرة.

## ملاحظات مهمة
- الهيكل أصبح متوافقًا مع مسارات Twilight الرسمية.
- بعض الصفحات الثانوية عبارة عن shells جاهزة للتطوير حتى لا يفشل التوافق البنيوي.
- صفحة المنتج تعرض طبقة UI محسنة فوق بيانات `product` الحالية بدل إعادة بناء منطق سلة.
- يلزم معاينة أولية داخل Salla Partners بعد الاستيراد للتأكد من المتغيرات الفعلية في المتجر.
