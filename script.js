const SUPABASE_URL = "https://xodsauixunczrzejihvq.supabase.co";
const SUPABASE_KEY = "sb_publishable_kFXi_Fw8n9fKXcsjzjCMbA_bAEGi_cC";
const db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const screens = document.querySelectorAll(".screen");

function show(id) {
  screens.forEach(s => s.hidden = s.id !== id);
  window.scrollTo(0, 0);
}

document.querySelectorAll("[data-go]").forEach(btn => {
  btn.addEventListener("click", () => show(btn.dataset.go));
});

const data = {};

const EN = {
  "k1": "Data Collection Tools for Participants",
  "k2": "Welcome",
  "k3": "Research title",
  "k4": "A context-based AI system that detects and corrects text typed in the wrong keyboard language",
  "k5": "Principal investigator",
  "k6": "Prof. Hend Al-Khalifa",
  "k7": "Institution",
  "k8": "King Saud University",
  "k9": "Research team member",
  "k10": "Hoor Ali Mohammed",
  "k11": "Start",
  "k12": "First",
  "k13": "Participant Letter and Consent",
  "k14": "Research objectives",
  "k15": "Collect real examples of typing errors made with the wrong keyboard layout (Arabic and English) from adult users",
  "k16": "Measure the accuracy of the automatic correction system on these errors and compare it with its accuracy on automatically generated errors",
  "k17": "Classify the types of actual errors and find how often each type occurs",
  "k18": "Build a de-identified dataset for researchers to use",
  "k19": "Participants",
  "k20": "Adults (18 years and older) of both genders who type in Arabic and English daily on a computer, from university students and employees",
  "k21": "What is asked of the participant",
  "k22": "Controlled typing tasks: the participant types specific short texts, switching between two applications and two languages, in one session of about 20 minutes through a web page",
  "k23": "A natural typing error recording tool that runs on the participant's device for one to two weeks on macOS",
  "k24": "Data",
  "k25": "The participant's name is not requested in any tool and each participant is given a number",
  "k26": "The recording tool records only the word in which the error occurred and the words around it, not everything the participant types",
  "k27": "The tool does not record password fields and does not send data over the internet",
  "k28": "The participant reviews their log and deletes anything they wish before submitting it",
  "k29": "Personal information may appear incidentally in the texts and is removed before the data is stored",
  "k30": "Confidentiality",
  "k31": "The information is confidential and used for scientific research only",
  "k32": "The two annotators see the data after anything that identifies the participant is removed",
  "k33": "Participation",
  "k34": "Participation is voluntary and unpaid",
  "k35": "Data storage",
  "k36": "Raw data is deleted one year after the research ends",
  "k37": "The de-identified dataset is kept for scientific research purposes",
  "k38": "The participant may request deletion of their data within one month of participating using the participant number given to them",
  "k39": "Consent",
  "k40": "I agree to take part in this research",
  "k41": "I agree to the publication of examples of the texts I typed in a research dataset after anything that identifies me is removed (optional)",
  "k42": "I agree",
  "k43": "I do not agree",
  "k44": "Next",
  "k45": "Second",
  "k46": "Participant Information Form",
  "k47": "No name",
  "k48": "Age group",
  "k49": "18 to 24",
  "k50": "25 to 34",
  "k51": "35 to 44",
  "k52": "45 and older",
  "k53": "Device type",
  "k54": "Desktop computer",
  "k55": "Laptop",
  "k56": "Operating system",
  "k57": "Arabic keyboard layout on Mac",
  "k58": "Arabic",
  "k59": "Arabic - PC",
  "k60": "Arabic - QWERTY",
  "k61": "I don't know",
  "k62": "Arabic keyboard layout on Windows",
  "k63": "Arabic (101)",
  "k64": "Arabic (102)",
  "k65": "Arabic (102) AZERTY",
  "k66": "Do you use the Shift key while typing in Arabic to write hamzas (أ إ آ) or diacritics",
  "k67": "Always",
  "k68": "Sometimes",
  "k69": "Rarely",
  "k70": "I don't use it",
  "k71": "Third",
  "k72": "Controlled Typing Tasks",
  "k73": "Session instructions",
  "k74": "Open Notes on a Mac or Notepad on Windows next to this page",
  "k75": "In each task type the first text in Notes or Notepad then come back to this page and type the second text in the box",
  "k76": "Change the keyboard language yourself when needed as you normally do",
  "k77": "Type at your usual speed and do not make errors on purpose or try to avoid them",
  "k78": "If you notice an error correct it as you normally do",
  "k79": "Type the text yourself without copying or pasting",
  "k80": "After finishing each task press Next",
  "k81": "The page does not save what you type in Notes or Notepad",
  "k82": "Session duration",
  "k83": "One session of about 20 minutes",
  "k84": "Start the tasks",
  "k85": "Type this text in Notes or Notepad",
  "k86": "Then come back and type this text in the box",
  "k87": "Saving",
  "k88": "One moment please",
  "k89": "Try again",
  "k90": "Participant number",
  "k91": "Keep this number if you want to request deletion of your data within one month of participating"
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
    document.getElementById("taskNum").textContent = MSG[lang].task(current + 1, TASKS.length);
  }
}

document.querySelectorAll("#langSeg button").forEach(b => {
  b.addEventListener("click", () => setLang(b.dataset.lang));
});


const agree = document.getElementById("agree");
const consentNext = document.getElementById("consentNext");

agree.addEventListener("change", () => {
  consentNext.disabled = !agree.checked;
});

consentNext.addEventListener("click", () => {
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

const TASKS = [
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
  ["Update the website", "هي قالت إن الـdeadline بكرة"],
  ["أرسل الرابط للمجموعة", "Can you share the link with the group?"],
];

const typing = document.getElementById("typing");
const taskNext = document.getElementById("taskNext");
let current = 0;
let start = 0;
let events = [];
data.tasks = [];

function loadTask() {
  const [t1, t2] = TASKS[current];
  document.getElementById("taskNum").textContent = MSG[lang].task(current + 1, TASKS.length);
  document.getElementById("taskBar").style.width = `${(current / TASKS.length) * 100}%`;
  document.getElementById("text1").textContent = t1;
  document.getElementById("text2").textContent = t2;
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

taskNext.addEventListener("click", () => {
  data.tasks.push({
    task: current + 1,
    text1: TASKS[current][0],
    text2: TASKS[current][1],
    final: typing.value,
    events: events,
  });
  current++;
  if (current < TASKS.length) {
    loadTask();
    window.scrollTo(0, 0);
  } else {
    show("thanks");
    save();
  }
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