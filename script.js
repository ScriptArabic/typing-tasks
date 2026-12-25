const SUPABASE_URL = "https://xodsauixunczrzejihvq.supabase.co";
const SUPABASE_KEY = "sb_publishable_kFXi_Fw8n9fKXcsjzjCMbA_bAEGi_cC";
const db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const screens = document.querySelectorAll(".screen");

const ORDER = ["consent", "form", "instructions", "tasks"];

function show(id) {
  screens.forEach(s => s.hidden = s.id !== id);
  const at = ORDER.indexOf(id === "choice" ? "tasks" : id);
  const steps = document.getElementById("steps");
  steps.hidden = at < 0;
  steps.querySelectorAll("li").forEach((li, i) => {
    li.classList.toggle("on", i === at);
    li.classList.toggle("done", i < at);
  });
  window.scrollTo(0, 0);
}

document.querySelectorAll("[data-go]").forEach(btn => {
  btn.addEventListener("click", () => show(btn.dataset.go));
});

const data = {};

const EN = {
  "k1": "Arabic",
  "k2": "Data Collection Tools for Participants",
  "k3": "Welcome",
  "k4": "Research title",
  "k5": "A context-based AI system that detects and corrects text typed in the wrong keyboard language",
  "k6": "Principal investigator",
  "k7": "Prof. Hend S. Al-Khalifa",
  "k8": "Institution",
  "k9": "King Saud University, College of Computer and Information Sciences",
  "k10": "Research team member",
  "k11": "Hoor Ali Mohammed Alqahtani",
  "k12": "Start",
  "k13": "First",
  "k14": "Participant Letter and Consent",
  "k15": "Dear participant",
  "k16": "We invite you to take part in a scientific study of the errors that happen when typing in the wrong keyboard language, such as typing an Arabic word while the keyboard is set to English so that meaningless English letters come out, or the opposite. Please kindly read this letter before you decide to take part",
  "k17": "Research objectives",
  "k18": "Collect real examples of typing errors made with the wrong keyboard layout (Arabic and English) from adult users",
  "k19": "Measure the accuracy of the automatic correction system on these errors and compare it with its accuracy on automatically generated errors",
  "k20": "Classify the types of actual errors and find how often each type occurs",
  "k21": "Build a de-identified dataset for researchers to use",
  "k22": "Who takes part",
  "k23": "Adults (18 years and older) of both genders who type in Arabic and English daily on a computer, from university students and employees",
  "k24": "What is asked of you",
  "k25": "You answer a short form about your age and your device without your name",
  "k26": "You complete at least 12 typing tasks then choose to end the session with the Finish button or continue up to 24 tasks in one session of about 20 minutes through a web page on a desktop or laptop computer only",
  "k27": "In each task you type sentences in Notes or Notepad then return to the page and type another text in the box",
  "k28": "Data that is collected",
  "k29": "Your answers to the form without your name",
  "k30": "Everything you type in the box on the page letter by letter with what you delete and the timing of each key press in order to know the moment an error happens and the moment it is corrected because you may correct your error before pressing Next so it does not appear in the final text",
  "k31": "Browser type and operating system to make sure the tasks were done on a computer",
  "k32": "Each participant is given a number shown at the end of the session",
  "k33": "Data that is not collected",
  "k34": "Your name or any information that identifies you",
  "k35": "What you type in Notes or Notepad since the page cannot reach it",
  "k36": "What you type outside the box",
  "k37": "Confidentiality",
  "k38": "The information is confidential and used for scientific research only",
  "k39": "Answers are stored in a password protected database hosted by Supabase on servers in Germany that only the research team can access and the page does not store your IP address with your answers",
  "k40": "The two annotators see the data after anything that identifies the participant is removed",
  "k41": "Personal information may appear incidentally in the texts and is removed before the data is stored",
  "k42": "Risks",
  "k43": "There are no expected risks beyond normal computer use since the texts are set in advance and you are not asked to type any personal information",
  "k44": "Benefits",
  "k45": "There is no direct benefit to you from taking part but it helps develop systems that correct wrong keyboard language errors for Arab users",
  "k46": "Participation and withdrawal",
  "k47": "Participation is voluntary and unpaid",
  "k48": "You may withdraw at any time without giving any reason and without any effect on you and if you close the page before pressing the Finish button nothing of your answers is saved",
  "k49": "You may request deletion of your data within one month of taking part using the participant number given to you at the end of the session",
  "k50": "Data storage",
  "k51": "Raw data is deleted one year after the research ends",
  "k52": "The de-identified dataset is kept for scientific research purposes",
  "k53": "Contact",
  "k54": "For questions or to request data deletion contact the principal investigator by email: [university email]",
  "k55": "Consent",
  "k56": "I confirm that I am 18 years old or older",
  "k57": "I have read this letter and I agree to take part in this research",
  "k58": "I agree to the publication of examples of the texts I typed in a research dataset after anything that identifies me is removed (optional)",
  "k59": "I agree",
  "k60": "I do not agree",
  "k61": "The tasks start only after ticking the confirmation and consent",
  "k62": "Next",
  "k63": "Second",
  "k64": "Participant Information Form",
  "k65": "No name and all questions are required",
  "k66": "Age group",
  "k67": "18 to 24",
  "k68": "25 to 34",
  "k69": "35 to 44",
  "k70": "45 and older",
  "k71": "Device type",
  "k72": "Desktop computer",
  "k73": "Laptop",
  "k74": "Operating system",
  "k75": "Arabic keyboard layout on Mac",
  "k76": "Arabic - PC",
  "k77": "Arabic - QWERTY",
  "k78": "I don't know",
  "k79": "Arabic keyboard layout on Windows",
  "k80": "Arabic (101)",
  "k81": "Arabic (102)",
  "k82": "Arabic (102) AZERTY",
  "k83": "Do you use the Shift key while typing in Arabic to write hamzas (أ إ آ) or diacritics",
  "k84": "Always",
  "k85": "Sometimes",
  "k86": "Rarely",
  "k87": "I don't use it",
  "k88": "Third",
  "k89": "Controlled Typing Tasks",
  "k90": "Session instructions",
  "k91": "The tasks are done on a desktop or laptop computer only and not on a phone or tablet",
  "k92": "Open Notes on a Mac or Notepad on Windows next to this page",
  "k93": "In each task type the first text in Notes or Notepad then come back to this page and type the second text in the box",
  "k94": "Change the keyboard language yourself when needed as you normally do",
  "k95": "Type at your usual speed and do not make errors on purpose or try to avoid them",
  "k96": "If you notice an error correct it as you normally do",
  "k97": "Type the text yourself without copying or pasting",
  "k98": "After finishing each task press Next and after task 12 you can end the session with the Finish button or continue",
  "k99": "The page does not save what you type in Notes or Notepad",
  "k100": "Session duration",
  "k101": "One session of about 20 minutes in which the participant completes at least 12 tasks then ends the session with the Finish button or continues up to 24 tasks",
  "k102": "Start the tasks",
  "k103": "Type this text in Notes or Notepad",
  "k104": "Then come back and type this text in the box",
  "k105": "Try again",
  "k106": "Participant number",
  "k107": "Keep this number if you want to request deletion of your data within one month of participating",
  "kU1": "King Saud University",
  "kU2": "College of Computer and Information Sciences",
  "kU3": "Form",
  "kU4": "Instructions",
  "kU5": "Tasks",
  "kU6": "For scientific research purposes only",
  "kF1": "Your answers are saved when you press the Finish button",
  "kF2": "Finish the session and save answers",
  "kF3": "You have completed 12 tasks",
  "kF4": "You can now end the session and save your answers or continue the tasks up to 24 tasks",
  "kF5": "Continue the tasks"
};

const MSG = {
  ar: {
    task: (n, total) => `المهمة ${n} من ${total}`,
    saving: "جارٍ الحفظ",
    wait: "لحظة من فضلك",
    thanks: "شكرًا لك",
    saved: "تم حفظ إجاباتك",
    failTitle: "تعذر الحفظ",
    failText: "تأكد من اتصالك بالإنترنت ولا تغلق الصفحة ثم اضغط إعادة المحاولة",
  },
  en: {
    task: (n, total) => `Task ${n} of ${total}`,
    saving: "Saving",
    wait: "One moment please",
    thanks: "Thank you",
    saved: "Your answers have been saved",
    failTitle: "Could not save",
    failText: "Check your internet connection, do not close the page, then press Try again",
  },
};

const AR = {};
document.querySelectorAll("[data-t]").forEach(el => {
  AR[el.dataset.t] = el.textContent;
});

let lang = "ar";

function setLang(l) {
  lang = l;
  data.lang = l;
  document.documentElement.lang = l;
  document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
  const dict = l === "ar" ? AR : EN;
  document.querySelectorAll("[data-t]").forEach(el => {
    el.textContent = dict[el.dataset.t];
  });
  document.querySelectorAll("#langSeg button").forEach(b => {
    b.setAttribute("aria-pressed", b.dataset.lang === l);
  });
  if (!document.getElementById("tasks").hidden) {
    document.getElementById("taskNum").textContent = MSG[lang].task(current + 1, totalShown());
  }
}

document.querySelectorAll("#langSeg button").forEach(b => {
  b.addEventListener("click", () => setLang(b.dataset.lang));
});


const agree = document.getElementById("agree");
const consentNext = document.getElementById("consentNext");

const adult = document.getElementById("adult");

function checkConsent() {
  consentNext.disabled = !(agree.checked && adult.checked);
}

agree.addEventListener("change", checkConsent);
adult.addEventListener("change", checkConsent);

consentNext.addEventListener("click", () => {
  data.adult = true;
  data.consent = true;
  data.publish = document.querySelector('input[name="publish"]:checked').value;
});

const macBlock = document.getElementById("macBlock");
const winBlock = document.getElementById("winBlock");

document.querySelectorAll('input[name="os"]').forEach(r => {
  r.addEventListener("change", () => {
    const isMac = r.value === "macOS";
    macBlock.hidden = !isMac;
    winBlock.hidden = isMac;
    const other = isMac ? "win_layout" : "mac_layout";
    document.querySelectorAll(`input[name="${other}"]`).forEach(x => x.checked = false);
  });
});

const form = document.getElementById("form");
const formNext = document.getElementById("formNext");

function answer(name) {
  const r = document.querySelector(`input[name="${name}"]:checked`);
  return r ? r.value : null;
}

function checkForm() {
  const os = answer("os");
  const layout = os === "macOS" ? answer("mac_layout") : answer("win_layout");
  formNext.disabled = !(answer("age") && answer("device") && os && layout && answer("shift"));
}

form.addEventListener("change", checkForm);

formNext.addEventListener("click", () => {
  const os = answer("os");
  data.age = answer("age");
  data.device = answer("device");
  data.os = os;
  data.layout = os === "macOS" ? answer("mac_layout") : answer("win_layout");
  data.shift = answer("shift");
});

const BANK = [
  ["Buy a phone charger", "هل وصلك الإيميل الذي أرسلته صباحًا؟"],
  ["موعد المراجعة يوم الأحد", "Hi Sara, are you free on Sunday?"],
  ["Pay the internet bill", "لو تقدر ترسل لي الرابط على WhatsApp"],
  ["اشتري خبز وحليب", "Now I'm working on the report"],
  ["Finish the slides", "مثل ما اتفقنا نخلص الـslides اليوم"],
  ["اتصل على الدكتور بكرة", "If you need anything just text me"],
  ["Email the teacher", "اعرف وين الملف؟ دورته في Google Drive وما لقيته"],
  ["الواجب صفحة خمسين", "I sent the file to نورة yesterday"],
  ["Book a table for Friday", "سعر التذكرة كم؟ ابغى ادفع ب Apple Pay"],
  ["اجتماع الفريق يوم الأحد", "Nah I can't come, let's meet on Zoom at 3:30 PM"],
  ["Update the website", "قالت إن الـdeadline بكرة"],
  ["أرسل الرابط للمجموعة", "Can you share the link with the group?"],
  ["Call the bank tomorrow", "يرجى إرسال التقرير النهائي قبل نهاية الأسبوع"],
  ["راجع ملاحظات الاجتماع", "Did you submit the assignment?"],
  ["Check the meeting time", "الاجتماع بكرة في Teams وبعده نكمل الشغل"],
  ["جهز العرض للمشروع", "I'll call سارة after the meeting"],
  ["Submit the form", "غيرت الـpassword حق الإيميل الجامعي"],
  ["موعد المحاضرة الساعة عشرة", "Please send me the PDF before Monday"],
  ["Book the meeting room", "دفعت رسوم التسجيل ب STC Pay أمس"],
  ["راجع الفصل الثالث", "Let's meet at 4:15 PM, OK?"],
  ["Reply to the email", "وش رايك نخلص المشروع قبل الإجازة؟"],
  ["أرسل الجدول للفريق", "Our manager خالد will join us later"],
  ["Print the assignment", "ممكن ترسل لي الملف على Outlook"],
  ["حدد موعد الاجتماع", "Can we move the meeting to Thursday?"],
];

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const k = Math.floor(Math.random() * (i + 1));
    [a[i], a[k]] = [a[k], a[i]];
  }
  return a;
}

function pickTasks(counts) {
  const order = parity => {
    const group = shuffle(BANK.map((_, i) => i).filter(i => i % 2 === parity));
    group.sort((a, b) => (counts[a + 1] || 0) - (counts[b + 1] || 0));
    return group;
  };
  const ar = order(0);
  const en = order(1);
  const first = shuffle(ar.slice(0, 6).concat(en.slice(0, 6)));
  const rest = shuffle(ar.slice(6).concat(en.slice(6)));
  return first.concat(rest);
}

const MIN_TASKS = 12;
let PICK = pickTasks({});
let TASKS = PICK.map(i => BANK[i]);

async function loadCounts() {
  const { data: rows, error } = await db.rpc("task_counts");
  if (error || !rows) return;
  const counts = {};
  rows.forEach(r => { counts[r.bank] = r.n; });
  PICK = pickTasks(counts);
  TASKS = PICK.map(i => BANK[i]);
}

loadCounts();

const typing = document.getElementById("typing");
const taskNext = document.getElementById("taskNext");
const taskFinish = document.getElementById("taskFinish");
let current = 0;
let start = 0;
let events = [];
data.tasks = [];

function totalShown() {
  return current < MIN_TASKS ? MIN_TASKS : TASKS.length;
}

function loadTask() {
  const [t1, t2] = TASKS[current];
  document.getElementById("taskNum").textContent = MSG[lang].task(current + 1, totalShown());
  document.getElementById("taskBar").style.width = `${(current / totalShown()) * 100}%`;
  document.getElementById("text1").textContent = t1;
  document.getElementById("text2").textContent = t2;
  taskFinish.hidden = current < MIN_TASKS;
  typing.value = "";
  taskNext.disabled = true;
  events = [];
  start = performance.now();
}

typing.addEventListener("keydown", e => {
  events.push({ t: Math.round(performance.now() - start), type: "key", code: e.code, key: e.key });
});

typing.addEventListener("input", e => {
  events.push({ t: Math.round(performance.now() - start), type: "input", op: e.inputType, value: typing.value });
  taskNext.disabled = typing.value.trim() === "";
});

typing.addEventListener("paste", e => {
  e.preventDefault();
  events.push({ t: Math.round(performance.now() - start), type: "paste_blocked" });
});

function recordTask() {
  data.tasks.push({
    task: current + 1,
    bank: PICK[current] + 1,
    text1: TASKS[current][0],
    text2: TASKS[current][1],
    final: typing.value,
    events: events,
  });
  current++;
}

function finish() {
  data.tasksDone = data.tasks.length;
  show("thanks");
  save();
}

taskNext.addEventListener("click", () => {
  recordTask();
  if (current === MIN_TASKS) {
    show("choice");
  } else if (current < TASKS.length) {
    loadTask();
    window.scrollTo(0, 0);
  } else {
    finish();
  }
});

taskFinish.addEventListener("click", () => {
  if (typing.value.trim() !== "") recordTask();
  finish();
});

document.getElementById("choiceFinish").addEventListener("click", finish);

document.getElementById("choiceMore").addEventListener("click", () => {
  show("tasks");
  loadTask();
});

document.querySelector('[data-go="tasks"]').addEventListener("click", loadTask);

function makeId() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let id = "P-";
  for (let i = 0; i < 6; i++) {
    id += chars[Math.floor(Math.random() * chars.length)];
  }
  return id;
}

async function save() {
  if (!data.participant) data.participant = makeId();
  const pid = data.participant;
  document.getElementById("retry").hidden = true;
  document.getElementById("thanksTitle").textContent = MSG[lang].saving;
  document.getElementById("thanksText").textContent = MSG[lang].wait;
  data.userAgent = navigator.userAgent;
  data.finishedAt = new Date().toISOString();

  const { error } = await db.from("responses").insert({ participant: pid, payload: data });

  if (error) {
    document.getElementById("thanksTitle").textContent = MSG[lang].failTitle;
    document.getElementById("thanksText").textContent = MSG[lang].failText;
    document.getElementById("retry").hidden = false;
    console.log(error);
    return;
  }

  document.getElementById("thanksTitle").textContent = MSG[lang].thanks;
  document.getElementById("thanksText").textContent = MSG[lang].saved;
  document.getElementById("pid").textContent = pid;
  document.getElementById("pidBox").hidden = false;
}

document.getElementById("retry").addEventListener("click", save);