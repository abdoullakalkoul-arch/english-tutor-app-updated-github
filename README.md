# محاسبة مدرس اللغة الإنجليزية

تطبيق محاسبة لمدرسي اللغة الإنجليزية لإدارة الطلاب والمجموعات والجلسات المالية.

## المميزات

- ✅ إدارة الطلاب والمجموعات
- ✅ تتبع الجلسات والحضور
- ✅ حساب المستحقات المالية
- ✅ تقارير مالية شاملة
- ✅ واجهة عربية كاملة (RTL)
- ✅ قاعدة بيانات محلية (SQLite)

## التقنيات المستخدمة

- React Native (Expo Router)
- TypeScript
- Drizzle ORM
- SQLite
- React Native Paper

## التثبيت

```bash
npm install
```

## التشغيل

```bash
npx expo start
```

## بناء APK

### باستخدام EAS Build:

```bash
npm install -g eas-cli
eas login
eas build -p android --profile preview
```

### باستخدام GitHub Actions:

ارفع المشروع على GitHub وسيبني APK تلقائياً.

## الإعدادات

المشروع يستخدم `app.config.ts` للإعدادات. 

راجع الملف لتخصيص:
- اسم التطبيق
- Package name
- الأيقونات
- EAS Project ID

## الترخيص

هذا المشروع خاص بمدرس اللغة الإنجليزية.
