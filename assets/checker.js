const questions = [
  {
    title: "What problem are you having?",
    key: "problem",
    options: [
      ["not-cold", "Aircon not cold", "Weak or warm air"],
      ["leaking", "Aircon leaking water", "Dripping from fan coil"],
      ["blinking", "Blinking light / error", "Unit may shut down"],
      ["noisy", "Noisy aircon", "Rattling, buzzing, vibration"],
    ],
  },
  {
    title: "Is air blowing from the indoor unit?",
    key: "airflow",
    options: [
      ["normal", "Yes, airflow is normal", "But not cold enough"],
      ["weak", "Yes, but airflow is weak", "Low wind from fan coil"],
      ["none", "No air is blowing", "Unit on but no wind"],
      ["unknown", "Not sure", "I cannot tell"],
    ],
  },
  {
    title: "Is the outdoor compressor running?",
    key: "outdoor",
    options: [
      ["running", "Yes, it seems to run", "I can hear or see it"],
      ["silent", "No, it seems silent", "Outdoor unit not active"],
      ["starts-stops", "It starts then stops", "Runs briefly"],
      ["unknown", "I cannot check", "No access / unsure"],
    ],
  },
  {
    title: "How many rooms are affected?",
    key: "scope",
    options: [
      ["one", "One room only", "Other units are fine"],
      ["some", "A few rooms", "Not the whole system"],
      ["all", "All rooms", "Whole system weak"],
      ["unknown", "Not sure", "Need to check"],
    ],
  },
  {
    title: "Has gas top-up been recommended or done recently?",
    key: "gas",
    options: [
      ["no", "No", "Not mentioned"],
      ["recommended", "Recommended now", "Technician says it is needed"],
      ["once", "Done once recently", "Within the last year"],
      ["repeated", "Done more than once", "Keeps happening"],
    ],
  },
];

const state = {
  index: 0,
  answers: {},
};

const questionArea = document.querySelector("#questionArea");
const resultArea = document.querySelector("#resultArea");
const checkerTitle = document.querySelector("#checker-title");
const stepLabel = document.querySelector("#stepLabel");
const progressBar = document.querySelector("#progressBar");
const resetBtn = document.querySelector("#resetBtn");

function renderQuestion() {
  const question = questions[state.index];
  resultArea.hidden = true;
  questionArea.hidden = false;
  checkerTitle.textContent = question.title;
  stepLabel.textContent = `Step ${state.index + 1} of ${questions.length}`;
  progressBar.style.width = `${(state.index / questions.length) * 100}%`;
  questionArea.innerHTML = "";

  question.options.forEach(([value, label, hint]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option-btn";
    button.innerHTML = `<strong>${label}</strong><span>${hint}</span>`;
    button.addEventListener("click", () => {
      state.answers[question.key] = value;
      if (state.index === questions.length - 1) {
        renderResult();
      } else {
        state.index += 1;
        renderQuestion();
      }
    });
    questionArea.appendChild(button);
  });

  if (state.index > 0) {
    const back = document.createElement("button");
    back.type = "button";
    back.className = "back-btn";
    back.textContent = "Back";
    back.addEventListener("click", () => {
      state.index -= 1;
      renderQuestion();
    });
    questionArea.appendChild(back);
  }
}

function assess() {
  const answers = state.answers;
  const cards = [];

  if (answers.problem === "leaking") {
    cards.push({
      tone: "",
      title: "Most likely: drainage or dirty fan coil issue",
      items: [
        "Common causes are clogged drain pipe, dirty fan coil, poor drain slope, or icing.",
        "A major replacement is not the first assumption unless parts are cracked or installation is poor.",
        "Ask whether drain clearing is included before accepting extra charges.",
      ],
    });
  } else if (answers.problem === "blinking") {
    cards.push({
      tone: "warning",
      title: "Start with brand/error code diagnosis",
      items: [
        "Blinking lights often mean the unit has logged a fault.",
        "Record the brand, model, blink pattern, and whether the unit shuts down.",
        "Avoid approving expensive part replacement before the code is checked.",
      ],
    });
  } else if (answers.problem === "noisy") {
    cards.push({
      tone: "",
      title: "Likely: fan, vibration, or outdoor unit issue",
      items: [
        "Rattling can come from loose casing, blower imbalance, worn bearings, or compressor vibration.",
        "Ask the technician to isolate whether the sound comes from the indoor fan coil or outdoor unit.",
      ],
    });
  }

  if (answers.airflow === "weak") {
    cards.push({
      tone: "",
      title: "Likely cause: airflow restriction",
      items: [
        "Dirty filters, blower wheel, or evaporator coil can reduce cooling even if the system still works.",
        "Safe first check: clean and dry the filters before retesting.",
        "Ask why chemical wash is needed if general servicing has not been tried or inspected.",
      ],
    });
  }

  if (answers.outdoor === "silent" || answers.outdoor === "starts-stops" || answers.scope === "all") {
    cards.push({
      tone: "warning",
      title: "Possible outdoor unit or electrical fault",
      items: [
        "If all rooms are weak or the outdoor unit does not run, ask for capacitor, fan motor, compressor, and power checks.",
        "Do not accept compressor replacement without clear test results.",
      ],
    });
  }

  if (answers.gas === "recommended" || answers.gas === "once" || answers.gas === "repeated") {
    cards.push({
      tone: answers.gas === "repeated" ? "danger" : "warning",
      title: "Gas top-up needs explanation",
      items: [
        "Ask for the pressure reading and refrigerant type.",
        "If gas is low, ask where the gas went and whether a leak check was done.",
        "Repeated gas top-ups within a year are a strong reason to ask for leak diagnosis.",
      ],
    });
  }

  if (cards.length === 0) {
    cards.push({
      tone: "",
      title: "Likely first step: proper servicing and inspection",
      items: [
        "Your answers do not point to one obvious major fault.",
        "Start with visible checks, proper servicing scope, and a clear quote before approving add-ons.",
      ],
    });
  }

  return cards;
}

function renderResult() {
  questionArea.hidden = true;
  resultArea.hidden = false;
  checkerTitle.textContent = "Your aircon check result";
  stepLabel.textContent = "Likely causes";
  progressBar.style.width = "100%";

  const cards = assess();
  resultArea.innerHTML = cards
    .map(
      (card) => `
        <article class="result-card ${card.tone}">
          <h3>${card.title}</h3>
          <ul>${card.items.map((item) => `<li>${item}</li>`).join("")}</ul>
        </article>
      `,
    )
    .join("");

  resultArea.insertAdjacentHTML(
    "beforeend",
    `
      <article class="result-card">
        <h3>Fair price reference</h3>
        <ul>
          <li>General servicing: about S$25-S$80 per indoor unit.</li>
          <li>Chemical wash: about S$80-S$180 per indoor unit.</li>
          <li>Chemical overhaul: about S$150-S$350 per indoor unit.</li>
          <li>Gas top-up: about S$80-S$250 depending on refrigerant and scope.</li>
        </ul>
      </article>
      <div class="cta-row">
        <a class="primary-btn" href="#quote">Get 2 quotes</a>
        <a class="secondary-btn" href="#quote">Check my quote</a>
        <button class="secondary-btn" type="button" id="againBtn">Check another problem</button>
      </div>
    `,
  );

  document.querySelector("#againBtn").addEventListener("click", reset);
}

function reset() {
  state.index = 0;
  state.answers = {};
  renderQuestion();
}

if (questionArea && resultArea && checkerTitle && stepLabel && progressBar && resetBtn) {
  resetBtn.addEventListener("click", reset);
  renderQuestion();
}
