# 📘 مشروع Angular - README

## 🚀 1. الفرق بين SPA و MPA

### 🔹 SPA (Single Page Application)

* عبارة عن صفحة واحدة.
* المحتوى بيتحدث بدون إعادة تحميل الصفحة (Reload).
* أسرع وبيوفر تجربة مستخدم أفضل.
* مثال: تطبيقات Angular.

### 🔹 MPA (Multi Page Application)

* عبارة عن عدة صفحات.
* كل تنقل بين الصفحات بيعمل إعادة تحميل كاملة.
* ده الأسلوب التقليدي في المواقع القديمة.

---

## 🧠 2. الفرق بين MVC و MVVM في Angular

Angular بيستخدم نمط **MVVM (Model-View-ViewModel)**

### 🔹 مكونات MVVM:

* **Model:** البيانات (Data).
* **View:** واجهة المستخدم (HTML).
* **ViewModel:** الكود (TypeScript) اللي بيربط بين البيانات والواجهة.

---

## 📁 3. شرح ملفات الكومبوننت

كل Component في Angular بيتكون من:

* **.ts (TypeScript):** فيه اللوجيك والداتا والفانكشنز.
* **.html:** شكل الصفحة (UI).
* **.css:** التنسيق والتصميم.
* **.spec.ts:** خاص بالـ Testing.

---

## 🔗 4. Interpolation (ربط البيانات)

الـ Interpolation هي طريقة لعرض البيانات من TypeScript داخل HTML.

### مثال:

```html
{{ student.name }}
```

✔ بتستخدم لربط البيانات بشكل مباشر بين الكومبوننت والواجهة.

---
