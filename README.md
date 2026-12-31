# مدرب سلامة H2S — H2S Safety Trainer

مدرب تدريبي ثنائي اللغة (عربي/إنكليزي) لكبريتيد الهيدروجين H2S، في ملف HTML واحد يعمل دون خادم ودون إنترنت، مصمم ليعمل بسلاسة على الآيفون والحواسيب.

A bilingual (Arabic/English) training aid for hydrogen sulfide (H2S) safety, in a single HTML file that works with no server and no internet, designed to run smoothly on iPhone and desktop.

---

## ⚠️ حدود السلامة — Safety limits (read first)

**بالعربية:** هذا المنتج **تدريبي فقط**. لا يغني عن تدريب H2S معتمد، ولا عن إجراءات موقعك، ولا تصاريح العمل، ولا خطة الطوارئ. أرقام حدود التعرض المذكورة مرجعية عامة معروفة من جهات مثل ACGIH وNIOSH وOSHA؛ **حدود موقعك المعتمدة هي الحكم دائماً** وقد تكون أشد. محاكاة الكاشف نموذج مبسّط للتعليم ولا تتنبأ بقراءات حقيقية. الشهادة القابلة للطباعة شهادة إتمام تدريب داخلي، وليست شهادة معتمدة ولا تؤهّل وحدها للعمل في مناطق H2S. عند أي إنذار حقيقي: أخلِ فوراً عكس الريح إلى نقطة التجمع واتبع خطة طوارئ موقعك.

**In English:** This product is a **training aid only**. It does not replace accredited H2S training, your site procedures, permits to work, or the emergency plan. Exposure figures shown are widely published general references from bodies such as ACGIH, NIOSH and OSHA; **your site's approved limits always govern** and may be stricter. The detector simulator is a simplified teaching model and does not predict real readings. The printable certificate is an internal training-completion certificate, not an accredited qualification, and does not by itself qualify anyone to work in H2S areas. On any real alarm: evacuate immediately upwind to the muster point and follow your site emergency plan.

---

## الميزات — Features

| | العربية | English |
|---|---|---|
| 📚 | ٦ دروس أساسية: الخصائص، حدود التعرض العامة، الكشف، BA/SCBA، الريح ونقطة التجمع، الإنقاذ دون تعريض النفس | 6 core lessons: properties, general exposure limits, detection, BA/SCBA, wind & muster, rescue without becoming a victim |
| 🧭 | ١٢ سيناريو قرارات متفرعاً — اختيارك يغيّر المسار، ٣٠ ثانية لكل قرار، نقاط وشرح فوري لكل اختيار | 12 branching decision scenarios — your choice changes the path, 30 seconds per decision, points and instant explanation for every choice |
| 📟 | محاكاة كاشف غاز: قراءة ppm حية، إنذار منخفض 10 / عالٍ 20 / IDLH ‏100، مؤشرات LED وصوت اختياري، منحنى اتجاه، متغيرات تسرب/مسافة/ريح/اتجاه | Gas detector simulator: live ppm reading, low 10 / high 20 / IDLH 100 alarms, LEDs, optional sound, trend chart, leak/distance/wind/direction controls |
| 🎓 | اختبار نهائي ١٥ سؤالاً، نجاح من ٨٠٪، تصحيح فوري مع إظهار الإجابات الصحيحة | Final test of 15 questions, 80% pass mark, instant grading with correct answers shown |
| 🏅 | شهادة تدريبية للطباعة بالاسم والنتيجة والتاريخ (مع تنبيه حدودها) | Printable training certificate with name, score and date (with its limits stated) |
| 🌐 | عربي كامل RTL وإنكليزي كامل LTR بضغطة زر، يُحفظ اختيار اللغة | Full Arabic RTL and full English LTR at one tap; language choice is remembered |
| 💾 | حفظ أفضل نتيجة (سيناريوهات/اختبار) محلياً على الجهاز فقط | Best score (scenarios/test) saved locally on the device only |
| 📱 | ملف واحد دون خادم أو مكتبات خارجية، متجاوب دون قص، مناسب لآيفون | Single file, no server or external libraries, responsive with no clipping, iPhone-friendly |

## التشغيل — Usage

- افتح `index.html` مباشرة في المتصفح (آيفون/حاسوب). لا تثبيت ولا خادم ولا إنترنت.
- Open `index.html` directly in a browser (iPhone/desktop). No install, server, or internet needed.

## الاختبارات — Tests

```bash
node test.js   # or: npm test
```

تتحقق الاختبارات من: بنية السيناريوهات المتفرعة وسلامة روابطها وثنائية لغتها، عتبات الإنذار وحدودها (10/20/100 ppm)، تقييم الاختبار وحد النجاح ٨٠٪، تغطية الدروس للمواضيع المطلوبة، وخلو الملف من موارد خارجية.

Tests verify: branching-scenario structure, link integrity and bilingual completeness; alarm thresholds and boundaries (10/20/100 ppm); quiz grading and the 80% pass boundary; lesson topic coverage; and that the file has no external resources.

## بنية الملفات — Files

| File | Description |
|---|---|
| `index.html` | التطبيق كاملاً (واجهة + بيانات + منطق) — the whole app (UI + data + logic) |
| `test.js` | اختبارات Node — Node tests |
| `package.json` | بيانات الحزمة وسكربت الاختبار — package metadata and test script |
| `LICENSE` | رخصة MIT — MIT license |
| `README.md` | هذا الملف — this file |

## ملاحظات تصميم — Design notes

- ألوان إنذار مدروسة (كهرماني/أحمر) على خلفية داكنة مريحة للعين، أهداف لمس كبيرة، ودعم مناطق آمنة للآيفون (`viewport-fit=cover`).
- منطق النطاق (الإنذارات، التقييم، نقاط السيناريوهات) معزول عن الواجهة وقابل للاختبار في Node باستخراج سكربت الصفحة.
- لا بيانات شخصية تُجمع أو تُرسل؛ أفضل نتيجة واللغة تُحفظان في `localStorage` على الجهاز فقط.

## الرخصة — License

MIT — انظر `LICENSE`. المحتوى التدريبي بصياغة أصلية؛ الأرقام المرجعية العامة منسوبة لجهاتها (ACGIH/NIOSH/OSHA) ويجب دائماً التحقق من حدود موقعك المعتمدة.

MIT — see `LICENSE`. Training content is originally worded; general reference figures are attributed to their bodies (ACGIH/NIOSH/OSHA) and your site's approved limits must always be verified.
