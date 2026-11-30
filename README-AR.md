# تطبيق حاسبة الفوركس (FX Calculator) لأندرويد وآيفون

## ما الموجود في المشروع
- `www/` : التطبيق نفسه بالتصميم الجديد. نفس معادلات برنامجك الأصلي، مع واجهة عربي/إنجليزي.
- `android/` : مشروع أندرويد جاهز، والأيقونة مأخوذة من شعارك.
- `ios/` : مشروع آيفون جاهز (Xcode).
- `.github/workflows/build-android.yml` : يبني ملف APK تلقائياً على GitHub.

## أندرويد: الحصول على ملف APK بدون أي برامج
1. افتح حساباً مجانياً على github.com وأنشئ مستودعاً جديداً (New repository).
2. ارفع كل محتويات هذا المجلد (Upload files)، واسحب الملفات والمجلدات كلها.
3. ادخل تبويب **Actions**. بعد 5 إلى 10 دقائق يظهر ملف **FX-Calculator-APK** للتحميل.
4. انقل الـ APK إلى الهاتف وثبّته، ووافق على "التثبيت من مصادر غير معروفة".

لنشر التطبيق على Google Play: حساب مطوّر (25$ مرة واحدة)، ثم نسخة موقّعة (Release AAB) من Android Studio:
Build > Generate Signed Bundle.

## آيفون
يحتاج جهاز **Mac** مع **Xcode**، وحساب Apple Developer (99$ سنوياً) للنشر على App Store:
1. `npm install` ثم `npx cap sync ios`
2. `npx cap open ios` فيفتح Xcode.
3. اختر فريقك من Signing & Capabilities، ثم Product > Archive، ثم ارفعه إلى App Store Connect.

**بديل سريع بدون App Store:** ارفع مجلد `www/` على أي استضافة (مثل Netlify Drop أو GitHub Pages).
افتح الرابط من Safari على الآيفون، ثم مشاركة ← "إضافة إلى الشاشة الرئيسية"، فيظهر كتطبيق بأيقونته ويعمل بدون إنترنت.

## تعديل التطبيق لاحقاً
عدّل `www/index.html` ثم شغّل `npx cap sync`.
