/* ==========================================================================
   script.js  =  الكلام والتواريخ والألغاز + كل المنطق (الحركة والعد والألعاب)

   الملف مقسم لجزئين:
     الجزء الأول (الي تعدله): كل الكلام والتواريخ والألغاز.
     الجزء الثاني (لا تلمسه إلا إذا تعرف): الكود اللي يشغل الموقع.
   ========================================================================== */

(function () {
"use strict";


/* ##########################################################################
   الجزء الأول: الي تعدله
   ########################################################################## */

/* ---------- 1) للتجربة ----------
   خليها true إذا تريد تشوف كل شي مفتوح (الشمعة، الكبسولة، اللعبة).
   لازم ترجعها false قبل ما ترسل الموقع لرحمة!                              */
var PREVIEW_MODE = false;


/* ---------- 2) الصورة والبصمة ----------
   حط الملفين بنفس مجلد الموقع.
   إذا ما تريد صوت، خلي VOICE_SRC فاضي ("").                                */
var PHOTO_SRC = "photo.jpg";
var VOICE_SRC = "";            /* مثلاً: "voice.mp3" بعد ما تسجل البصمة */
var HOLD = { ms: 3000 };     /* مدة الضغط بالميلي ثانية: 2000 = ثانيتين */


/* ---------- 3) التواريخ (بتوقيت بغداد +03:00) ---------- */
var BDAY  = new Date("2026-12-07T00:00:00+03:00").getTime();   /* عيد ميلادها: 12/7 الساعة 12 منتصف الليل */
var START = new Date("2025-11-02T00:00:00+03:00").getTime();   /* أول يوم بينكم */


/* ---------- 4) كبسولة الوقت ----------
   d = تاريخ ما تنفتح الرسالة (سنة-شهر-يوم)
   t = التاريخ اللي ينكتب فوق الرسالة
   x = نص الرسالة                                                           */
var CAPSULE = [
  { d: "2026-12-01", t: "12/1", x: "باقيي 6 ايام وتدخلين بعمر جديد وسنة جديدة وسعيدة وحلوة واني وياج هاي ثاني سنة الج واني وياج صح باول عيد ميلاد ما جنت وياج بس هذا العيد الميلاد وياج مو بس اني وياج كلشي بيه وياج ." },
  { d: "2026-12-02", t: "12/2", x: "بهذا اليوم اريد اشكرج واكلج اني ممنون على كل لحظة وعلى كل يوم وعلى كل شهر واحنه سوا وفرحتنا سوا وحزن سوا وكلشي سوا صح جانت اكو هواي عركات بينا بس عادي هو هاي الي تحلي العلاقة ولو ما انتِ اصلااا اني جان هسا دايحح بس انتِ رجعتيني فدوة اروحلج اني كبدي 🫂❤️ ." },
  { d: "2026-12-03", t: "12/3", x: "احلى ايام هاي السنة ولو هي كل ايامنا حلوة بس احلى ايام هي برمضان جنه نسهر ونكعد وانام ونلعب وايام مليانة حب وان شاء الله تصير كل ايامنا هيج يبعدها لكبدي انتِ ." },
  { d: "2026-12-04", t: "12/4", x: "رحوم الحلوةة النازوكة الطيفةة الحساسةة انتِ تدرين لو الدنيا كلهة تتغير وكلشي بيها يتغير بس انتِ تبقين ثابتة بگلبي وحبي الج يزيد ما ينقص وبكل لحظةة انتِ ملكتيني وملكتي حياتي كلهاا يبعد حيلي ." },
  { d: "2026-12-05", t: "12/5", x: "باقي يومين على عيد ميلاد احلى بنوته واطيب بنوته والطف بنوته فدوة لهل بنوته الحلوة مالتي، وأكثر شي احبه بالدنيا والكواكب والكون كله انو اسمع صوتج واحب وافرحح هواييي نن اشوفج تضحكيت وتبتسمين وصوت ضحكتج يطلع خرب لجج اموت من الفرحة، واريدد اسمعها كليوم كليومم صوتج وضحكتج مينمل منهم ابددد ." },
  { d: "2026-12-06", t: "12/6", x: "باجر  باجر احلى يومم بالحياةة واحلى يوم بالسنة باجر يوم ميلاد احلى طفلةة واحلى بنيةة باجر يوم مولد احلى انسانة اجت على الدنيااا فدوة لامج الي جابتج على حياتييي ." }
];


/* ---------- 5) الألغاز ----------
   q    = السؤال
   ok   = الجواب الصح. هذا "نمط" يقبل أكثر من صيغة. مثلاً /اونو|uno/ يقبل "اونو" و"أونو" و"uno".
          (الهمزات والتشكيل والأرقام العربية يتعدلون تلقائياً قبل المقارنة)
   hint = التلميح
   win  = الكلام اللي يطلع لما تجاوب صح
   pg   = صفحة كتاب الذكريات اللي تنفتح: [العنوان، النص]                      */
var RIDDLES = [
  { q: "أطول مدة سهرنا بيها برمضان كانت للساعة شكد؟",
    ok: /(^|[^0-9])10([^0-9]|$)|عشر/, hint: "رقم بين 9 و11.",
    win: "صح! للساعة 10.",
    pg: ["سهرة ما تخلص", "سهرنا لين الساعة 10 وما حسينا بالوقت. لو أكدر أرجع لأي ليلة من ليالي رمضان، أرجع لهاي."] },


  { q: "يا فترة كانت أحلى فترة بهاي السنة؟",
    ok: /رمضان/, hint: "الشهر الكريم، يبدي بحرف الراء.",
    win: "رمضان! أحلى فترة.",
    pg: ["أحلى فترة بالسنة", "رمضان كان أحلى فترة بهاي السنة: سهراتنا، سوالفنا، ألعابنا، وإنتِ وياي بكل لحظة."] },

  { q: "أكثر لعبة خسرتي بيها برمضان؟",
    ok: /اونو|uno/, hint: "لعبة ورق ملونة.",
    win: "اونو! وبعدج ما تتعلمين 😅",
    pg: ["اونو", "أكثر لعبة خسرتي بيها كانت اونو. بس أعترف: الرابح الحقيقي إنتِ، لأن الجائزة كانت وياي."] },
  
  { q: "شنو صار بيوم <bdi dir=\"ltr\">2026/2/13</bdi>؟",
    ok: /رجع|رجوع/, hint: "جواب بكلمة وحدة، يبدي بحرف الراء.",
    win: "رجعتنا! تاريخ رجعتنا لبعض، وأحلى يوم بالحياة.",
    pg: ["13/2/2026", "هذا اليوم رجعنا لبعض. وأكلها بدون تردد: أحلى يوم بحياتي."] },
  { q: "اكثر شي تحبينا؟",
  ok: /حسام|حبيبي/, hint:"هوَ شخص قريبب عليج.كلش .",
  win: "طبعاا تحبيني اني اكثر شي غير اني حبيبج🌚 .",
    pg: ["اكثر شخص تحبينا", "اكيد تحبيني اني اكثر شخص لان كلشي مسويلج ومدللج ومعيشج احسن واحلى حياة بالكرة الارضية احبج بيب ."]
  },

  { q: "اكثر اسم دلع تحبين تكولينا لحسام؟",
    ok: /حسامي|زوجي|نونو|ابو عزوز|حسام|بيبي/, hint: "هذي أسماء دلعي عدج.",
    win: "وكلهم صح: حسامي، ابو عزوز، بيبي، نونو، ابو عز، زوجي.",
    pg: ["أسماء الدلع" ,"حسامي، ابو عزوز، نونو، زوجي. كل كلمة منهم تطلع منج تصير أحلى من اللي قبلها، ولهذا أحبها."] }
];

/* ردود تطلع لما الجواب غلط (تتبدل بالدور) */
var WRONG = [
  "قريبة، جربي مرة ثانية يا رحومتي.",
  "مو هذا، بس أنتِ تعرفينه.",
  "فكري بسوالفنا شوية.",
  "لا لا، تذكري زين."
];


/* ---------- 6) خريطة رحلتكم (الخط الزمني) ----------
   كل سطر: [العنوان أو التاريخ، الوصف]                                       */
var MAP = [
  ["2025/11/2",             "أول يوم، وبداية كل شي."],
  ["انفصالاتنا ورجعاتنا",   "كل مرة رجعنا فيها اخترنا بعض من جديد."],
  ["2026/2/13",             "رجعتنا، أحلى يوم بالحياة."],
  ["رمضان",                 "سهراتنا وألعابنا وسوالفنا."],
  ["عيد الفطر",             "أول عيد فطر نقضيه سوا."],
  ["عيد الأضحى",            "أول عيد أضحى نقضيه سوا."],
  ["2026/12/7",             "عيد ميلادج يا رحومتي."]
];


/* ---------- 7) أسباب أحبج (البطاقات) ---------- */
var REASONS = [
 "احبج بسبب ابتسامتج الحلوة وعيونج وصوتج اللطيف وحنيتج الي .",
  "احبج بسبب اهتمامج بتفاصيلي وحبج الي وخوفج عليه",
  "احبج بسبب كلامج اللطيف والحلو وياي بحيث تصير فراشات بگلبي",
  "احبج بسبب وكفاتج وياي وسند الي وتنسيني همي وتعيشيني براحة وفرح",
  "لأن تحبيني بكل عيوبي وسلبياتي وايجابياتي ",
  "احبج لان تحسسيني مميز وتقويني باوقات ضعفي وتسانديني بكلشي ",
  "احبج لان من تشوفيني فرحان تفرحين وياي واكثر مني ",
  "احبج بسبب اسمج الحلو ووجودج بحياتي وبيومي يتغير مزاجي للاحسن دائما",
  "احبج بسبب صراحتج وياي وكلشي تحجيلي ابسط التفاصيل الي تصيرلج",
  "احبج مثل ما انتِ بدون اي تغير واحبج لان انتِ على طبيعتج"
];


/* ---------- 8) الرسالة الختامية ----------
   كل سطر يظهر بعد اللي قبله. آخر سطر { sign: "..." } هو التوقيع.            */
var FINAL = [
  "رحومتي...",
  "من أول يوم، 2025/11/2، لهسه، وإنتِ أحلى شي صار بحياتي.",
  "مرت علينا سوالف وزعل وبوسات وانفصالات ورجعات، وكل مرة أتأكد إنو انتِ مو بس حبيبتي، إنتِ بيتي.",
  "اليوم ما أكدر أمسك إيدج وأكللج كل عام وإنتِ بخير بوجهج، بس كلبي وياج وين ما تروحين.",
  "كل عام وإنتِ حبيبتي، وكل عام وإنتِ أقرب ناس لروحي.",
  "احبج اميرتي ورويحتي ودنيتي وملكتي، وملكة الكون والحياة.",
  "احبج يا نفسي، ويا اعز احبابي.",
  { sign: "حسام، ابو عزوز، " }
];


/* ##########################################################################
   الجزء الثاني: الكود اللي يشغل الموقع
   ########################################################################## */

/* ---------- أدوات صغيرة ---------- */

/* وضع التجربة: يشتغل إذا PREVIEW_MODE = true أو إذا الرابط ينتهي بـ #preview */
var preview = PREVIEW_MODE || location.hash === "#preview";

/* بوضع التجربة نقدم الساعة حتى تصير قبل الميلاد بساعة، فتنفتح كل الأقسام */
var skew = preview ? (BDAY + 3600000 - Date.now()) : 0;
function now() { return Date.now() + skew; }

function $(selector) { return document.querySelector(selector); }          /* يجيب عنصر من الصفحة */
function pad(n) { return n < 10 ? "0" + n : "" + n; }                       /* 5 تصير 05 */
function el(tag, className, html) {                                          /* يسوي عنصر جديد */
  var e = document.createElement(tag);
  if (className) e.className = className;
  if (html != null) e.innerHTML = html;
  return e;
}

/* هل جهاز المستخدم يريد حركة أقل؟ */
var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;


/* ---------- حفظ التقدم باللعبة ----------
   نخزن بالمتصفح كم لغز حلته رحمة، حتى إذا طلعت ورجعت تكمل من نفس المكان. */
var KEY = "rahma-gift-solved";
function loadProgress() {
  try {
    var v = parseInt(localStorage.getItem(KEY) || "0", 10);
    return isNaN(v) ? 0 : Math.min(v, RIDDLES.length);
  } catch (e) { return 0; }
}
function saveProgress(n) { try { localStorage.setItem(KEY, String(n)); } catch (e) {} }

var solved = preview ? 0 : loadProgress();   /* عدد الألغاز المحلولة */
var cur = 0;                                  /* رقم اللغز الحالي */
var wrong = 0;                                /* عدد المحاولات الغلط باللغز الحالي */
var blown = false;                            /* هل انطفت الشمعة؟ */
var giftBuilt = false;                        /* هل انبنى قسم الهدية؟ */
var lastOpen = null;                          /* هل وصل يوم الميلاد؟ (نتتبع التغيير) */
var lastUnlocked = -1;                        /* كم رسالة مفتوحة بالكبسولة */


/* ---------- القلوب النازلة ---------- */
var cv = $("#fx"), cx = cv.getContext("2d"), parts = [], raf = 0;
var HEART_COLORS = ["#FF7AAA", "#D9376F", "#FFB3CE", "#B8265E", "#FF4F8B"];

function sizeCanvas() { cv.width = window.innerWidth; cv.height = window.innerHeight; }

/* يطلع n قلب من فوق */
function burst(n) {
  if (reduce) return;
  sizeCanvas();
  for (var i = 0; i < (n || 70); i++) {
    parts.push({
      x: Math.random() * cv.width,
      y: -30 - Math.random() * cv.height * .5,
      vx: (Math.random() - .5) * 1.2,        /* حركة جانبية */
      vy: 1.2 + Math.random() * 2.4,         /* سرعة النزول */
      s: 14 + Math.random() * 20,            /* الحجم */
      r: Math.random() * 6.28,               /* الدوران */
      vr: (Math.random() - .5) * .08,
      c: HEART_COLORS[i % HEART_COLORS.length]
    });
  }
  if (!raf) heartLoop();
}
function heartLoop() {
  cx.clearRect(0, 0, cv.width, cv.height);
  parts = parts.filter(function (p) { return p.y < cv.height + 40; });   /* نحذف القلوب اللي طلعت من الشاشة */
  parts.forEach(function (p) {
    p.x += p.vx; p.y += p.vy; p.r += p.vr;
    cx.save();
    cx.translate(p.x, p.y);
    cx.rotate(p.r);
    cx.fillStyle = p.c;
    cx.font = p.s + "px serif";
    cx.textAlign = "center";
    cx.fillText("♥", 0, 0);
    cx.restore();
  });
  if (parts.length) { raf = requestAnimationFrame(heartLoop); }
  else { raf = 0; cx.clearRect(0, 0, cv.width, cv.height); }
}


/* ---------- 1) الواجهة: الشمعة والعد التنازلي ---------- */

/* يحدد شنو يظهر بالواجهة حسب الوقت */
function renderHero() {
  var open = now() >= BDAY;
  $("#count").hidden = open;                                        /* العد يختفي يوم الميلاد */
  $("#flame").style.display = (open && !blown) ? "" : "none";       /* اللهب يبين بس يوم الميلاد قبل الإطفاء */
  $("#candle").setAttribute("data-off", (!open || blown) ? "true" : "false");
  $("#bday").hidden = !blown;                                       /* التهنئة تبين بعد الإطفاء */
  $("#candleNote").textContent = !open
    ? "الشمعة تنتظر يومج."
    : (blown ? "تمنيتي؟ أكيد تمنيتي شي حلو."
             : "اضغطي على الشمعة واستمري لحد ما تنطفي، وتمني أمنية.");
}

/* يشتغل كل ثانية: يحدث العد التنازلي */
function tick() {
  var diff = BDAY - now();
  if (diff > 0) {
    var s = Math.floor(diff / 1000);
    $("#cd").textContent = Math.floor(s / 86400);
    $("#ch").textContent = pad(Math.floor(s % 86400 / 3600));
    $("#cm").textContent = pad(Math.floor(s % 3600 / 60));
    $("#cs").textContent = pad(s % 60);
  }
  var open = diff <= 0;
  if (open !== lastOpen) { lastOpen = open; renderHero(); renderGame(); }   /* إذا وصل يوم الميلاد نحدث الأقسام */
  renderCapsule();
}

/* إطفاء الشمعة */
function blow() {
  if (now() < BDAY || blown) return;
  blown = true;
  holdReset();
  $("#candle").classList.add("out");
  renderHero();
  burst(80);
}

var holdStart = 0, holdRaf = 0;
var RING = 188.5;

function holdReset() {
  if (holdRaf) { cancelAnimationFrame(holdRaf); holdRaf = 0; }
  holdStart = 0;
  $("#candle").classList.remove("holding");
  $("#flame").style.transform = "";
  $("#holdRing").style.opacity = "0";
  $("#holdRing").style.strokeDashoffset = RING;
  if (!blown) renderHero();
}

function holdLoop(t) {
  if (!holdStart) return;
  var p = Math.max(0, Math.min(1, (t - holdStart) / HOLD.ms));
  $("#holdRing").style.opacity = "1";
  $("#holdRing").style.strokeDashoffset = RING * (1 - p);
  $("#flame").style.transform = "scale(" + (1 - 0.55 * p) + "," + (1 - 0.5 * p) + ") skewX(" + (-10 * p) + "deg)";
  if (p >= 1) { blow(); return; }
  holdRaf = requestAnimationFrame(holdLoop);
}

function holdBegin(e) {
  if (now() < BDAY || blown || holdStart) return;
  if (e && e.cancelable) e.preventDefault();
  holdStart = performance.now();
  $("#candle").classList.add("holding");
  $("#candleNote").textContent = "كمّلي... لا تفلتين الشمعة!";
  holdRaf = requestAnimationFrame(holdLoop);
}

var candleEl = $("#candle");
candleEl.addEventListener("pointerdown", holdBegin);
["pointerup", "pointercancel", "pointerleave"].forEach(function (name) {
  candleEl.addEventListener(name, holdReset);
});
candleEl.addEventListener("contextmenu", function (e) { e.preventDefault(); });
candleEl.addEventListener("keydown", function (e) {
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); blow(); }
});

$("#wishForm").addEventListener("submit", function (e) {
  e.preventDefault();
  var input = $("#wish"), text = input.value.trim();
  if (!text) return;
  var lantern = el("span", "lantern");
  lantern.textContent = text;
  $("#wishBox").appendChild(lantern);
  setTimeout(function () { lantern.remove(); }, 6500);
  input.value = "";
  $("#wishOut").textContent = "راحت للسما. أتمنى تتحقق يا رحومتي.";
  burst(30);
});

/* زر "ابدي هديتج" ينزلها لقسم اللعبة */
$("#start").addEventListener("click", function () {
  $("#game").scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
});


/* ---------- 2) كبسولة الوقت ---------- */
function renderCapsule() {
  /* نحسب كم رسالة حان وقتها */
  var n = 0;
  CAPSULE.forEach(function (c) {
    if (now() >= new Date(c.d + "T00:00:00+03:00").getTime()) n++;
  });
  if (n === lastUnlocked) return;     /* ما تغير شي */
  lastUnlocked = n;

  var box = $("#notes");
  box.innerHTML = "";
  CAPSULE.forEach(function (c, i) {
    if (i < n) {
      box.appendChild(el("div", "letter", "<small>" + c.t + "</small><p>" + c.x + "</p>"));          /* مفتوحة */
    } else {
      box.appendChild(el("div", "letter locked", "<small>" + c.t + "</small><p>مقفلة، تنفتح يوم <bdi>" + c.t + "</bdi>.</p>"));   /* مقفلة */
    }
  });
}


/* ---------- 3) اللعبة ---------- */

/* يظهر اللعبة أو القفل حسب الوقت */
function renderGame() {
  var open = now() >= BDAY;
  $("#gameLocked").hidden = open;
  $("#gameBody").hidden = !open;
  if (!open) return;

  renderBook();
  if (solved >= RIDDLES.length) {         /* خلصت كل الألغاز: نفتح الهدية */
    $("#riddle").hidden = true;
    buildGift();
  } else {
    $("#riddle").hidden = false;
    showRiddle(solved);
  }
}

/* يعرض لغز رقم i */
function showRiddle(i) {
  cur = i;
  wrong = 0;
  $("#qnum").textContent = "لغز " + (i + 1) + " من " + RIDDLES.length;
  $("#q").innerHTML = RIDDLES[i].q;
  var a = $("#answer");
  a.value = "";
  a.disabled = false;
  $("#fb").textContent = "";
  $("#fb").className = "fb";
  $("#check").hidden = false;
  $("#hintBtn").hidden = false;
  $("#next").hidden = true;
}

/* يضيف صفحات كتاب الذكريات للألغاز المحلولة */
function renderBook() {
  var book = $("#book");
  for (var i = book.children.length; i < solved && i < RIDDLES.length; i++) {
    var p = RIDDLES[i].pg;
    book.appendChild(el("div", "page", "<small>صفحة " + (i + 1) + " من كتاب ذكرياتنا</small><h3>" + p[0] + "</h3><p>" + p[1] + "</p>"));
  }
}

/* ينظف الجواب قبل المقارنة: يشيل التشكيل، يوحد الهمزات، يحول الأرقام العربية لإنكليزية */
function normalize(s) {
  return s.toLowerCase()
    .replace(/[ً-ٰٟـ]/g, "")                 /* التشكيل والتطويل */
    .replace(/[أإآ]/g, "ا")                  /* أ إ آ → ا */
    .replace(/ة/g, "ه")                                /* ة → ه */
    .replace(/ى/g, "ي")                                /* ى → ي */
    .replace(/[٠-٩]/g, function (d) {                  /* ٠-٩ → 0-9 */
      return "٠١٢٣٤٥٦٧٨٩".indexOf(d);
    })
    .replace(/\s+/g, " ")
    .trim();
}

/* لما تضغط "تحققي" */
$("#form").addEventListener("submit", function (e) {
  e.preventDefault();
  var v = normalize($("#answer").value);
  var fb = $("#fb");

  if (!v) { fb.className = "fb"; fb.textContent = "اكتبي جوابج أول."; return; }

  if (RIDDLES[cur].ok.test(v)) {
    /* ---- جواب صح ---- */
    solved = Math.max(solved, cur + 1);
    if (!preview) saveProgress(solved);
    fb.className = "fb good";
    fb.textContent = RIDDLES[cur].win;
    $("#answer").disabled = true;
    $("#check").hidden = true;
    $("#hintBtn").hidden = true;
    var last = cur === RIDDLES.length - 1;
    $("#next").textContent = last ? "افتحي الهدية" : "اللغز التالي";
    $("#next").hidden = false;
    $("#next").focus();
    renderBook();
    burst(last ? 90 : 25);
  } else {
    /* ---- جواب غلط ---- */
    wrong++;
    fb.className = "fb";
    fb.textContent = WRONG[(wrong - 1) % WRONG.length];
    if (wrong >= 2) fb.textContent += " تلميح: " + RIDDLES[cur].hint;     /* بعد محاولتين نعطيها تلميح */
    var r = $("#riddle");
    r.classList.remove("shake");
    void r.offsetWidth;                                                    /* حتى تعيد الهزة كل مرة */
    r.classList.add("shake");
  }
});

/* زر التلميح */
$("#hintBtn").addEventListener("click", function () {
  $("#fb").className = "fb";
  $("#fb").textContent = "تلميح: " + RIDDLES[cur].hint;
});

/* زر "اللغز التالي" أو "افتحي الهدية" */
$("#next").addEventListener("click", function () {
  if (cur >= RIDDLES.length - 1) {
    $("#riddle").hidden = true;
    buildGift();
    $("#gift").scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  } else {
    showRiddle(cur + 1);
  }
});


/* ---------- 4) الهدية ---------- */
function buildGift() {
  $("#gift").hidden = false;
  if (giftBuilt) return;       /* نبنيها مرة وحدة بس */
  giftBuilt = true;

  /* عدد الأيام من أول يوم */
  $("#days").textContent = Math.max(0, Math.floor((now() - START) / 86400000));

  /* خريطة الرحلة */
  var map = $("#map");
  MAP.forEach(function (x) {
    map.appendChild(el("li", null, "<bdi>" + x[0] + "</bdi><br>" + x[1]));
  });

  /* بطاقات الأسباب (كل وحدة تنقلب بالضغط) */
  var box = $("#reasons");
  REASONS.forEach(function (text, i) {
    var b = el("button", "rc", '<span class="face front">سبب ' + (i + 1) + '</span><span class="face back">' + text + '</span>');
    b.type = "button";
    b.setAttribute("aria-pressed", "false");
    b.addEventListener("click", function () {
      var isOpen = b.classList.toggle("open");
      b.setAttribute("aria-pressed", isOpen ? "true" : "false");
    });
    box.appendChild(b);
  });

  /* الصورة: إذا الملف ما موجود نخفي القسم */
  if (PHOTO_SRC) {
    var img = $("#photo");
    img.onerror = function () { $("#photoBox").hidden = true; };
    img.src = PHOTO_SRC;
    $("#photoBox").hidden = false;
  }
}

/* زر "اكشفي رسالتي": الأسطر تظهر وحدة وحدة */
$("#reveal").addEventListener("click", function () {
  this.hidden = true;
  var box = $("#msg"), i = 0;
  function nextLine() {
    if (i >= FINAL.length) { burst(110); return; }     /* بعد آخر سطر: قلوب */
    var f = FINAL[i++];
    box.appendChild(typeof f === "string" ? el("p", "line", f) : el("p", "line sign", f.sign));
    setTimeout(nextLine, reduce ? 200 : 1700);          /* الفاصل بين الأسطر: 1.7 ثانية */
  }
  nextLine();
});


/* ---------- تشغيل الموقع ---------- */
renderCapsule();               /* نعرض الكبسولة */
tick();                        /* نحدث العد مرة أولى */
setInterval(tick, 1000);       /* وبعدين كل ثانية */

})();
