// =============================================================================
//  ELBIN Mini App - app.js
//  این فایل فرم پرسشنامه را می‌سازد، جمع هر بخش را به‌صورت زنده اعتبارسنجی
//  می‌کند و در نهایت پاسخ‌ها را به آدرس Google Apps Script ارسال می‌کند.
// =============================================================================

// -----------------------------------------------------------------------------
// تنظیمات: آدرس Web App گوگل اسکریپت را اینجا (یا در فایل config.js) قرار دهید
// -----------------------------------------------------------------------------
const CONFIG = {
  // آدرس دیپلوی‌شده‌ی Apps Script Web App (بعد از دیپلوی، این مقدار را عوض کنید)
  APPS_SCRIPT_URL: window.ELBIN_APPS_SCRIPT_URL || "https://script.google.com/macros/s/REPLACE_WITH_YOUR_DEPLOYMENT_ID/exec",
  // اگر در Code.gs مقدار SHARED_SECRET تنظیم کرده‌اید، همان مقدار را اینجا قرار دهید
  SHARED_SECRET: window.ELBIN_SHARED_SECRET || ""
};

// -----------------------------------------------------------------------------
// ساختار پرسشنامه: ترتیب دقیقاً باید با ترتیب گویه‌ها در Code.gs یکی باشد
// (چون بک‌اند فقط بر اساس اندیس گویه، نقش تیمی مربوطه را تشخیص می‌دهد)
// -----------------------------------------------------------------------------
const SECTIONS = [
  {
    title: "۱- هنگامی که در یک پروژه با افراد دیگر مشغول می‌شوید:",
    items: [
      "می‌توانم در مورد پیگیری و سازماندهی کارهایی که می‌بایست انجام شوند قابل اعتماد باشم",
      "از قلم‌افتادگی‌ها و خطاهایی که توسط افراد دیگر ملاحظه نگردیده را جمع‌آوری می‌نمایم.",
      "من هنگامی‌که جلسات از مسیر و هدف اصلی‌شان فاصله می‌گیرند شدیداً عکس‌العمل نشان می‌دهم",
      "اگر کاری را بپذیرم به نتیجه رساندن آن بیش از هر موضوعی برایم اهمیت دارد.",
      "من بی‌طرفانه نظریات دیگران را تجزیه و تحلیل می‌کنم و نقاط ضعف و قوتشان را درمی‌یابم",
      "من مشتاق به پیدا کردن آخرین نظریه‌ها و پیشرفت‌ها هستم",
      "من استعداد سازماندهی افراد را دارم",
      "من همیشه آمادگی پشتیبانی و حمایت از نظرات و پیشنهادات خوب و مناسب که کمک به حل مجدد مسئله می‌کند را دارم"
    ]
  },
  {
    title: "۲- در جستجوی رضایت و خشنودی در بین کارم:",
    items: [
      "دوست دارم که تأثیر قوی و فوق‌العاده بر روی تصمیمات داشته باشم",
      "این توانایی را دارم که کارهایی که نیاز به توجه و رسیدگی و تمرکز بالایی دارند را انجام دهم",
      "علاقه‌مند به کمک به همکارانم در مشکلاتشان می‌باشم",
      "به تفاوت‌های موجود بین گزینه‌های مختلف اهمیت زیادی می‌دهم",
      "از مطالعه و ارزیابی نظریات و تکنیک‌های گوناگون لذت می‌برم",
      "به داشتن رویکردی خلاق در حل مسئله گرایش دارم",
      "بیشتر مجذوب کارهای عملی و قابل‌اجرا می‌باشم تا اندیشه‌های جدید و نو",
      "از تطبیق نقطه‌نظرات گوناگون و متفاوت لذت می‌برم"
    ]
  },
  {
    title: "۳- هنگامی که تیم سعی در حل یک مسئله پیچیده خاص را دارد:",
    items: [
      "قابلیت استفاده مفید از توانایی‌ها و استعدادهای دیگران را دارم و می‌توانم آنها را هماهنگ کنم",
      "به دنبال نظراتی هستم که کاربرد بیشتری را نسبت به یک عمل سریع دارند",
      "آمادگی کمک در هر زمانی که بتوانم را دارم",
      "تحت هر شرایطی از یک رویکرد سیستماتیک یکنواخت استفاده می‌کنم",
      "تمایل به ارزیابی کامل پیشنهادات قبل از انتخاب دارم",
      "برای یک مسئله طولانی دنباله‌دار یک رویکرد جدید را ایجاد می‌کنم",
      "در صورت لزوم می‌توانم نظراتم را به‌طور مؤثر و قوی به دیگران بشناسانم",
      "در جاهایی که امکان بروز مشکل از آنها می‌رود کاوش و پیگیری می‌کنم"
    ]
  },
  {
    title: "۴- در انجام کار روزانه:",
    items: [
      "دوست دارم که هیچ نقطه ابهامی در کار و هدفم نباشد",
      "تمایل به تأکید نقطه‌نظراتم در جلسات دارم",
      "می‌توانم با افراد زیادی کار کنم به شرطی که آنها کار مورد نظر را دارای ارزش بدانند تا در کار همکاری کنند",
      "از اینکه دائماً مشغول باشم رضایتمند و خشنود هستم",
      "معمولاً قادرم که برای تکذیب موضوعات نادرست استدلالی بیابم",
      "مایلم طرح‌هایی را که از نظر دیگران بی‌ربط و غیرمربوطند، کشف کنم",
      "به پیگیری نظرات جالب و آشنایی با دوستان جدید علاقه زیادی دارم",
      "علاقه کمی به شناخت بهتر افراد دارم"
    ]
  },
  {
    title: "۵- اگر به‌طور ناگهانی یک کار مشکل با زمان محدود و افراد ناآشنا به من داده شود:",
    items: [
      "در رسیدن به توافق با دیگران مهارت دارم",
      "تلاش می‌کنم که ساختاری مؤثر را شکل دهم",
      "می‌توانم با افرادی که تغییرات زیادی در خصوصیات و نظراتشان دارند کار کنم",
      "می‌توانم حس اضطراری و بحرانی بودن شرایط را در افراد ایجاد کنم",
      "احساساتم به‌ندرت بر قضاوت و داوری‌ام اثر می‌گذارد",
      "احساس می‌کنم اگر بتوانم به نظراتی یکسان در گروه برسیم گاهی ارزشمند است که برخی از برنامه‌های موقتی را متحمل شویم",
      "غالباً فردی را که دارای دانش تخصصی مناسب و خوبی است را می‌شناسم (در صورت لزوم)",
      "غالباً در یک کار گروهی بدون ابتکار و خلاقیت عمل می‌کنم"
    ]
  },
  {
    title: "۶- هنگامی که به‌طور ناگهانی از رسیدگی به یک پروژه جدید خواسته می‌شود:",
    items: [
      "از گرفتن مقام ریاست خوشحال می‌شوم اگر این عمل لازم باشد",
      "شروع به جستجوی نظرات و راه‌حل‌های ممکن می‌کنم",
      "به مسئله با یک شیوه تحلیلی دقیق نزدیک می‌شوم",
      "علاقه‌مند به اتمام پروژه فعلی هستم، پیش از آنکه پروژه بعدی را شروع کنم",
      "به همکاران و ابتکارهای آنها پاسخ مثبت می‌دهم",
      "اکثر مواقع توانایی به‌کارگیری نگاهی مستقل و ابتکاری را در موقعیت‌های مختلف دارم",
      "توانایی استفاده از دیگران در صورت لزوم را دارم",
      "در برابر کارهایی که اهدافشان به درستی مشخص نگردیده به سختی تسلیم می‌شوم"
    ]
  },
  {
    title: "۷- نحوه همکاری در پروژه‌های گروهی عموماً:",
    items: [
      "فکر می‌کنم استعداد گروه‌بندی گام‌هایی که نیاز به برداشتن دارند را دارا هستم و می‌توانم شرح گسترده‌ای در مورد آنها بدهم",
      "شاید قضاوت‌های من زمان‌بر باشد ولی به هدف نزدیک است.",
      "ارتباطات و تماس‌های افراد می‌تواند در شیوه عملکرد و کار کردن من تأثیرگذار باشد",
      "دقت خاصی در یافتن نکات ریز به‌طور صحیح و دقیق دارم",
      "می‌توانم دو روی مسئله را ببینم و تصمیمی قابل‌قبول برای تمام آنها اتخاذ نمایم",
      "نحوه استفاده از نظرات و تکنیک‌ها، در روابط جدید را می‌توانم درک کنم",
      "به کارهای گروهی اعتقاد بیشتری دارم",
      "پیشرفت مناسبی را با دیگران خواهم داشت و با تمام وجود برای گروه فعالیت می‌کنم"
    ]
  }
];

// -----------------------------------------------------------------------------
// راه‌اندازی Telegram WebApp (در صورت اجرا داخل تلگرام)
// -----------------------------------------------------------------------------
let tg = null;
try {
  if (window.Telegram && window.Telegram.WebApp) {
    tg = window.Telegram.WebApp;
    tg.ready();
    tg.expand();
  }
} catch (e) { /* اجرا خارج از تلگرام هم مجاز است */ }

// -----------------------------------------------------------------------------
// رندر بخش‌های پرسشنامه
// -----------------------------------------------------------------------------
const sectionsContainer = document.getElementById("sections-container");
const sectionStates = SECTIONS.map(() => ({ complete: false }));

function makeGaugeSVG(id) {
  const r = 16;
  const c = 2 * Math.PI * r;
  return `
    <svg width="44" height="44" viewBox="0 0 44 44" class="shrink-0">
      <circle cx="22" cy="22" r="${r}" fill="none" stroke="#E4E9EA" stroke-width="5"></circle>
      <circle id="${id}" cx="22" cy="22" r="${r}" fill="none" stroke="#C4432B" stroke-width="5"
        stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c}"
        transform="rotate(-90 22 22)" class="gauge-ring"></circle>
    </svg>`;
}

SECTIONS.forEach((section, sIdx) => {
  const card = document.createElement("section");
  card.className = "section-card bg-panel border border-line rounded-2xl p-5 mb-6 fade-in";
  card.id = `section-${sIdx}`;

  const itemsHtml = section.items.map((text, qIdx) => `
    <div class="flex items-start gap-3 py-2.5 border-b border-line/70 last:border-0">
      <input
        type="number" min="0" max="10" step="1" value=""
        data-section="${sIdx}" data-q="${qIdx}"
        class="score-input w-16 shrink-0 text-center border border-line rounded-lg py-2 text-sm font-bold tab-num focus:outline-none focus:ring-2 focus:ring-teal/40 focus:border-teal"
        placeholder="۰" />
      <p class="text-sm leading-6 text-ink/85 pt-1.5">${text}</p>
    </div>
  `).join("");

  card.innerHTML = `
    <div class="flex items-center justify-between mb-3">
      <h3 class="font-black text-[15px] leading-6 flex items-start gap-2">
        <span class="w-6 h-6 mt-0.5 shrink-0 rounded-full bg-teal text-white text-xs flex items-center justify-center font-bold">${sIdx + 2}</span>
        <span>${section.title}</span>
      </h3>
      <div class="relative flex items-center justify-center">
        ${makeGaugeSVG(`gauge-${sIdx}`)}
        <span id="gauge-label-${sIdx}" class="absolute text-xs font-black tab-num">۰</span>
      </div>
    </div>
    ${itemsHtml}
    <div id="section-msg-${sIdx}" class="text-xs font-bold mt-3 text-alert">مجموع باید دقیقاً ۱۰ شود (فعلی: ۰)</div>
  `;

  sectionsContainer.appendChild(card);
});

// -----------------------------------------------------------------------------
// اعتبارسنجی زنده هر بخش
// -----------------------------------------------------------------------------
const r = 16;
const circumference = 2 * Math.PI * r;

function toFa(num) {
  return String(num).replace(/[0-9]/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]);
}

function updateSection(sIdx) {
  const inputs = document.querySelectorAll(`.score-input[data-section="${sIdx}"]`);
  let sum = 0;
  inputs.forEach(inp => {
    const v = parseInt(inp.value, 10);
    if (!isNaN(v) && v > 0) sum += v;
  });

  const gauge = document.getElementById(`gauge-${sIdx}`);
  const label = document.getElementById(`gauge-label-${sIdx}`);
  const msg = document.getElementById(`section-msg-${sIdx}`);

  const ratio = Math.min(sum, 10) / 10;
  gauge.style.strokeDashoffset = String(circumference * (1 - ratio));
  label.textContent = toFa(sum);

  const complete = sum === 10;
  sectionStates[sIdx].complete = complete;

  if (sum > 10) {
    gauge.setAttribute("stroke", "#C4432B");
    msg.textContent = `مجموع نباید بیشتر از ۱۰ شود (فعلی: ${toFa(sum)})`;
    msg.className = "text-xs font-bold mt-3 text-alert";
  } else if (complete) {
    gauge.setAttribute("stroke", "#2F6F6B");
    msg.textContent = "این بخش تکمیل و متعادل است ✓";
    msg.className = "text-xs font-bold mt-3 text-teal";
  } else {
    gauge.setAttribute("stroke", "#C98A2E");
    msg.textContent = `مجموع باید دقیقاً ۱۰ شود (فعلی: ${toFa(sum)})`;
    msg.className = "text-xs font-bold mt-3 text-amberD";
  }

  updateGlobalProgress();
}

function updateGlobalProgress() {
  const doneCount = sectionStates.filter(s => s.complete).length;
  document.getElementById("progress-count").textContent = `${toFa(doneCount)}/۷`;
  document.getElementById("progress-bar").style.width = `${(doneCount / 7) * 100}%`;
  document.getElementById("footer-status").textContent = `${toFa(doneCount)} از ۷ بخش تکمیل شده`;

  const submitBtn = document.getElementById("submit-btn");
  const infoOk = allStudentFieldsFilled();
  submitBtn.disabled = !(doneCount === 7 && infoOk);
}

function allStudentFieldsFilled() {
  const ids = ["fullName", "nationalId", "organization", "jobTitle", "courseTitle", "teacherName"];
  return ids.every(id => document.getElementById(id).value.trim().length > 0);
}

document.addEventListener("input", (e) => {
  if (e.target.classList.contains("score-input")) {
    let v = parseInt(e.target.value, 10);
    if (!isNaN(v) && v > 10) e.target.value = 10;
    if (!isNaN(v) && v < 0) e.target.value = 0;
    updateSection(Number(e.target.dataset.section));
  }
  if (["fullName","nationalId","organization","jobTitle","courseTitle","teacherName"].includes(e.target.id)) {
    updateGlobalProgress();
  }
});

// مقداردهی اولیه‌ی گیج‌ها
SECTIONS.forEach((_, sIdx) => updateSection(sIdx));

// -----------------------------------------------------------------------------
// ارسال فرم
// -----------------------------------------------------------------------------
function showError(text) {
  const box = document.getElementById("error-box");
  box.textContent = text;
  box.classList.remove("hidden");
  box.scrollIntoView({ behavior: "smooth", block: "center" });
}

function hideError() {
  document.getElementById("error-box").classList.add("hidden");
}

function collectPayload() {
  const student = {
    fullName: document.getElementById("fullName").value.trim(),
    nationalId: document.getElementById("nationalId").value.trim(),
    organization: document.getElementById("organization").value.trim(),
    jobTitle: document.getElementById("jobTitle").value.trim(),
    courseTitle: document.getElementById("courseTitle").value.trim(),
    teacherName: document.getElementById("teacherName").value.trim()
  };

  // اطلاعات کاربر تلگرام (در صورت وجود) به‌عنوان اطلاعات کمکی
  if (tg && tg.initDataUnsafe && tg.initDataUnsafe.user) {
    student.telegramUserId = tg.initDataUnsafe.user.id;
    student.telegramUsername = tg.initDataUnsafe.user.username || "";
  }

  const sections = SECTIONS.map((section, sIdx) => {
    return section.items.map((_, qIdx) => {
      const inp = document.querySelector(`.score-input[data-section="${sIdx}"][data-q="${qIdx}"]`);
      const v = parseInt(inp.value, 10);
      return isNaN(v) ? 0 : v;
    });
  });

  return { student, sections, secret: CONFIG.SHARED_SECRET };
}

document.getElementById("submit-btn").addEventListener("click", async () => {
  hideError();

  const doneCount = sectionStates.filter(s => s.complete).length;
  if (doneCount !== 7 || !allStudentFieldsFilled()) {
    showError("لطفاً اطلاعات فردی و همه‌ی ۷ بخش پرسشنامه را کامل و متعادل (مجموع هر بخش = ۱۰) کنید.");
    return;
  }

  const btn = document.getElementById("submit-btn");
  btn.disabled = true;
  btn.textContent = "در حال ارسال...";

  try {
    const payload = collectPayload();
    const res = await fetch(CONFIG.APPS_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" }, // برای جلوگیری از CORS preflight در Apps Script
      body: JSON.stringify(payload)
    });
    const data = await res.json();

    if (!data.ok) {
      throw new Error(data.error || "خطای نامشخص در ثبت پاسخ‌ها.");
    }

    document.getElementById("sections-container").classList.add("hidden");
    document.querySelectorAll("main > section").forEach(s => {
      if (s.id !== "success-box") s.classList.add("hidden");
    });
    document.getElementById("success-box").classList.remove("hidden");
    document.getElementById("footer-bar").classList.add("hidden");

    if (tg && tg.HapticFeedback) tg.HapticFeedback.notificationOccurred("success");
    if (tg && tg.close) setTimeout(() => tg.close(), 3500);

  } catch (err) {
    showError("ارسال با خطا مواجه شد: " + err.message);
    btn.disabled = false;
    btn.textContent = "ثبت و ارسال پاسخ‌ها";
    if (tg && tg.HapticFeedback) tg.HapticFeedback.notificationOccurred("error");
  }
});
