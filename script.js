/* ==========================================================================
   NINE & THREE DRIVING ACADEMY — concept site by Compass Digital
   Everything below is FICTIONAL DEMONSTRATION DATA. Edit it here.
   ========================================================================== */

/* ---------- Contact (leave blank: no real contact details exist) ---------- */
const CONTACT = {
  whatsapp: "", // international format without "+" or spaces, e.g. "94770000000". Empty = button disabled.
};

/* ---------- Currency for illustrative prices ---------- */
const CURRENCY = { code: "LKR", locale: "en-LK" };

/* ---------- Courses ---------- */
const COURSES = [
  {
    id: "first-drive", name: "First Drive", level: "Beginner",
    transmissions: ["manual", "automatic"], minutes: 60, sessions: 10, price: 48000,
    image: "course-first-drive", alt: "An instructor and a learner laughing together in the front seats of a car",
    summary: "For complete beginners. Ten one-hour lessons that build the basics: controls, moving off, steering, stopping and your first quiet roads.",
    covers: ["Cockpit drill and controls", "Moving off and stopping", "Steering and junction basics"],
  },
  {
    id: "manual-mastery", name: "Manual Mastery", level: "Manual transmission",
    transmissions: ["manual"], minutes: 90, sessions: 8, price: 56000,
    image: "course-manual", alt: "A hand on a manual gear knob",
    summary: "Clutch control without the stalls. Longer lessons focused on the biting point, hill starts and smooth gear changes in real traffic.",
    covers: ["Clutch control and hill starts", "Smooth up and down shifts", "Slow-speed manoeuvres"],
  },
  {
    id: "automatic-ease", name: "Automatic Ease", level: "Automatic transmission",
    transmissions: ["automatic"], minutes: 60, sessions: 8, price: 40000,
    image: "course-automatic", alt: "An automatic gear selector in a dark car interior",
    summary: "No clutch, more attention for the road. A gentle course for nervous starters and anyone planning to drive an automatic.",
    covers: ["Selector use and creep control", "Road positioning", "Roundabouts and lane changes"],
  },
  {
    id: "intensive-week", name: "Intensive Week", level: "Intensive",
    transmissions: ["manual", "automatic"], minutes: 120, sessions: 5, price: 62000,
    image: "course-intensive", alt: "A car driving down a highway at sunset",
    summary: "Five two-hour sessions on five consecutive days. Concentrated practice for learners who already have some experience and a clear goal.",
    covers: ["Daily two-hour drives", "Mixed roads and traffic", "End-of-week progress review"],
  },
  {
    id: "refresher", name: "Refresher", level: "Refresher",
    transmissions: ["manual", "automatic"], minutes: 90, sessions: 3, price: 21000,
    image: "course-refresher", alt: "A man driving a car on a sunny day",
    summary: "Licensed but out of practice, or new to the area? Three relaxed sessions to rebuild confidence at your own pace.",
    covers: ["Confidence check drive", "Busy roads and parking", "Personal focus areas"],
  },
  {
    id: "test-ready", name: "Test Ready", level: "Road-test preparation",
    transmissions: ["manual", "automatic"], minutes: 90, sessions: 4, price: 28000,
    image: "course-test-ready", alt: "An instructor with a clipboard talking to a learner in a car park",
    summary: "Mock tests, typical test-style routes and the manoeuvres your local test asks for. Preparation, not a guarantee.",
    covers: ["Two mock tests with feedback", "Manoeuvre practice", "Independent driving"],
  },
  {
    id: "defensive", name: "Defensive Driving", level: "Defensive driving",
    transmissions: ["automatic"], minutes: 120, sessions: 2, price: 18000,
    image: "course-defensive", alt: "A car's side mirror reflecting a highway at golden hour",
    summary: "For newly licensed drivers. Hazard perception, following distances and planning ahead, part discussion and part on-road.",
    covers: ["Hazard perception", "Space and speed management", "Night and wet-road awareness"],
  },
];

/* ---------- Lesson start times ---------- */
const SLOTS = ["08:00", "09:30", "11:00", "13:00", "14:30", "16:00"];
const MORNING = ["08:00", "09:30", "11:00"];
const DAY_KEYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
const DAY_NAMES = { mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday", fri: "Friday", sat: "Saturday", sun: "Sunday" };
const WEEK_ORDER = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];

/* ---------- Instructors (illustrative profiles) ---------- */
const INSTRUCTORS = [
  {
    id: "amal", name: "Amal D.", image: "instructor-amal",
    transmissions: ["manual", "automatic"], since: 2014,
    style: "Calm and methodical. Breaks every skill into small steps and repeats until it clicks.",
    focus: "Complete beginners, nervous learners",
    car: "Car A (manual) and Car B (automatic)",
    days: { mon: SLOTS, tue: SLOTS, wed: SLOTS, thu: SLOTS, fri: ["08:00", "09:30", "11:00", "13:00", "14:30"] },
  },
  {
    id: "ravi", name: "Ravi S.", image: "instructor-ravi",
    transmissions: ["manual"], since: 2011,
    style: "Precise and encouraging. Loves clutch control and explains the 'why' behind every rule.",
    focus: "Manual learners, test preparation",
    car: "Car A (manual)",
    days: { tue: SLOTS, thu: SLOTS, sat: MORNING },
  },
  {
    id: "nadia", name: "Nadia F.", image: "instructor-nadia",
    transmissions: ["automatic"], since: 2017,
    style: "Warm and conversational. Keeps lessons relaxed and talks you through busy junctions.",
    focus: "Automatic learners, refreshers",
    car: "Car B (automatic)",
    days: { mon: SLOTS, wed: SLOTS, fri: SLOTS, sat: MORNING },
  },
  {
    id: "mei", name: "Mei L.", image: "instructor-mei",
    transmissions: ["manual", "automatic"], since: 2015,
    style: "Structured and goal-led. Sets a clear plan for each lesson and tracks progress with you.",
    focus: "Intensive courses, defensive driving",
    car: "Car A (manual) and Car B (automatic)",
    days: { mon: ["08:00", "09:30", "11:00", "13:00"], tue: SLOTS, thu: SLOTS, fri: SLOTS },
  },
];

/* ---------- Booking rules ---------- */
const BOOKING = {
  weeksAhead: 4,          // how many weeks can be browsed (including this one)
  seededBusyPercent: 30,  // share of slots shown as already taken, to make the demo realistic
  storageKey: "n3.demoRequests.v1",
};

/* ==========================================================================
   Utilities
   ========================================================================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const money = (n) => `${CURRENCY.code} ${n.toLocaleString(CURRENCY.locale)}`;
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const transLabel = (list) => list.map(cap).join(" or ");
const escapeHTML = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const img = (name, size = "sm") => `assets/img/${name}-${size}.webp`;
const courseById = (id) => COURSES.find((c) => c.id === id);
const instructorById = (id) => INSTRUCTORS.find((i) => i.id === id);
const durationText = (c) => (c.minutes % 60 === 0 ? `${c.minutes / 60} h` : `${c.minutes} min`);

function isoDate(d) {
  const y = d.getFullYear(), m = String(d.getMonth() + 1).padStart(2, "0"), day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
function parseISO(s) { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); }
function today() { const d = new Date(); d.setHours(0, 0, 0, 0); return d; }
function addDays(d, n) { const x = new Date(d); x.setDate(x.getDate() + n); return x; }
function mondayOf(d) { const x = new Date(d); const wd = (x.getDay() + 6) % 7; x.setDate(x.getDate() - wd); return x; }
const fmtLong = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
const fmtShortMonth = new Intl.DateTimeFormat("en-GB", { month: "short" });
const fmtRange = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short" });
function to12h(t) { let [h, m] = t.split(":").map(Number); const ap = h >= 12 ? "PM" : "AM"; h = h % 12 || 12; return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")} ${ap}`; }

function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return Math.abs(h); }

/* ---------- Storage ---------- */
const store = {
  read() { try { return JSON.parse(localStorage.getItem(BOOKING.storageKey)) || []; } catch { return []; } },
  write(list) { try { localStorage.setItem(BOOKING.storageKey, JSON.stringify(list)); return true; } catch { return false; } },
};

/* ---------- Availability ---------- */
function dayKey(dateISO) { return DAY_KEYS[parseISO(dateISO).getDay()]; }
function seededBusy(dateISO, time, instId) { return hash(`${dateISO}|${time}|${instId}`) % 100 < BOOKING.seededBusyPercent; }
function bookedBusy(dateISO, time, instId) { return store.read().some((b) => b.type === "booking" && b.date === dateISO && b.time === time && b.instructorId === instId); }
function instructorStatus(inst, dateISO, time, trans) {
  if (!inst.transmissions.includes(trans)) return "wrong-transmission";
  const slots = inst.days[dayKey(dateISO)] || [];
  if (!slots.length) return "off-day";
  if (!slots.includes(time)) return "not-working";
  if (bookedBusy(dateISO, time, inst.id)) return "booked-by-you";
  if (seededBusy(dateISO, time, inst.id)) return "taken";
  return "free";
}
function freeInstructors(dateISO, time, trans) { return INSTRUCTORS.filter((i) => instructorStatus(i, dateISO, time, trans) === "free"); }
function slotsFor(dateISO, trans) { return SLOTS.map((t) => ({ time: t, free: freeInstructors(dateISO, t, trans) })); }
function dayInfo(dateISO, trans) {
  const d = parseISO(dateISO), t0 = today();
  if (d < t0) return { state: "past", open: 0 };
  if (+d === +t0) return { state: "today", open: 0 };
  const anyWorking = INSTRUCTORS.some((i) => i.transmissions.includes(trans) && (i.days[dayKey(dateISO)] || []).length);
  if (!anyWorking) return { state: "closed", open: 0 };
  const open = slotsFor(dateISO, trans).filter((s) => s.free.length).length;
  return { state: open ? "open" : "full", open };
}

/* ==========================================================================
   Render: courses, compare table, instructors, week strip
   ========================================================================== */
function renderCourses() {
  const host = $("[data-course-list]");
  host.innerHTML = COURSES.map((c, i) => `
    <article class="course ${i % 2 ? "course--flip" : ""}" data-course-row data-trans="${c.transmissions.join(" ")}" aria-labelledby="course-${c.id}">
      <figure class="course__media" data-reveal-img>
        <img src="${img(c.image)}" srcset="${img(c.image)} 800w, ${img(c.image, "lg")} 1600w" sizes="(max-width: 900px) 100vw, 46vw" alt="${escapeHTML(c.alt)}" width="800" height="533" loading="lazy">
      </figure>
      <div class="course__body">
        <p class="course__num mono">${String(i + 1).padStart(2, "0")} / ${String(COURSES.length).padStart(2, "0")} · ${escapeHTML(c.level)}</p>
        <h3 class="course__name" id="course-${c.id}">${escapeHTML(c.name)}</h3>
        <p class="course__summary">${escapeHTML(c.summary)}</p>
        <dl class="spec spec--row">
          <div><dt>Transmission</dt><dd>${transLabel(c.transmissions)}</dd></div>
          <div><dt>Lesson length</dt><dd>${durationText(c)}</dd></div>
          <div><dt>Sessions</dt><dd>${c.sessions}</dd></div>
          <div><dt>Illustrative price</dt><dd>${money(c.price)}</dd></div>
        </dl>
        <ul class="course__covers">${c.covers.map((x) => `<li>${escapeHTML(x)}</li>`).join("")}</ul>
        <button type="button" class="btn btn--hivis" data-book-course="${c.id}">Book ${escapeHTML(c.name)} <span aria-hidden="true">→</span></button>
      </div>
    </article>`).join("");

  const table = $("[data-compare-table]");
  table.insertAdjacentHTML("beforeend", `
    <thead><tr><th scope="col">Course</th><th scope="col">Level</th><th scope="col">Transmission</th><th scope="col">Lesson</th><th scope="col">Sessions</th><th scope="col">Total time</th><th scope="col">Illustrative price</th></tr></thead>
    <tbody>${COURSES.map((c) => `<tr><th scope="row">${escapeHTML(c.name)}</th><td>${escapeHTML(c.level)}</td><td>${transLabel(c.transmissions)}</td><td>${durationText(c)}</td><td>${c.sessions}</td><td>${(c.minutes * c.sessions) / 60} h</td><td class="num">${money(c.price)}</td></tr>`).join("")}</tbody>`);
}

function renderInstructors() {
  $("[data-instructor-grid]").innerHTML = INSTRUCTORS.map((p, i) => `
    <article class="instructor instructor--${i + 1}" aria-labelledby="inst-${p.id}">
      <figure class="instructor__photo" data-reveal-img>
        <img src="${img(p.image)}" srcset="${img(p.image)} 520w, ${img(p.image, "lg")} 900w" sizes="(max-width: 900px) 80vw, 26vw" alt="Portrait used for the illustrative profile of ${escapeHTML(p.name)}" width="520" height="650" loading="lazy">
        <span class="badge">Illustrative profile</span>
      </figure>
      <div class="instructor__body">
        <h3 id="inst-${p.id}">${escapeHTML(p.name)}</h3>
        <p class="instructor__style">${escapeHTML(p.style)}</p>
        <dl class="spec">
          <div><dt>Teaches</dt><dd>${transLabel(p.transmissions)}</dd></div>
          <div><dt>Teaching since</dt><dd>${p.since} <span class="muted">(fictional)</span></dd></div>
          <div><dt>Days</dt><dd>${Object.keys(p.days).map((d) => cap(d)).join(", ")}</dd></div>
        </dl>
        <div class="instructor__actions">
          <button type="button" class="link-btn link-btn--light" data-profile-open="${p.id}">View profile</button>
          <button type="button" class="link-btn link-btn--light" data-book-instructor="${p.id}">Book with ${escapeHTML(p.name.split(" ")[0])} →</button>
        </div>
      </div>
    </article>`).join("");
}

function renderWeekStrip() {
  $("[data-week-strip]").innerHTML = WEEK_ORDER.map((k) => {
    const people = INSTRUCTORS.filter((i) => (i.days[k] || []).length);
    const times = [...new Set(people.flatMap((i) => i.days[k]))].sort();
    const closed = !people.length;
    return `<li class="week__day ${closed ? "is-closed" : ""}">
      <span class="week__name">${DAY_NAMES[k].slice(0, 3)}</span>
      <span class="week__hours mono">${closed ? "Closed" : `Starts ${times[0]}–${times[times.length - 1]}`}</span>
      <span class="week__meta">${closed ? "Rest day" : `${times.length} start times · ${people.length} instructor${people.length > 1 ? "s" : ""}`}</span>
    </li>`;
  }).join("");
}

/* ==========================================================================
   Profile dialog
   ========================================================================== */
const profileDlg = $("[data-profile]");
function openProfile(id, { fromBooking = false } = {}) {
  const p = instructorById(id); if (!p) return;
  const sched = WEEK_ORDER.filter((k) => p.days[k]).map((k) => `<li><span>${DAY_NAMES[k]}</span><span class="mono">${p.days[k].join(" · ")}</span></li>`).join("");
  $("[data-profile-body]").innerHTML = `
    <button type="button" class="icon-btn profile__close" data-profile-close aria-label="Close profile"><span aria-hidden="true">×</span></button>
    <img class="profile__img" src="${img(p.image)}" alt="" width="520" height="650">
    <div class="profile__text">
      <p class="eyebrow eyebrow--dark"><span class="eyebrow__dot"></span>Illustrative profile</p>
      <h2 id="profile-name">${escapeHTML(p.name)}</h2>
      <p class="profile__style">${escapeHTML(p.style)}</p>
      <dl class="spec spec--dark">
        <div><dt>Teaches</dt><dd>${transLabel(p.transmissions)}</dd></div>
        <div><dt>Good fit for</dt><dd>${escapeHTML(p.focus)}</dd></div>
        <div><dt>Car</dt><dd>${escapeHTML(p.car)}</dd></div>
        <div><dt>Teaching since</dt><dd>${p.since} (fictional)</dd></div>
      </dl>
      <h3 class="profile__sub">Sample weekly hours</h3>
      <ul class="profile__sched">${sched}</ul>
      <p class="fine">Fictional person and schedule. The portrait is a stock photo of a model. No qualifications are claimed.</p>
      ${fromBooking ? "" : `<button type="button" class="btn btn--asphalt" data-book-instructor="${p.id}">Book with ${escapeHTML(p.name.split(" ")[0])}</button>`}
    </div>`;
  if (typeof profileDlg.showModal === "function") profileDlg.showModal(); else profileDlg.setAttribute("open", "");
  lenis?.stop();
}
profileDlg.addEventListener("close", () => lenis?.start());
profileDlg.addEventListener("click", (e) => {
  if (e.target === profileDlg || e.target.closest("[data-profile-close]")) profileDlg.close();
});

/* ==========================================================================
   BOOKING APP
   ========================================================================== */
const STEPS = {
  book: [
    { id: "course", label: "Course" },
    { id: "day", label: "Day" },
    { id: "time", label: "Time" },
    { id: "instructor", label: "Instructor" },
    { id: "details", label: "Details" },
    { id: "review", label: "Review" },
  ],
  register: [
    { id: "course", label: "Course" },
    { id: "details", label: "Details" },
    { id: "review", label: "Review" },
  ],
};

const blankDetails = () => ({ name: "", email: "", phone: "", experience: "", prefDays: [], prefTimes: [], prefInstructor: "", notes: "" });
const state = {
  mode: "book", step: 0, courseId: null, trans: null, weekOffset: 0,
  date: null, time: null, instructorId: null, wantedInstructor: null,
  details: blankDetails(), ack: false, done: null, errors: {},
};

const host = $("[data-step-host]");
const app = $("[data-app]");
const live = $("[data-live]");
const steps = () => STEPS[state.mode];
const currentStep = () => steps()[state.step].id;
const course = () => courseById(state.courseId);

function announce(msg) { live.textContent = ""; setTimeout(() => (live.textContent = msg), 30); }

function assignedInstructor() {
  if (!state.instructorId) return null;
  if (state.instructorId !== "any") return instructorById(state.instructorId);
  const free = freeInstructors(state.date, state.time, state.trans);
  return free[0] || null;
}

/* ---------- Stepper + summary + bar ---------- */
function renderStepper() {
  const list = steps();
  $("[data-stepper]").innerHTML = list.map((s, i) => {
    const st = state.done ? "done" : i < state.step ? "done" : i === state.step ? "current" : "todo";
    const canJump = !state.done && i < state.step;
    const inner = `<span class="stepper__n">${i + 1}</span><span class="stepper__l">${s.label}</span>`;
    return `<li class="stepper__item is-${st}" ${st === "current" ? 'aria-current="step"' : ""}>${canJump ? `<button type="button" data-goto="${i}" aria-label="Go back to step ${i + 1}: ${s.label}">${inner}</button>` : `<span>${inner}</span>`}</li>`;
  }).join("") + `<li class="stepper__item is-${state.done ? "current" : "todo"}" ${state.done ? 'aria-current="step"' : ""}><span><span class="stepper__n">✓</span><span class="stepper__l">Confirmed</span></span></li>`;
}

function renderSummary() {
  const c = course();
  const inst = state.mode === "book" ? assignedInstructor() : null;
  const rows = [
    ["Course", c ? c.name : "—"],
    ["Transmission", state.trans ? cap(state.trans) : "—"],
  ];
  if (state.mode === "book") {
    rows.push(["Day", state.date ? DAY_NAMES[dayKey(state.date)] : "—"]);
    rows.push(["Date", state.date ? fmtLong.format(parseISO(state.date)) : "—"]);
    rows.push(["Time", state.time ? `${state.time} (${to12h(state.time)})` : "—"]);
    rows.push(["Instructor", inst ? `${inst.name}${state.instructorId === "any" ? " (assigned)" : ""}` : state.instructorId === "any" ? "Any available" : "—"]);
  } else {
    rows.push(["Preferred days", state.details.prefDays.length ? state.details.prefDays.map((d) => cap(d)).join(", ") : "—"]);
    rows.push(["Preferred times", state.details.prefTimes.length ? state.details.prefTimes.join(", ") : "—"]);
  }
  if (c) rows.push(["Format", `${c.sessions} × ${durationText(c)}`]);
  $("[data-summary-list]").innerHTML = rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${escapeHTML(v)}</dd></div>`).join("");
  $("[data-summary-price]").textContent = c ? money(c.price) : "—";

  const info = $("[data-bar-info]");
  info.innerHTML = state.done ? `<strong>Request saved</strong><span>Demo only</span>`
    : `<strong>Step ${state.step + 1} of ${steps().length}</strong><span>${c ? `${escapeHTML(c.name)} · ${money(c.price)}` : "No course yet"}</span>`;
}

function renderBar() {
  const back = $("[data-back]"), next = $("[data-next]");
  const bar = $("[data-app-bar]");
  bar.hidden = !!state.done;
  back.hidden = state.step === 0;
  const id = currentStep();
  next.textContent = id === "review" ? "Send demo request" : id === "details" ? "Review request" : "Continue";
  next.classList.toggle("btn--hivis", id === "review");
  next.classList.toggle("btn--asphalt", id !== "review");
}

/* ---------- Step renderers ---------- */
function stepHead(title, sub) {
  return `<header class="step__head"><h3 class="step__title" tabindex="-1" data-step-title>${title}</h3>${sub ? `<p class="step__sub">${sub}</p>` : ""}</header>`;
}
function errorBox(key) {
  const msg = state.errors[key];
  return `<p class="step__error" id="err-${key}" ${msg ? "" : "hidden"} role="alert">${msg ? escapeHTML(msg) : ""}</p>`;
}

const R = {};

R.course = () => {
  const c = course();
  const opts = COURSES.map((x) => `
    <label class="opt opt--course">
      <input type="radio" name="course" value="${x.id}" ${x.id === state.courseId ? "checked" : ""} aria-describedby="cd-${x.id}">
      <span class="opt__card">
        <span class="opt__top"><span class="opt__name">${escapeHTML(x.name)}</span><span class="opt__price mono">${money(x.price)}</span></span>
        <span class="opt__meta" id="cd-${x.id}">${escapeHTML(x.level)} · ${transLabel(x.transmissions)} · ${x.sessions} × ${durationText(x)}</span>
        <span class="opt__desc">${escapeHTML(x.summary)}</span>
      </span>
    </label>`).join("");
  const transPick = c ? `
    <fieldset class="group">
      <legend class="group__legend">Transmission <span class="req" aria-hidden="true">*</span><span class="sr-only">(required)</span></legend>
      <div class="seg">
        ${["manual", "automatic"].map((t) => `<label class="seg__opt"><input type="radio" name="trans" value="${t}" ${state.trans === t ? "checked" : ""} ${c.transmissions.includes(t) ? "" : "disabled"}><span>${cap(t)}${c.transmissions.includes(t) ? "" : " <small>(not offered)</small>"}</span></label>`).join("")}
      </div>
      ${errorBox("trans")}
    </fieldset>` : "";
  return `${stepHead("Select a course", "All courses and prices are fictional demonstration data.")}
    <fieldset class="group"><legend class="sr-only">Course</legend><div class="opts opts--course">${opts}</div>${errorBox("course")}</fieldset>
    ${transPick}`;
};

R.day = () => {
  const start = addDays(mondayOf(today()), state.weekOffset * 7);
  const days = Array.from({ length: 7 }, (_, i) => addDays(start, i));
  const end = days[6];
  const cells = days.map((d) => {
    const iso = isoDate(d);
    const info = dayInfo(iso, state.trans);
    const k = DAY_KEYS[d.getDay()];
    const disabled = info.state !== "open";
    const label = { past: "Past", today: "Today", closed: "Closed", full: "Fully booked", open: `${info.open} time${info.open > 1 ? "s" : ""} open` }[info.state];
    return `<label class="day is-${info.state}">
      <input type="radio" name="day" value="${iso}" ${state.date === iso ? "checked" : ""} ${disabled ? "disabled" : ""} aria-label="${DAY_NAMES[k]} ${fmtLong.format(d)}, ${label}">
      <span class="day__card" aria-hidden="true">
        <span class="day__name">${DAY_NAMES[k].slice(0, 3)}</span>
        <span class="day__date">${d.getDate()}</span>
        <span class="day__month mono">${fmtShortMonth.format(d)}</span>
        <span class="day__state">${label}</span>
      </span>
    </label>`;
  }).join("");
  return `${stepHead("Choose a training day", `Sample availability for ${cap(state.trans)} lessons. Lessons can be requested from tomorrow.`)}
    <div class="weeknav">
      <button type="button" class="icon-btn icon-btn--dark" data-week="-1" ${state.weekOffset === 0 ? "disabled" : ""} aria-label="Previous week"><span aria-hidden="true">←</span></button>
      <p class="weeknav__label" aria-live="polite"><span class="mono">Week ${state.weekOffset + 1} of ${BOOKING.weeksAhead}</span> ${fmtRange.format(start)} – ${fmtRange.format(end)}</p>
      <button type="button" class="icon-btn icon-btn--dark" data-week="1" ${state.weekOffset >= BOOKING.weeksAhead - 1 ? "disabled" : ""} aria-label="Next week"><span aria-hidden="true">→</span></button>
    </div>
    <fieldset class="group"><legend class="sr-only">Training day</legend><div class="days" data-lenis-prevent>${cells}</div>${errorBox("day")}</fieldset>
    <p class="legend-row"><span class="dot dot--open"></span>Open <span class="dot dot--full"></span>Fully booked <span class="dot dot--closed"></span>Closed</p>`;
};

R.time = () => {
  const list = slotsFor(state.date, state.trans);
  const items = list.map((s) => {
    const n = s.free.length;
    const sub = n ? `${n} instructor${n > 1 ? "s" : ""} free` : "Taken";
    return `<label class="slot ${n ? "" : "is-taken"}">
      <input type="radio" name="time" value="${s.time}" ${state.time === s.time ? "checked" : ""} ${n ? "" : "disabled"}>
      <span class="slot__card"><span class="slot__time">${to12h(s.time)}</span><span class="slot__24 mono">${s.time}</span><span class="slot__sub">${sub}</span></span>
    </label>`;
  }).join("");
  return `${stepHead("Choose a start time", `${fmtLong.format(parseISO(state.date))}. Sample times only. Real instructor availability isn't shown.`)}
    <fieldset class="group"><legend class="sr-only">Lesson start time</legend><div class="slots">${items}</div>${errorBox("time")}</fieldset>`;
};

R.instructor = () => {
  const statusText = { free: "Free at this time", taken: "Busy at this time", "booked-by-you": "Busy: you have a demo request here", "not-working": "Not working at this time", "off-day": "Not working this day", "wrong-transmission": `Doesn't teach ${state.trans}` };
  const free = freeInstructors(state.date, state.time, state.trans);
  const anyOpt = `<label class="opt opt--inst opt--any">
      <input type="radio" name="inst" value="any" ${state.instructorId === "any" ? "checked" : ""}>
      <span class="opt__card"><span class="opt__avatar opt__avatar--any" aria-hidden="true">9&amp;3</span>
      <span class="opt__text"><span class="opt__name">Any available instructor</span><span class="opt__meta">We'll assign ${free[0] ? escapeHTML(free[0].name) : "someone"} for this demo</span></span></span>
    </label>`;
  const people = INSTRUCTORS.map((p) => {
    const st = instructorStatus(p, state.date, state.time, state.trans);
    const ok = st === "free";
    return `<div class="opt opt--inst ${ok ? "" : "is-off"}">
      <label>
        <input type="radio" name="inst" value="${p.id}" ${state.instructorId === p.id ? "checked" : ""} ${ok ? "" : "disabled"} aria-describedby="ist-${p.id}">
        <span class="opt__card">
          <img class="opt__avatar" src="${img(p.image)}" alt="" width="64" height="80" loading="lazy">
          <span class="opt__text"><span class="opt__name">${escapeHTML(p.name)} <span class="badge badge--sm">Illustrative</span></span>
          <span class="opt__meta" id="ist-${p.id}">${transLabel(p.transmissions)} · <span class="st st--${ok ? "ok" : "no"}">${statusText[st]}</span></span></span>
        </span>
      </label>
      <button type="button" class="link-btn" data-profile-open="${p.id}" data-from-booking>Profile<span class="sr-only"> of ${escapeHTML(p.name)}</span></button>
    </div>`;
  }).join("");
  const wanted = state.wantedInstructor && instructorById(state.wantedInstructor);
  const wantedNote = wanted && instructorStatus(wanted, state.date, state.time, state.trans) !== "free"
    ? `<p class="hint">${escapeHTML(wanted.name)} isn't free at ${state.time}. Go back to pick another time, or choose someone else.</p>` : "";
  return `${stepHead("Choose an instructor", `${fmtLong.format(parseISO(state.date))} at ${to12h(state.time)}. All profiles are fictional.`)}
    ${wantedNote}
    <fieldset class="group"><legend class="sr-only">Instructor</legend><div class="opts opts--inst">${anyOpt}${people}</div>${errorBox("inst")}</fieldset>`;
};

function field({ id, label, type = "text", required = true, auto = "", mode = "", hint = "", value = "" }) {
  const err = state.errors[id];
  return `<div class="field ${err ? "has-error" : ""}">
    <label for="f-${id}">${label} ${required ? '<span class="req" aria-hidden="true">*</span>' : '<span class="opt-tag">Optional</span>'}</label>
    ${hint ? `<p class="field__hint" id="f-${id}-hint">${hint}</p>` : ""}
    <input id="f-${id}" name="${id}" type="${type}" ${auto ? `autocomplete="${auto}"` : ""} ${mode ? `inputmode="${mode}"` : ""} ${required ? 'required aria-required="true"' : ""} value="${escapeHTML(value)}" aria-invalid="${err ? "true" : "false"}" aria-describedby="${hint ? `f-${id}-hint ` : ""}f-${id}-err" data-field="${id}">
    <p class="field__err" id="f-${id}-err">${err ? escapeHTML(err) : ""}</p>
  </div>`;
}

R.details = () => {
  const d = state.details;
  const isBook = state.mode === "book";
  const chips = (name, values, selected, labeler, locked = []) => values.map((v) => `
    <label class="chip-check"><input type="checkbox" name="${name}" value="${v}" ${selected.includes(v) || locked.includes(v) ? "checked" : ""} ${locked.includes(v) ? "disabled" : ""}><span>${labeler(v)}${locked.includes(v) ? " (booked)" : ""}</span></label>`).join("");
  const lockedDay = isBook && state.date ? [dayKey(state.date)] : [];
  const lockedTime = isBook && state.time ? [state.time] : [];
  const workDays = WEEK_ORDER.filter((k) => INSTRUCTORS.some((i) => i.days[k]));
  const summaryErrs = Object.entries(state.errors).filter(([, v]) => v);
  return `${stepHead(isBook ? "Your details" : "Register as a learner", "Fields marked <span class='req'>*</span> are required. We never ask for ID documents, passwords or card details.")}
    <div class="err-summary" ${summaryErrs.length ? "" : "hidden"} tabindex="-1" data-err-summary role="alert">
      <p><strong>Please fix ${summaryErrs.length} thing${summaryErrs.length > 1 ? "s" : ""}:</strong></p>
      <ul>${summaryErrs.map(([k, v]) => `<li><a href="#f-${k}">${escapeHTML(v)}</a></li>`).join("")}</ul>
    </div>
    <form class="form form--light" novalidate data-details-form>
      <div class="form__grid">
        ${field({ id: "name", label: "Full name", auto: "name", value: d.name })}
        ${field({ id: "email", label: "Email address", type: "email", auto: "email", mode: "email", value: d.email })}
        ${field({ id: "phone", label: "Contact number", type: "tel", auto: "tel", mode: "tel", hint: "Digits, spaces and an optional leading +", value: d.phone })}
        <div class="field">
          <span class="field__label">Preferred transmission</span>
          <p class="field__static">${cap(state.trans)} <button type="button" class="link-btn" data-goto="0">Change</button></p>
        </div>
      </div>

      <fieldset class="group ${state.errors.experience ? "has-error" : ""}" id="f-experience" tabindex="-1">
        <legend class="group__legend">Previous driving experience <span class="req" aria-hidden="true">*</span><span class="sr-only">(required)</span></legend>
        <div class="seg seg--3">
          ${[["beginner", "Beginner", "Never driven"], ["some", "Some experience", "A few hours behind the wheel"], ["refresher", "Refresher", "Licensed, out of practice"]].map(([v, l, s]) => `<label class="seg__opt"><input type="radio" name="experience" value="${v}" ${d.experience === v ? "checked" : ""}><span>${l}<small>${s}</small></span></label>`).join("")}
        </div>
        <p class="field__err">${state.errors.experience ? escapeHTML(state.errors.experience) : ""}</p>
      </fieldset>

      <fieldset class="group ${state.errors.prefDays ? "has-error" : ""}" id="f-prefDays" tabindex="-1">
        <legend class="group__legend">${isBook ? "Other days that suit you" : "Preferred training days"} ${isBook ? '<span class="opt-tag">Optional</span>' : '<span class="req" aria-hidden="true">*</span><span class="sr-only">(required, choose at least one)</span>'}</legend>
        <div class="chips">${chips("prefDays", workDays, d.prefDays, (v) => DAY_NAMES[v], lockedDay)}</div>
        <p class="field__err">${state.errors.prefDays ? escapeHTML(state.errors.prefDays) : ""}</p>
      </fieldset>

      <fieldset class="group ${state.errors.prefTimes ? "has-error" : ""}" id="f-prefTimes" tabindex="-1">
        <legend class="group__legend">${isBook ? "Other lesson times that suit you" : "Preferred lesson times"} ${isBook ? '<span class="opt-tag">Optional</span>' : '<span class="req" aria-hidden="true">*</span><span class="sr-only">(required, choose at least one)</span>'}</legend>
        <div class="chips">${chips("prefTimes", SLOTS, d.prefTimes, (v) => to12h(v), lockedTime)}</div>
        <p class="field__err">${state.errors.prefTimes ? escapeHTML(state.errors.prefTimes) : ""}</p>
      </fieldset>

      ${isBook ? "" : `<div class="field">
        <label for="f-prefInstructor">Preferred instructor <span class="opt-tag">Optional</span></label>
        <select id="f-prefInstructor" name="prefInstructor">
          <option value="">No preference</option>
          ${INSTRUCTORS.filter((i) => i.transmissions.includes(state.trans)).map((i) => `<option value="${i.id}" ${d.prefInstructor === i.id ? "selected" : ""}>${escapeHTML(i.name)} (illustrative)</option>`).join("")}
        </select>
      </div>`}

      <div class="field">
        <label for="f-notes">Additional notes <span class="opt-tag">Optional</span></label>
        <p class="field__hint" id="f-notes-hint">Anything your instructor should know, such as nerves or access needs. Max 500 characters.</p>
        <textarea id="f-notes" name="notes" rows="3" maxlength="500" aria-describedby="f-notes-hint">${escapeHTML(d.notes)}</textarea>
      </div>
    </form>`;
};

R.review = () => {
  const c = course(); const d = state.details; const isBook = state.mode === "book";
  const inst = isBook ? assignedInstructor() : instructorById(d.prefInstructor);
  const exp = { beginner: "Beginner", some: "Some experience", refresher: "Refresher" }[d.experience];
  const rows = [
    ["Learner name", d.name], ["Email", d.email], ["Contact number", d.phone],
    ["Course", c.name], ["Transmission", cap(state.trans)], ["Experience", exp],
  ];
  if (isBook) {
    rows.push(["Training day", DAY_NAMES[dayKey(state.date)]], ["Lesson date", fmtLong.format(parseISO(state.date))], ["Time slot", `${to12h(state.time)} (${state.time})`], ["Instructor", `${inst ? inst.name : "—"}${state.instructorId === "any" ? " (assigned from 'any available')" : ""} · illustrative`]);
    if (d.prefDays.length || d.prefTimes.length) rows.push(["Also suits you", [d.prefDays.map((x) => DAY_NAMES[x]).join(", "), d.prefTimes.map(to12h).join(", ")].filter(Boolean).join(" · ")]);
  } else {
    rows.push(["Preferred days", d.prefDays.map((x) => DAY_NAMES[x]).join(", ")], ["Preferred times", d.prefTimes.map(to12h).join(", ")], ["Preferred instructor", inst ? `${inst.name} (illustrative)` : "No preference"]);
  }
  if (d.notes) rows.push(["Notes", d.notes]);
  rows.push(["Illustrative price", `${money(c.price)} for ${c.sessions} × ${durationText(c)}`]);
  return `${stepHead("Review your request", "Check everything before sending. You can go back to any step.")}
    <dl class="review">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${escapeHTML(v)}</dd></div>`).join("")}</dl>
    <label class="ack ${state.errors.ack ? "has-error" : ""}" id="f-ack">
      <input type="checkbox" name="ack" ${state.ack ? "checked" : ""} aria-labelledby="f-ack-text" aria-describedby="f-ack-err">
      <span id="f-ack-text">I understand this is a <strong>demonstration request</strong>. No lesson, instructor or vehicle is reserved, no account is created and nothing is sent.</span>
    </label>
    <p class="field__err" id="f-ack-err">${state.errors.ack ? escapeHTML(state.errors.ack) : ""}</p>`;
};

function renderDone() {
  const b = state.done; const c = courseById(b.courseId);
  const inst = instructorById(b.instructorId || b.prefInstructor);
  const when = b.type === "booking" ? `${fmtLong.format(parseISO(b.date))} · ${to12h(b.time)}` : `${b.prefDays.map((x) => DAY_NAMES[x]).join(", ")} · ${b.prefTimes.map(to12h).join(", ")}`;
  return `<div class="ticket" data-ticket>
      <div class="ticket__main">
        <p class="eyebrow eyebrow--dark"><span class="eyebrow__dot"></span>${b.type === "booking" ? "Booking request" : "Learner registration"} received</p>
        <h3 class="ticket__title" tabindex="-1" data-step-title>Thanks, ${escapeHTML(b.name.split(" ")[0])}.</h3>
        <p class="ticket__status"><span class="pill">Status: Demonstration request</span></p>
        <dl class="ticket__grid">
          <div><dt>Reference</dt><dd class="mono ticket__ref">${b.ref}</dd></div>
          <div><dt>Learner</dt><dd>${escapeHTML(b.name)}</dd></div>
          <div><dt>Course</dt><dd>${escapeHTML(c.name)} · ${cap(b.trans)}</dd></div>
          <div><dt>Instructor</dt><dd>${inst ? `${escapeHTML(inst.name)} (illustrative)` : "No preference"}</dd></div>
          <div class="wide"><dt>${b.type === "booking" ? "Date & time" : "Preferred days & times"}</dt><dd>${escapeHTML(when)}</dd></div>
        </dl>
      </div>
      <div class="ticket__stub" aria-hidden="true"><span class="mono">${b.ref}</span><span class="ticket__mark">9&amp;3</span></div>
    </div>
    <div class="next-steps">
      <h4>What would happen next in a real school</h4>
      <ol>
        <li>The school would check the instructor's real calendar and confirm or suggest another time.</li>
        <li>You'd receive a confirmation by email or SMS, with payment and cancellation terms.</li>
        <li>Your instructor would contact you before the first lesson about the pick-up point.</li>
      </ol>
      <p class="fine">None of that happens here: this request is saved only in this browser. Real bookings, calendars, accounts, notifications and payments need backend integration.</p>
    </div>
    <div class="done__actions">
      <button type="button" class="btn btn--asphalt" data-restart>Start another booking</button>
      <button type="button" class="btn btn--ghost-dark" data-saved-open>View my demo requests</button>
    </div>`;
}

/* ---------- Main render ---------- */
function render({ focus = false } = {}) {
  renderStepper();
  host.innerHTML = state.done ? renderDone() : `<div class="step step--${currentStep()}">${R[currentStep()]()}</div>`;
  renderSummary();
  renderBar();
  app.dataset.step = state.done ? "done" : currentStep();
  if (focus) {
    const t = $("[data-step-title]", host);
    const top = app.getBoundingClientRect().top;
    if (top < 0 || top > window.innerHeight * 0.4) scrollToEl(app, -90);
    t?.focus({ preventScroll: true });
  }
  updateSavedCount();
}

/* ---------- Validation ---------- */
const RX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RX_PHONE = /^\+?[0-9][0-9\s-]{6,17}$/;
function validateField(id, v) {
  v = (v || "").trim();
  if (id === "name") { if (!v) return "Enter your full name."; if (v.length < 2) return "Name looks too short."; if (v.length > 80) return "Name must be 80 characters or fewer."; }
  if (id === "email") { if (!v) return "Enter your email address."; if (!RX_EMAIL.test(v)) return "Enter an email like name@example.com."; }
  if (id === "phone") { if (!v) return "Enter a contact number."; const digits = v.replace(/\D/g, ""); if (!RX_PHONE.test(v) || digits.length < 7 || digits.length > 15) return "Enter a phone number with 7 to 15 digits."; }
  return "";
}

function collectDetails() {
  const f = $("[data-details-form]"); if (!f) return;
  const d = state.details;
  d.name = f.name.value.trim(); d.email = f.email.value.trim(); d.phone = f.phone.value.trim();
  d.experience = (f.querySelector("input[name=experience]:checked") || {}).value || "";
  d.prefDays = $$("input[name=prefDays]:checked:not(:disabled)", f).map((x) => x.value);
  d.prefTimes = $$("input[name=prefTimes]:checked:not(:disabled)", f).map((x) => x.value);
  if (f.prefInstructor) d.prefInstructor = f.prefInstructor.value;
  d.notes = f.notes.value.trim().slice(0, 500);
}

function validateStep() {
  const e = {}; const id = currentStep();
  if (id === "course") {
    if (!state.courseId) e.course = "Choose a course to continue.";
    else if (!state.trans) e.trans = "Choose manual or automatic.";
  }
  if (id === "day" && !state.date) e.day = "Choose a day with open times.";
  if (id === "time") {
    if (!state.time) e.time = "Choose a start time.";
    else if (!freeInstructors(state.date, state.time, state.trans).length) e.time = "That time has just filled up. Please choose another.";
  }
  if (id === "instructor") {
    if (!state.instructorId) e.inst = "Choose an instructor or 'Any available instructor'.";
    else if (!assignedInstructor() || (state.instructorId !== "any" && instructorStatus(instructorById(state.instructorId), state.date, state.time, state.trans) !== "free")) e.inst = "That instructor is no longer free at this time.";
  }
  if (id === "details") {
    collectDetails();
    const d = state.details;
    ["name", "email", "phone"].forEach((k) => { const m = validateField(k, d[k]); if (m) e[k] = m; });
    if (!d.experience) e.experience = "Choose your driving experience.";
    if (state.mode === "register") {
      if (!d.prefDays.length) e.prefDays = "Choose at least one day.";
      if (!d.prefTimes.length) e.prefTimes = "Choose at least one lesson time.";
    }
  }
  if (id === "review" && !state.ack) e.ack = "Tick the box to confirm you understand this is a demo.";
  state.errors = e;
  return Object.keys(e).length === 0;
}

/* ---------- Navigation ---------- */
function goNext() {
  if (!validateStep()) {
    render();
    const id = currentStep();
    if (id === "details") $("[data-err-summary]")?.focus();
    else {
      const first = $(".step__error:not([hidden]), .field__err:not(:empty)", host);
      first?.closest("fieldset, .ack")?.querySelector("input:not(:disabled)")?.focus({ preventScroll: true });
      first?.scrollIntoView({ block: "center", behavior: prefersReduced ? "auto" : "smooth" });
    }
    announce("There's a problem. " + Object.values(state.errors).join(" "));
    return;
  }
  if (currentStep() === "review") return submit();
  state.step++; state.errors = {};
  if (currentStep() === "instructor" && !state.instructorId && state.wantedInstructor) {
    const w = instructorById(state.wantedInstructor);
    if (w && instructorStatus(w, state.date, state.time, state.trans) === "free") state.instructorId = w.id;
  }
  render({ focus: true });
  announce(`Step ${state.step + 1} of ${steps().length}: ${steps()[state.step].label}`);
}
function goBack() {
  if (currentStep() === "details") collectDetails();
  if (state.step > 0) { state.step--; state.errors = {}; render({ focus: true }); }
}
function goTo(i) {
  if (currentStep() === "details") collectDetails();
  state.step = Math.max(0, Math.min(i, steps().length - 1)); state.errors = {}; render({ focus: true });
}

function makeRef() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; const used = new Set(store.read().map((b) => b.ref));
  let ref; do { ref = "N3-" + Array.from({ length: 5 }, () => chars[Math.floor(Math.random() * chars.length)]).join(""); } while (used.has(ref));
  return ref;
}

function submit() {
  const isBook = state.mode === "book";
  if (isBook) {
    const inst = assignedInstructor();
    // Duplicate-slot prevention: re-check against stored demo bookings right before saving.
    if (!inst || instructorStatus(inst, state.date, state.time, state.trans) !== "free") {
      state.step = steps().findIndex((s) => s.id === "time"); state.time = null; state.instructorId = null;
      state.errors = { time: "Sorry, that slot was taken in your demo data. Please choose another time." };
      render({ focus: true }); return;
    }
    state.resolvedInstructor = inst.id;
  }
  const d = state.details;
  const rec = {
    ref: makeRef(), type: isBook ? "booking" : "registration", createdAt: new Date().toISOString(),
    courseId: state.courseId, trans: state.trans,
    date: isBook ? state.date : null, time: isBook ? state.time : null,
    instructorId: isBook ? state.resolvedInstructor : null, prefInstructor: isBook ? null : d.prefInstructor || null,
    name: d.name, email: d.email, phone: d.phone, experience: d.experience,
    prefDays: isBook ? [dayKey(state.date), ...d.prefDays] : d.prefDays,
    prefTimes: isBook ? [state.time, ...d.prefTimes] : d.prefTimes, notes: d.notes,
    status: "Demonstration request",
  };
  const list = store.read(); list.push(rec);
  if (!store.write(list)) announce("Your browser blocked local storage, so this request wasn't saved.");
  state.done = rec;
  render({ focus: true });
  announce(`Demo request saved. Reference ${rec.ref}.`);
  if (!prefersReduced && window.gsap) gsap.from("[data-ticket]", { y: 30, opacity: 0, duration: 0.7, ease: "power3.out" });
}

function restart(keepPeople = true) {
  const d = keepPeople ? { ...blankDetails(), name: state.details.name, email: state.details.email, phone: state.details.phone, experience: state.details.experience } : blankDetails();
  Object.assign(state, { step: 0, courseId: null, trans: null, weekOffset: 0, date: null, time: null, instructorId: null, wantedInstructor: null, details: d, ack: false, done: null, errors: {} });
  render({ focus: true });
}

/* ---------- Event wiring ---------- */
host.addEventListener("change", (e) => {
  const t = e.target;
  if (t.name === "course") {
    const c = courseById(t.value);
    state.courseId = t.value; state.errors = {};
    if (!state.trans || !c.transmissions.includes(state.trans)) state.trans = c.transmissions.length === 1 ? c.transmissions[0] : state.trans && c.transmissions.includes(state.trans) ? state.trans : null;
    state.date = null; state.time = null; state.instructorId = null;
    render(); $(`input[name=course][value="${t.value}"]`, host)?.focus();
    announce(`${c.name} selected. ${money(c.price)}, illustrative.`);
  } else if (t.name === "trans") {
    state.trans = t.value; state.date = null; state.time = null; state.instructorId = null; state.errors = {};
    renderSummary(); $("#err-trans", host)?.setAttribute("hidden", "");
  } else if (t.name === "day") {
    state.date = t.value; state.time = null; state.instructorId = null; state.errors = {};
    renderSummary(); $("#err-day", host)?.setAttribute("hidden", "");
    announce(`${fmtLong.format(parseISO(t.value))} selected.`);
  } else if (t.name === "time") {
    state.time = t.value; state.instructorId = null; state.errors = {};
    renderSummary(); $("#err-time", host)?.setAttribute("hidden", "");
  } else if (t.name === "inst") {
    state.instructorId = t.value; state.errors = {};
    renderSummary(); $("#err-inst", host)?.setAttribute("hidden", "");
  } else if (t.name === "ack") {
    state.ack = t.checked; if (t.checked) { delete state.errors.ack; $("#f-ack-err").textContent = ""; $("#f-ack").classList.remove("has-error"); }
  } else if (["prefDays", "prefTimes", "experience", "prefInstructor"].includes(t.name)) {
    collectDetails(); renderSummary();
    const box = t.closest("fieldset"); if (box && state.errors[t.name]) { delete state.errors[t.name]; box.classList.remove("has-error"); box.querySelector(".field__err").textContent = ""; }
  }
});

host.addEventListener("focusout", (e) => {
  const t = e.target; const id = t.dataset && t.dataset.field; if (!id) return;
  const msg = t.value.trim() ? validateField(id, t.value) : "";
  setFieldError(t, msg);
});
host.addEventListener("input", (e) => {
  const t = e.target; const id = t.dataset && t.dataset.field; if (!id) return;
  if (t.getAttribute("aria-invalid") === "true" && !validateField(id, t.value)) setFieldError(t, "");
});
function setFieldError(input, msg) {
  const id = input.dataset.field;
  input.setAttribute("aria-invalid", msg ? "true" : "false");
  input.closest(".field").classList.toggle("has-error", !!msg);
  $(`#f-${id}-err`).textContent = msg;
  if (msg) state.errors[id] = msg; else delete state.errors[id];
}
host.addEventListener("submit", (e) => { e.preventDefault(); goNext(); });

app.addEventListener("click", (e) => {
  const t = e.target.closest("button, a"); if (!t) return;
  if (t.matches("[data-next]")) goNext();
  else if (t.matches("[data-back]")) goBack();
  else if (t.matches("[data-goto]")) goTo(+t.dataset.goto);
  else if (t.matches("[data-week]")) { state.weekOffset = Math.max(0, Math.min(BOOKING.weeksAhead - 1, state.weekOffset + +t.dataset.week)); render(); $(`[data-week="${t.dataset.week}"]`, host)?.focus(); if ($(`[data-week="${t.dataset.week}"]`, host)?.disabled) $("[data-week]:not(:disabled)", host)?.focus(); }
  else if (t.matches("[data-restart]")) restart();
});

$$("[data-mode-input]").forEach((r) => r.addEventListener("change", () => setMode(r.value, true)));
function setMode(mode, focus) {
  if (state.mode === mode && !state.done) return;
  if (currentStep() === "details") collectDetails();
  const keepCourse = state.done ? null : state.courseId, keepTrans = state.done ? null : state.trans;
  state.mode = mode; state.step = 0; state.errors = {}; state.done = null; state.ack = false;
  state.courseId = keepCourse; state.trans = keepTrans;
  $$("[data-mode-input]").forEach((r) => (r.checked = r.value === mode));
  render({ focus });
}

/* ---------- Saved requests dialog ---------- */
const savedDlg = $("[data-saved]");
function updateSavedCount() { $("[data-saved-count]").textContent = store.read().length; }
function renderSaved() {
  const list = store.read().slice().reverse();
  $("[data-saved-list]").innerHTML = list.length ? `<ul class="saved__list">${list.map((b) => {
    const c = courseById(b.courseId); const inst = instructorById(b.instructorId || b.prefInstructor);
    return `<li><span class="mono">${b.ref}</span><strong>${escapeHTML(c ? c.name : b.courseId)}</strong><span>${b.type === "booking" ? `${fmtLong.format(parseISO(b.date))}, ${to12h(b.time)}` : "Registration only"}${inst ? ` · ${escapeHTML(inst.name)}` : ""}</span><span class="pill pill--sm">Demonstration request</span></li>`;
  }).join("")}</ul>` : `<p class="saved__empty">No demo requests yet.</p>`;
}
document.addEventListener("click", (e) => {
  if (e.target.closest("[data-saved-open]")) { renderSaved(); savedDlg.showModal(); lenis?.stop(); }
  if (e.target.closest("[data-saved-close]") || e.target === savedDlg) savedDlg.close();
  if (e.target.closest("[data-saved-clear]")) {
    if (window.confirm("Clear all demo requests saved in this browser? This frees their demo slots.")) {
      store.write([]); renderSaved(); updateSavedCount(); if (!state.done) render(); announce("Demo data cleared.");
    }
  }
});
savedDlg.addEventListener("close", () => lenis?.start());

/* ---------- Entry points from the landing page ---------- */
function openBooking({ mode, courseId, instructorId } = {}) {
  if (mode) setMode(mode, false);
  else if (state.done) restart();
  if (courseId) {
    const c = courseById(courseId);
    state.courseId = courseId; state.step = 0; state.errors = {}; state.date = null; state.time = null; state.instructorId = null;
    if (!state.trans || !c.transmissions.includes(state.trans)) state.trans = c.transmissions.length === 1 ? c.transmissions[0] : null;
  }
  if (instructorId) {
    const p = instructorById(instructorId);
    state.wantedInstructor = instructorId;
    if (state.mode === "register") state.details.prefInstructor = instructorId;
    if (state.trans && !p.transmissions.includes(state.trans)) { state.trans = null; state.date = null; state.time = null; }
    if (state.courseId && !courseById(state.courseId).transmissions.some((t) => p.transmissions.includes(t))) state.courseId = null;
    state.instructorId = null;
  }
  render();
  const target = window.matchMedia("(max-width: 900px)").matches ? app : $("#book");
  scrollToEl(target, target === app ? -12 : 0, () => $("[data-step-title]", host)?.focus({ preventScroll: true }));
}
document.addEventListener("click", (e) => {
  const link = e.target.closest("[data-book-link]");
  const courseBtn = e.target.closest("[data-book-course]");
  const instBtn = e.target.closest("[data-book-instructor]");
  const prof = e.target.closest("[data-profile-open]");
  if (link) { e.preventDefault(); closeMenu(); openBooking({ mode: link.dataset.mode || (state.mode === "register" && !link.dataset.mode ? "book" : undefined) }); }
  else if (courseBtn) openBooking({ courseId: courseBtn.dataset.bookCourse });
  else if (instBtn) { if (profileDlg.open) profileDlg.close(); openBooking({ instructorId: instBtn.dataset.bookInstructor }); }
  else if (prof) openProfile(prof.dataset.profileOpen, { fromBooking: prof.hasAttribute("data-from-booking") });
});

/* ==========================================================================
   Page chrome: menu, filter, compare, contact, float CTA
   ========================================================================== */
const menuBtn = $("[data-menu-btn]"), menu = $("[data-menu]");
function closeMenu() { if (menu.hidden) return; menu.hidden = true; menuBtn.setAttribute("aria-expanded", "false"); document.body.classList.remove("menu-open"); lenis?.start(); }
menuBtn.addEventListener("click", () => {
  const open = menu.hidden; menu.hidden = !open; menuBtn.setAttribute("aria-expanded", String(open)); document.body.classList.toggle("menu-open", open);
  if (open) { lenis?.stop(); $("a", menu).focus(); } else lenis?.start();
});
menu.addEventListener("click", (e) => { if (e.target.closest("a") && !e.target.closest("[data-book-link]")) closeMenu(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) { closeMenu(); menuBtn.focus(); } });

document.addEventListener("click", (e) => {
  const f = e.target.closest("[data-filter]"); if (!f) return;
  $$("[data-filter]").forEach((b) => { const on = b === f; b.classList.toggle("is-active", on); b.setAttribute("aria-pressed", String(on)); });
  let shown = 0;
  $$("[data-course-row]").forEach((row) => { const ok = f.dataset.filter === "all" || row.dataset.trans.includes(f.dataset.filter); row.hidden = !ok; if (ok) shown++; });
  $("[data-course-empty]").hidden = shown > 0;
  window.ScrollTrigger && ScrollTrigger.refresh();
});

const cmpBtn = $("[data-compare-toggle]"), cmpPanel = $("[data-compare-panel]");
function setCompare(open) { cmpBtn.setAttribute("aria-expanded", String(open)); cmpPanel.hidden = !open; window.ScrollTrigger && ScrollTrigger.refresh(); }
cmpBtn.addEventListener("click", () => setCompare(cmpPanel.hidden));
$("[data-open-compare]").addEventListener("click", () => setCompare(true));

/* Contact form (demo: sends nothing) */
const cform = $("[data-contact-form]");
cform.addEventListener("submit", (e) => {
  e.preventDefault();
  const checks = [["name", (v) => (v.trim().length >= 2 ? "" : "Enter your name.")], ["email", (v) => (RX_EMAIL.test(v.trim()) ? "" : "Enter an email like name@example.com.")], ["msg", (v) => (v.trim().length >= 5 ? "" : "Write a short message.")]];
  let first = null;
  checks.forEach(([k, fn]) => {
    const el = $(`#c-${k}`); const msg = fn(el.value);
    el.setAttribute("aria-invalid", msg ? "true" : "false"); el.closest(".field").classList.toggle("has-error", !!msg); $(`#c-${k}-err`).textContent = msg;
    if (msg && !first) first = el;
  });
  const status = $("[data-contact-status]");
  if (first) { first.focus(); status.textContent = ""; return; }
  status.textContent = "Thanks. This is a demo, so your enquiry was checked but not sent anywhere.";
  cform.reset();
});
const wa = $("[data-whatsapp]");
if (CONTACT.whatsapp) {
  wa.href = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent("Hello, I'd like to ask about driving lessons.")}`;
  wa.target = "_blank"; wa.rel = "noopener"; wa.removeAttribute("aria-disabled"); wa.removeAttribute("role");
  $("[data-whatsapp-label]").textContent = "Chat on WhatsApp";
} else {
  wa.setAttribute("title", "No WhatsApp number is set for this fictional school");
  wa.addEventListener("click", (e) => e.preventDefault());
}

/* ==========================================================================
   Motion: Lenis + GSAP ScrollTrigger (skipped for reduced motion)
   ========================================================================== */
let lenis = null;
function scrollToEl(el, offset = 0, done) {
  const headerH = $("[data-header]").offsetHeight;
  const target = Math.max(0, el.getBoundingClientRect().top + window.scrollY - headerH + offset + 1);
  if (lenis) { lenis.resize(); lenis.scrollTo(target, { duration: 1.1, force: true, onComplete: done }); }
  else { const y = el.getBoundingClientRect().top + window.scrollY - headerH + offset; window.scrollTo({ top: y, behavior: prefersReduced ? "auto" : "smooth" }); done && setTimeout(done, prefersReduced ? 0 : 500); }
}

function initMotion() {
  const header = $("[data-header]"); const floatBtn = $("[data-float-book]"); const car = $("[data-lane-car]");
  const onScroll = () => {
    const y = window.scrollY; const h = document.documentElement.scrollHeight - window.innerHeight;
    header.classList.toggle("is-solid", y > 40);
    const book = $("#book").getBoundingClientRect();
    const inBook = book.top < window.innerHeight * 0.8 && book.bottom > 0;
    floatBtn.classList.toggle("is-on", y > window.innerHeight * 0.8 && !inBook);
    if (car) car.style.transform = `translateY(${(h > 0 ? y / h : 0) * (window.innerHeight - 140)}px)`;
  };
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]:not([data-book-link])'); if (!a) return;
    const id = a.getAttribute("href"); if (id.length < 2) return; const el = $(id); if (!el) return;
    e.preventDefault(); scrollToEl(el); history.replaceState(null, "", id);
  });

  if (prefersReduced || !window.gsap || !window.ScrollTrigger) { document.documentElement.classList.add("no-motion"); return; }
  gsap.registerPlugin(ScrollTrigger);

  if (window.Lenis) {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true, prevent: (node) => !!node.closest("[data-lenis-prevent], dialog, .table-wrap") });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
  }

  const mm = gsap.matchMedia();

  // Hero
  const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
  tl.from(".hero__bg img", { scale: 1.18, duration: 2.2, ease: "power2.out" })
    .from(".hero__title .line > span", { yPercent: 110, duration: 1.1, stagger: 0.12 }, 0.2)
    .from("[data-hero-fade]", { y: 24, opacity: 0, duration: 0.9, stagger: 0.1 }, 0.6)
    .from("[data-hero-cockpit]", { clipPath: "inset(100% 0% 0% 0%)", duration: 1.3, ease: "expo.out" }, 0.5)
    .from(".hero__ticker", { opacity: 0, duration: 1 }, 1);
  gsap.to("[data-hero-bg] img", { yPercent: 14, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  gsap.to("[data-hero-cockpit]", { yPercent: -30, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  gsap.to("[data-centreline]", { strokeDashoffset: -480, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  gsap.to("[data-ticker]", { xPercent: -50, ease: "none", duration: 40, repeat: -1 });

  // First step: pinned three-phase sequence on wide screens
  mm.add("(min-width: 900px)", () => {
    const imgs = $$("[data-fs-img]"), phases = $$("[data-phase]");
    gsap.set(imgs.slice(1), { clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)" });
    gsap.set(phases.slice(1), { autoAlpha: 0, y: 40 });
    const ft = gsap.timeline({ scrollTrigger: { trigger: "[data-first-step]", start: "top top", end: "+=180%", pin: true, scrub: 0.6, anticipatePin: 1 } });
    ft.to("[data-gauge]", { scaleX: 0.33, ease: "none", duration: 1 }, 0);
    [1, 2].forEach((i) => {
      const at = i * 1.2 - 0.6;
      ft.to(phases[i - 1], { autoAlpha: 0, y: -40, duration: 0.4 }, at)
        .to(imgs[i], { clipPath: "polygon(0 0%, 100% 0%, 100% 100%, 0 100%)", duration: 0.8, ease: "power2.inOut" }, at)
        .to(imgs[i - 1], { scale: 1.08, duration: 0.8 }, at)
        .to(phases[i], { autoAlpha: 1, y: 0, duration: 0.5 }, at + 0.3)
        .to("[data-gauge]", { scaleX: (i + 1) / 3, ease: "none", duration: 0.8 }, at);
    });
    ft.to({}, { duration: 0.4 });
  });

  // Generic reveals
  gsap.utils.toArray(".section-head, .journey__head").forEach((el) => {
    gsap.from(el.children, { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 82%" } });
  });
  gsap.utils.toArray("[data-reveal-img]").forEach((el) => {
    gsap.fromTo(el, { clipPath: "inset(12% 12% 12% 12%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 85%" } });
    gsap.fromTo($("img", el), { scale: 1.25 }, { scale: 1, duration: 1.6, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 85%" } });
  });
  gsap.utils.toArray(".course__body, .instructor__body, .vehicle__copy").forEach((el) => {
    gsap.from(el.children, { y: 30, opacity: 0, duration: 0.9, stagger: 0.06, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } });
  });

  // Journey: horizontal road on desktop
  mm.add("(min-width: 900px)", () => {
    const track = $("[data-journey-track] .stops");
    const dist = () => track.scrollWidth - window.innerWidth + 80;
    gsap.to(track, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: "[data-journey]", start: "top top", end: () => "+=" + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 } });
    gsap.fromTo(".journey__line line", { strokeDashoffset: 0 }, { strokeDashoffset: -400, ease: "none", scrollTrigger: { trigger: "[data-journey]", start: "top top", end: () => "+=" + dist(), scrub: true } });
  });
  mm.add("(max-width: 899px)", () => {
    gsap.utils.toArray(".stop").forEach((s) => gsap.from(s, { y: 40, opacity: 0, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: s, start: "top 88%" } }));
  });

  // Vehicles parallax
  gsap.utils.toArray("[data-parallax] img").forEach((im) => {
    gsap.fromTo(im, { yPercent: -8, scale: 1.12 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: im.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
  });
  gsap.from(".detail", { y: 60, opacity: 0, duration: 1, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: ".details", start: "top 85%" } });

  // Timetable
  gsap.fromTo(".timetable__bg img", { scale: 1.2 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".timetable", start: "top bottom", end: "bottom top", scrub: true } });
  gsap.from(".week__day", { y: 30, opacity: 0, duration: 0.7, stagger: 0.06, ease: "power3.out", scrollTrigger: { trigger: ".week", start: "top 88%" } });

  // Final
  gsap.fromTo(".final__bg img", { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".final", start: "top bottom", end: "bottom bottom", scrub: true } });
  gsap.from(".final__title .line > span", { yPercent: 110, duration: 1.2, stagger: 0.12, ease: "power4.out", scrollTrigger: { trigger: ".final", start: "top 60%" } });

  // Booking section: deliberately NO scroll-linked animation (keeps the form stable).
  window.addEventListener("load", () => ScrollTrigger.refresh());
}

/* ==========================================================================
   Boot
   ========================================================================== */
renderCourses();
renderInstructors();
renderWeekStrip();
render();
initMotion();
