# دليل الرفع على GitHub والبناء التلقائي

## الخطوة 1: إنشاء Repository على GitHub

1. اذهب إلى https://github.com
2. اضغط على زر **New** أو **+** → **New repository**
3. املأ المعلومات:
   - **Repository name**: `english-tutor-app`
   - **Description**: تطبيق محاسبة لمدرسي اللغة الإنجليزية
   - **Private/Public**: اختر حسب رغبتك
   - **لا تضيف** README, .gitignore, أو license (موجودة بالفعل)
4. اضغط **Create repository**

---

## الخطوة 2: رفع المشروع

افتح CMD أو PowerShell في مجلد المشروع:

```bash
cd C:\Users\pc\Desktop\english-tutor-app-updated

# إذا لم يكن Git مثبتاً، حمّله من: https://git-scm.com/download/win

git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/english-tutor-app.git
git push -u origin main
```

**غيّر `YOUR_USERNAME` باسم حسابك في GitHub!**

---

## الخطوة 3: إعداد Expo Token (للبناء التلقائي)

### 3.1 احصل على Expo Token:

```bash
npx eas-cli login
npx eas-cli whoami
```

سجّل دخول بحساب Expo الخاص بك.

### 3.2 احصل على Token:

في موقع Expo:
1. اذهب إلى: https://expo.dev/accounts/[username]/settings/access-tokens
2. اضغط **Create Token**
3. اسمه: `GitHub Actions`
4. انسخ الـ Token (ستظهر مرة واحدة فقط!)

### 3.3 أضف Token في GitHub:

1. اذهب لـ repository على GitHub
2. Settings → Secrets and variables → Actions
3. اضغط **New repository secret**
4. Name: `EXPO_TOKEN`
5. Value: الصق الـ Token من Expo
6. اضغط **Add secret**

---

## الخطوة 4: تشغيل البناء

### تلقائياً:
- كل push للـ main branch سيبني APK تلقائياً

### يدوياً:
1. اذهب لـ repository
2. Actions tab
3. اختر workflow "Build Android APK"
4. اضغط **Run workflow**

---

## الخطوة 5: تحميل APK

بعد انتهاء البناء (10-15 دقيقة):

1. اذهب لحسابك في https://expo.dev
2. Projects → english-tutor-app
3. Builds
4. اضغط على آخر build
5. حمّل APK!

---

## ملاحظات مهمة:

### إذا كنت في سوريا:
- قد تحتاج **VPN** للوصول إلى expo.dev
- GitHub نفسه **يعمل بدون VPN**
- البناء يحدث في السحابة (لا يحتاج جهازك)

### البدائل المجانية الأخرى:
- **Codemagic**: https://codemagic.io (500 دقيقة/شهر مجاناً)
- **AppCenter**: https://appcenter.ms (Microsoft - مجاني)

---

## استكشاف الأخطاء:

### خطأ: "EXPO_TOKEN not found"
- تأكد من إضافة Secret في GitHub Settings

### خطأ: "Build failed"
- راجع logs في Actions tab
- تأكد من صحة ملف `app.config.ts`

### خطأ: "EAS project not found"
- تأكد من وجود `extra.eas.projectId` في `app.config.ts`

---

## الدعم:

إذا واجهت مشاكل:
1. راجع logs في GitHub Actions
2. راجع builds في expo.dev
3. اطلب مساعدة في مجتمعات Expo

Good luck! 🚀
