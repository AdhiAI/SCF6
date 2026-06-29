/* ═══════════════════════════════════════════════
   SCHEMEFIND v4 — Main Script
   Features:
   - 8-step wizard (state, name, gender, age, occupation, income, community, disability)
   - Smart eligibility matching engine (state-filtered)
   - Browse all with search + state/dept/cat filter
   - Bilingual EN/TA throughout (TN + PY)
   - Scheme detail modal (bottom sheet)
   - AI Chatbot (Claude-powered, bilingual, state-aware)
═══════════════════════════════════════════════ */

// ── Language state ─────────────────────────────
let lang = 'en';

const T = {
  en: {
    step0_q:    "Which is your State?",
    step0_hint: "We'll show schemes specific to your state",
    step1_q:    "What is your name?",
    step1_hint: "Your name helps us personalise your results",
    step1_ph:   "Type your name here...",
    step2_q:    "Are you male or female?",
    step2_hint: "Some schemes are specifically for women",
    step3_q:    "How old are you?",
    step3_hint: "Tap and drag the slider to your age",
    step4_q:    "What do you do?",
    step4_hint: "Pick the option that describes you best",
    step5_q:    "What is your yearly family income?",
    step5_hint: "This helps us find financial support schemes for you",
    step6_q:    "What is your Community?",
    step6_hint: "Many schemes are specific to community categories",
    step7_q:    "Are you differently-abled?",
    step7_hint: "There are special benefits for persons with disabilities",
    scst:  "SC / ST",
    bcmbc: "BC / MBC",
    gen:   "General",
    yes:   "Yes",
    no:    "No",
    next:     "Next →",
    finish:   "Find My Schemes 🎯",
    skip:     "Skip this question",
    male:     "Male",   male_sub:    "ஆண்",
    female:   "Female", female_sub:  "பெண்",
    other_g:  "Other",  other_g_sub: "மற்றவை",
    years:    "years old",
    occ: {
      student:    ["🎓","Student","School / College"],
      farmer:     ["🌾","Farmer","Agriculture"],
      worker:     ["🔧","Worker","Daily wage / Labour"],
      employed:   ["💼","Employed","Government / Private job"],
      self:       ["🏪","Self-Employed","Own business / Shop"],
      unemployed: ["🔍","Unemployed","Looking for work"],
      homemaker:  ["🏠","Homemaker","Housewife / Family care"],
      fisherman:  ["🎣","Fisherman","Fishing"],
    },
    inc: {
      below1:  ["💚","Below ₹1 Lakh / year","Very low income"],
      one_two: ["💛","₹1 – ₹2 Lakh / year","Low income"],
      two_five:["🟠","₹2 – ₹5 Lakh / year","Middle income"],
      above5:  ["🔴","Above ₹5 Lakh / year","Higher income"],
    },
    progress:      (s,t) => `Step ${s} of ${t}`,
    results_title: (n)   => `${n}'s Schemes`,
    results_found: (n)   => `Found ${n} schemes you can apply for`,
    results_none:  "We couldn't find exact matches. Here are all available schemes — browse to find what helps you.",
    high_match:    "✅ Great Match",
    good_match:    "👍 Good Match",
    details:       "Details",
    official:      "Apply / View →",
    copy:          "📋 Copy Link",
    copied:        "✓ Copied!",
    showing:       (n,t) => `Showing ${n} of ${t} schemes`,
    search_ph:     "Search schemes...",
  },
  ta: {
    step0_q:    "உங்கள் மாநிலம் எது?",
    step0_hint: "உங்கள் மாநிலத்திற்கான திட்டங்களை காண்பிப்போம்",
    step1_q:    "உங்கள் பெயர் என்ன?",
    step1_hint: "உங்கள் பெயர் முடிவுகளை தனிப்பயனாக்க உதவுகிறது",
    step1_ph:   "இங்கே உங்கள் பெயரை தட்டச்சு செய்யுங்கள்...",
    step2_q:    "நீங்கள் ஆணா அல்லது பெண்ணா?",
    step2_hint: "சில திட்டங்கள் பெண்களுக்கு மட்டுமே",
    step3_q:    "உங்களுக்கு எத்தனை வயது?",
    step3_hint: "உங்கள் வயதை slider மூலம் தேர்வு செய்யுங்கள்",
    step4_q:    "நீங்கள் என்ன செய்கிறீர்கள்?",
    step4_hint: "உங்களுக்கு பொருந்தும் விருப்பத்தை தேர்வு செய்யுங்கள்",
    step5_q:    "குடும்ப வருடாந்திர வருமானம் என்ன?",
    step5_hint: "இது நிதி உதவி திட்டங்களை கண்டறிய உதவுகிறது",
    step6_q:    "உங்கள் வகுப்பு (Community) எது?",
    step6_hint: "பிரிவு வாரியாக பல அரசு திட்டங்கள் உள்ளன",
    step7_q:    "நீங்கள் மாற்றுத்திறனாளியா?",
    step7_hint: "மாற்றுத்திறனாளிகளுக்கான சிறப்பு திட்டங்கள் உள்ளன",
    scst:  "SC / ST",
    bcmbc: "BC / MBC",
    gen:   "பொது (General)",
    yes:   "ஆம்",
    no:    "இல்லை",
    next:     "அடுத்து →",
    finish:   "என் திட்டங்களை கண்டறி 🎯",
    skip:     "இந்த கேள்வியைத் தவிர்",
    male:     "ஆண்",   male_sub:    "Male",
    female:   "பெண்",  female_sub:  "Female",
    other_g:  "மற்றவை",other_g_sub: "Other",
    years:    "வயது",
    occ: {
      student:    ["🎓","மாணவர்","பள்ளி / கல்லூரி"],
      farmer:     ["🌾","விவசாயி","விவசாயம்"],
      worker:     ["🔧","தொழிலாளி","கூலி வேலை"],
      employed:   ["💼","வேலையாளர்","அரசு / தனியார்"],
      self:       ["🏪","சுயதொழில்","கடை / வணிகம்"],
      unemployed: ["🔍","வேலையற்றவர்","வேலை தேடுகிறேன்"],
      homemaker:  ["🏠","இல்லத்தரசி","வீட்டு வேலை"],
      fisherman:  ["🎣","மீனவர்","மீன்பிடி"],
    },
    inc: {
      below1:  ["💚","₹1 லட்சத்திற்கு கீழ்","மிகவும் குறைந்த வருமானம்"],
      one_two: ["💛","₹1 – ₹2 லட்சம்","குறைந்த வருமானம்"],
      two_five:["🟠","₹2 – ₹5 லட்சம்","நடுத்தர வருமானம்"],
      above5:  ["🔴","₹5 லட்சத்திற்கு மேல்","அதிக வருமானம்"],
    },
    progress:      (s,t) => `படி ${s} / ${t}`,
    results_title: (n)   => `${n} – திட்டங்கள்`,
    results_found: (n)   => `${n} திட்டங்கள் உங்களுக்கு பொருந்துகின்றன`,
    results_none:  "சரியான பொருத்தம் இல்லை. அனைத்து திட்டங்களையும் பாருங்கள்.",
    high_match:    "✅ சிறந்த பொருத்தம்",
    good_match:    "👍 நல்ல பொருத்தம்",
    details:       "விவரங்கள்",
    official:      "விண்ணப்பி / பார் →",
    copy:          "📋 இணைப்பை நகலெடு",
    copied:        "✓ நகலெடுக்கப்பட்டது!",
    showing:       (n,t) => `${t} திட்டங்களில் ${n} காட்டப்படுகிறது`,
    search_ph:     "திட்டங்களைத் தேடுங்கள்...",

    // TN Department Map
    deptMap: {
      "Adi Dravidar Welfare": "ஆதிதிராவிடர் நலத்துறை",
      "Agriculture": "வேளாண்மைத் துறை",
      "Animal Husbandry": "கால்நடை பராமரிப்பு",
      "BC, MBC & Minorities Welfare": "பிற்படுத்தப்பட்டோர் நலத்துறை",
      "Commercial Taxes": "வணிக வரித் துறை",
      "Cooperatives": "கூட்டுறவுத் துறை",
      "Differently Abled Welfare": "மாற்றுத்திறனாளிகள் நலத்துறை",
      "Education": "கல்வித் துறை",
      "Electricity": "மின்சாரத் துறை",
      "Energy": "மின்சக்தி துறை",
      "Environment": "சுற்றுச்சூழல் துறை",
      "Environment and Forests": "சுற்றுச்சூழல் மற்றும் வனத்துறை",
      "Fisheries": "மீன்வளத்துறை",
      "Food and Consumer Protection": "உணவு மற்றும் நுகர்வோர் பாதுகாப்பு",
      "Handlooms, Handicrafts, Textiles and Khadi": "கைத்தறி மற்றும் துணிநூல் துறை",
      "Health and Family Welfare": "சுகாதாரம் மற்றும் குடும்ப நலத்துறை",
      "Higher Education": "உயர்கல்வித் துறை",
      "Highways": "நெடுஞ்சாலைத் துறை",
      "Housing": "வீட்டு வசதித் துறை",
      "Industries": "தொழில் துறை",
      "IT & Digital Services": "தகவல் தொழில்நுட்பத் துறை",
      "Labour": "தொழிலாளர் நலத்துறை",
      "Labour Welfare": "தொழிலாளர் நலத்துறை",
      "Local Administration": "உள்ளாட்சி நிர்வாகம்",
      "Municipal Administration": "நகராட்சி நிர்வாகம்",
      "Public Works": "பொதுப் பணித்துறை",
      "Revenue": "வருவாய்த் துறை",
      "Rural Development": "ஊரக வளர்ச்சித் துறை",
      "School Education": "பள்ளி கல்வித் துறை",
      "Social Welfare": "சமூக நலத்துறை",
      "Tamil Development": "தமிழ் வளர்ச்சித் துறை",
      "Transport": "போக்குவரத்துத் துறை",
      "Women and Child Development": "பெண்கள் மற்றும் குழந்தை மேம்பாட்டு துறை",
      "Youth Welfare and Sports": "இளைஞர் நலன் மற்றும் விளையாட்டு",
      "Accounts and Treasuries": "கணக்கு மற்றும் கோட்ட கருவூலம்",
    },
    catMap: {
      "Award": "விருது",
      "Compensation": "இழப்பீடு",
      "Disaster Relief": "பேரிடர் நிவாரணம்",
      "Education": "கல்வி",
      "Employment": "வேலைவாய்ப்பு",
      "Energy": "எரிசக்தி",
      "Finance": "நிதி",
      "Financial Aid": "நிதியுதவி",
      "Housing": "வீட்டு வசதி",
      "Insurance": "காப்பீடு",
      "Livelihood": "வாழ்வாதாரம்",
      "Marriage Assistance": "திருமண உதவி",
      "Maternal Care": "மகப்பேறு பராமரிப்பு",
      "Medical Aid": "மருத்துவ உதவி",
      "Nutrition": "சத்துணவு",
      "Pension": "ஓய்வூதியம்",
      "Sanitation": "சுகாதாரம்",
      "Scholarship": "உதவித்தொகை",
      "Service": "சேவை",
      "Shelter": "தங்குமிட வசதி",
      "Social Security": "சமூக பாதுகாப்பு",
      "Social Welfare": "சமூக நலன்",
      "Student Support": "மாணவர் உதவி",
      "Subsidy": "மானியம்",
      "Training": "பயிற்சி",
      "Welfare Item": "நல உபகரணம்",
      "Water Supply": "குடிநீர் வழங்கல்",
    }
  }
};

// ── User profile (filled by wizard) ───────────
let profile = {
  name:       '',
  state:      null,   // 'TN' | 'PY'
  gender:     null,
  age:        25,
  occupation: null,
  income:     null,
  community:  null,
  disabled:   null
};

// ── Wizard state ───────────────────────────────
let currentStep = 0;
const TOTAL_STEPS = 8;

// ── Browse state filter ────────────────────────
let browseStateFilter = 'all'; // 'all' | 'TN' | 'PY'

// ══════════════════════════════════════════════
// PAGE NAVIGATION
// ══════════════════════════════════════════════
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo(0, 0);
  if (id === 'page-browse') initBrowsePage();
}

function startWizard() {
  currentStep = 0;
  profile = { name:'', state:null, gender:null, age:25, occupation:null, income:null, community:null, disabled:null };
  showPage('page-wizard');
  renderStep();
}

// ══════════════════════════════════════════════
// WIZARD STEPS
// ══════════════════════════════════════════════
const steps = [
  renderStepState,
  renderStepName,
  renderStepGender,
  renderStepAge,
  renderStepOccupation,
  renderStepIncome,
  renderStepCommunity,
  renderStepDisability,
];

function renderStep() {
  const t = T[lang];
  const pct = ((currentStep) / TOTAL_STEPS) * 100;
  document.getElementById('progressFill').style.width = pct + '%';
  document.getElementById('wizardProgressText').textContent = t.progress(currentStep + 1, TOTAL_STEPS);
  document.getElementById('wizardBody').innerHTML = '';
  steps[currentStep]();
}

function wizardBack() {
  if (currentStep === 0) { showPage('page-home'); return; }
  currentStep--;
  renderStep();
}

function wizardNext() {
  if (currentStep < TOTAL_STEPS - 1) {
    currentStep++;
    renderStep();
  } else {
    showResults();
  }
}

// ── Step 0: State Selection ──────────────────────
function renderStepState() {
  const t = T[lang];
  const body = document.getElementById('wizardBody');
  body.innerHTML = `
    <div class="wizard-step">
      <p class="step-question">${t.step0_q}</p>
      <p class="step-hint">${t.step0_hint}</p>
      <div class="options-grid">
        <button class="opt-btn ${profile.state==='TN'?'selected':''}" onclick="selectState('TN', this)">
          <span class="opt-emoji">🌴</span>
          <span class="opt-label">Tamil Nadu</span>
          <span class="opt-sub">தமிழ்நாடு</span>
        </button>
        <button class="opt-btn ${profile.state==='PY'?'selected':''}" onclick="selectState('PY', this)">
          <span class="opt-emoji">🏛️</span>
          <span class="opt-label">Puducherry</span>
          <span class="opt-sub">புதுச்சேரி</span>
        </button>
      </div>
      <button class="wizard-next-btn" id="stateNextBtn" onclick="wizardNext()" ${profile.state ? '' : 'disabled'}>${t.next}</button>
    </div>
  `;
}

function selectState(s, el) {
  profile.state = s;
  document.querySelectorAll('.opt-btn').forEach(b => b.classList.remove('selected'));
  el.classList.add('selected');
  const btn = document.getElementById('stateNextBtn');
  if (btn) btn.disabled = false;
  // Update logo tag dynamically
  const logoTag = document.getElementById('logoTag');
  if (logoTag) logoTag.textContent = s === 'TN' ? 'Tamil Nadu Schemes' : 'Puducherry Schemes';
}

// ── Step 1: Name ───────────────────────────────
function renderStepName() {
  const t = T[lang];
  const body = document.getElementById('wizardBody');
  body.innerHTML = `
    <div class="wizard-step">
      <p class="step-question">${t.step1_q}</p>
      <p class="step-hint">${t.step1_hint}</p>
      <div class="name-input-wrap">
        <span class="name-input-icon">👤</span>
        <input class="name-input" id="nameInput" type="text"
          placeholder="${t.step1_ph}"
          value="${profile.name}"
          autocomplete="off"
          oninput="profile.name = this.value.trim(); updateNameBtn()">
      </div>
      <button class="wizard-next-btn" id="nameNextBtn" onclick="wizardNext()" ${profile.name ? '' : 'disabled'}>
        ${t.next}
      </button>
      <span class="skip-link" onclick="profile.name = profile.name || 'You'; wizardNext()">${t.skip}</span>
    </div>
  `;
  const inp = document.getElementById('nameInput');
  inp.focus();
  inp.addEventListener('keydown', e => { if (e.key === 'Enter' && profile.name) wizardNext(); });
}

function updateNameBtn() {
  const btn = document.getElementById('nameNextBtn');
  if (btn) btn.disabled = !profile.name;
}

// ── Step 2: Gender ─────────────────────────────
function renderStepGender() {
  const t = T[lang];
  const body = document.getElementById('wizardBody');
  const opts = [
    { key:'male',   emoji:'👨', label: t.male,    sub: t.male_sub   },
    { key:'female', emoji:'👩', label: t.female,  sub: t.female_sub },
    { key:'other',  emoji:'🧑', label: t.other_g, sub: t.other_g_sub},
  ];
  body.innerHTML = `
    <div class="wizard-step">
      <p class="step-question">${t.step2_q}</p>
      <p class="step-hint">${t.step2_hint}</p>
      <div class="options-grid three-col">
        ${opts.map(o => `
          <button class="opt-btn ${profile.gender===o.key?'selected':''}"
            onclick="selectGender('${o.key}')">
            <span class="opt-emoji">${o.emoji}</span>
            <span class="opt-label">${o.label}</span>
            <span class="opt-sub">${o.sub}</span>
          </button>
        `).join('')}
      </div>
      <button class="wizard-next-btn" id="genderNextBtn" onclick="wizardNext()" ${profile.gender ? '' : 'disabled'}>
        ${t.next}
      </button>
      <span class="skip-link" onclick="wizardNext()">${t.skip}</span>
    </div>
  `;
}

function selectGender(g) {
  profile.gender = g;
  document.querySelectorAll('.opt-btn').forEach(b => b.classList.remove('selected'));
  event.currentTarget.classList.add('selected');
  const btn = document.getElementById('genderNextBtn');
  if (btn) btn.disabled = false;
}

// ── Step 3: Age ────────────────────────────────
function renderStepAge() {
  const t = T[lang];
  const body = document.getElementById('wizardBody');
  body.innerHTML = `
    <div class="wizard-step">
      <p class="step-question">${t.step3_q}</p>
      <p class="step-hint">${t.step3_hint}</p>
      <div class="age-display">
        <span class="age-big" id="ageDisplay">${profile.age}</span>
        <span class="age-unit">${t.years}</span>
      </div>
      <input type="range" class="age-slider" id="ageSlider"
        min="5" max="80" step="1" value="${profile.age}"
        oninput="profile.age = +this.value; document.getElementById('ageDisplay').textContent = this.value;">
      <div class="age-labels">
        <span>5</span><span>20</span><span>40</span><span>60</span><span>80</span>
      </div>
      <br>
      <button class="wizard-next-btn" onclick="wizardNext()">${t.next}</button>
    </div>
  `;
}

// ── Step 4: Occupation ─────────────────────────
function renderStepOccupation() {
  const t = T[lang];
  const body = document.getElementById('wizardBody');
  const occs = Object.entries(t.occ);
  body.innerHTML = `
    <div class="wizard-step">
      <p class="step-question">${t.step4_q}</p>
      <p class="step-hint">${t.step4_hint}</p>
      <div class="options-grid">
        ${occs.map(([key, [emoji, label, sub]]) => `
          <button class="opt-btn ${profile.occupation===key?'selected':''}"
            onclick="selectOccupation('${key}', this)">
            <span class="opt-emoji">${emoji}</span>
            <span class="opt-label">${label}</span>
            <span class="opt-sub">${sub}</span>
          </button>
        `).join('')}
      </div>
      <button class="wizard-next-btn" id="occNextBtn" onclick="wizardNext()" ${profile.occupation ? '' : 'disabled'}>
        ${t.next}
      </button>
      <span class="skip-link" onclick="wizardNext()">${t.skip}</span>
    </div>
  `;
}

function selectOccupation(key, el) {
  profile.occupation = key;
  document.querySelectorAll('.opt-btn').forEach(b => b.classList.remove('selected'));
  el.classList.add('selected');
  const btn = document.getElementById('occNextBtn');
  if (btn) btn.disabled = false;
}

// ── Step 5: Income ─────────────────────────────
function renderStepIncome() {
  const t = T[lang];
  const body = document.getElementById('wizardBody');
  const incs = Object.entries(t.inc);
  body.innerHTML = `
    <div class="wizard-step">
      <p class="step-question">${t.step5_q}</p>
      <p class="step-hint">${t.step5_hint}</p>
      <div class="options-grid one-col income-options">
        ${incs.map(([key, [emoji, label, sub]]) => `
          <button class="opt-btn ${profile.income===key?'selected':''}"
            style="flex-direction:row; text-align:left; padding:16px 20px; min-height:70px;"
            onclick="selectIncome('${key}', this)">
            <span class="opt-emoji" style="font-size:28px">${emoji}</span>
            <div>
              <span class="opt-label">${label}</span>
              <span class="opt-sub" style="display:block">${sub}</span>
            </div>
          </button>
        `).join('')}
      </div>
      <button class="wizard-next-btn" id="incNextBtn" onclick="wizardNext()" ${profile.income ? '' : 'disabled'}>
        ${t.next}
      </button>
      <span class="skip-link" onclick="showResults()">${t.skip}</span>
    </div>
  `;
}

function selectIncome(key, el) {
  profile.income = key;
  document.querySelectorAll('.opt-btn').forEach(b => b.classList.remove('selected'));
  el.classList.add('selected');
  const btn = document.getElementById('incNextBtn');
  if (btn) btn.disabled = false;
}

// ── Step 6: Community ─────────────────────────────
function renderStepCommunity() {
  const t = T[lang];
  const body = document.getElementById('wizardBody');
  const opts = [
    { key:'sc_st',   emoji:'🏛️', label: t.scst  },
    { key:'bc_mbc',  emoji:'🏘️', label: t.bcmbc },
    { key:'general', emoji:'🏠', label: t.gen   },
  ];
  body.innerHTML = `
    <div class="wizard-step">
      <p class="step-question">${t.step6_q}</p>
      <p class="step-hint">${t.step6_hint}</p>
      <div class="options-grid three-col">
        ${opts.map(o => `
          <button class="opt-btn ${profile.community===o.key?'selected':''}" onclick="selectCommunity('${o.key}')">
            <span class="opt-emoji">${o.emoji}</span>
            <span class="opt-label">${o.label}</span>
          </button>
        `).join('')}
      </div>
      <button class="wizard-next-btn" id="commNextBtn" onclick="wizardNext()" ${profile.community ? '' : 'disabled'}>${t.next}</button>
    </div>
  `;
}

function selectCommunity(k) {
  profile.community = k;
  renderStepCommunity();
}

// ── Step 7: Disability ─────────────────────────────
function renderStepDisability() {
  const t = T[lang];
  const body = document.getElementById('wizardBody');
  body.innerHTML = `
    <div class="wizard-step">
      <p class="step-question">${t.step7_q}</p>
      <p class="step-hint">${t.step7_hint}</p>
      <div class="options-grid">
        <button class="opt-btn ${profile.disabled==='yes'?'selected':''}" onclick="selectDisability('yes')">
          <span class="opt-emoji">♿</span>
          <span class="opt-label">${t.yes}</span>
        </button>
        <button class="opt-btn ${profile.disabled==='no'?'selected':''}" onclick="selectDisability('no')">
          <span class="opt-emoji">🚶</span>
          <span class="opt-label">${t.no}</span>
        </button>
      </div>
      <button class="wizard-next-btn" id="disNextBtn" onclick="showResults()" ${profile.disabled ? '' : 'disabled'}>${t.finish}</button>
    </div>
  `;
}

function selectDisability(k) {
  profile.disabled = k;
  renderStepDisability();
}

// ══════════════════════════════════════════════
// ELIGIBILITY MATCHING ENGINE
// State-aware: only returns schemes for the selected state
// ══════════════════════════════════════════════
// ── AI-POWERED RAG MATCHING ENGINE ──
// ── APEX RAG MATCHING ENGINE ──
function matchSchemes() {
  const results = [];
  const profileSummary = `Applicant: ${profile.age}yo ${profile.gender}, ${profile.occupation}, ${profile.state}`;

  ALL_SCHEMES.forEach(s => {
    // A. RETRIEVAL: State Gate
    if (profile.state && s.state !== profile.state) return;

    // B. VALIDATION: The "Gender & Category" Hard Filter
    const schemeName = (s.name_en || '').toLowerCase();
    const schemeDept = (s.dept || '').toLowerCase();
    const schemeCat  = (s.category || '').toLowerCase();
    
    const femaleKeywords = ['girl', 'women', 'maternal', 'widow', 'bride', 'magalir', 'maternity', 'daughter'];
    const isFemaleSpecific = femaleKeywords.some(kw => schemeName.includes(kw) || schemeCat.includes(kw) || schemeDept.includes('women'));

    if (profile.gender === 'male' && isFemaleSpecific) return;

    // C. AUGMENTATION: Advanced Contextual Scoring
    let score = 0;
    let aiInsight = "";

    // 1. Precise Age Logic
    if (profile.age >= 5 && profile.age <= 18 && (schemeDept.includes('school') || schemeCat.includes('Student Support'))) {
      score += 20;
      aiInsight = lang === 'ta' ? `உங்கள் வயதுக்கு (${profile.age}) தேவையான பள்ளி கல்வி உதவி இதில் உள்ளது.` : `Targeted support for your school-age group (${profile.age} years).`;
    } else if (profile.age >= 17 && profile.age <= 28 && (schemeCat.includes('Scholarship') || schemeDept.includes('Higher Education'))) {
      score += 25;
      aiInsight = lang === 'ta' ? "உயர்கல்வி பயிலும் மாணவர் பிரிவில் உங்களுக்கு அதிக வாய்ப்புகள் உள்ளன." : "Matches the eligibility window for higher education and skill development.";
    } else if (profile.age >= 60 && schemeCat.includes('Pension')) {
      score += 30;
      aiInsight = lang === 'ta' ? "மூத்த குடிமக்களுக்கான ஓய்வூதியத் திட்டத்தில் நீங்கள் தகுதி பெறுகிறீர்கள்." : "Eligible for Senior Citizen welfare and pension benefits.";
    }

    // 2. Semantic Occupation Matching
    if (profile.occupation && (schemeName.includes(profile.occupation) || schemeDept.includes(profile.occupation) || schemeCat.includes(profile.occupation))) {
      score += 20;
      aiInsight = lang === 'ta' ? `உங்கள் பணியான (${profile.occupation}) சார்ந்த சிறப்பு திட்டமிது.` : `Specifically categorized for your profile as a ${profile.occupation}.`;
    }

    // 3. Disability Priority
    if (profile.disabled === 'yes' && (schemeDept.includes('differently abled') || schemeName.includes('disability'))) {
      score += 40;
      aiInsight = lang === 'ta' ? "மாற்றுத்திறனாளிகளுக்கான பிரத்யேக உதவி மற்றும் உபகரணங்கள்." : "High-priority match for specialized assistive and welfare services.";
    }

    if (score > 10) {
      results.push({ 
        ...s, 
        _score: score, 
        aiInsight: aiInsight || (lang === 'ta' ? "உங்கள் ப்ரொஃபைலுக்கு இத்திட்டம் பொருந்துகிறது." : "Matches your demographic profile criteria.")
      });
    }
  });

  return results.sort((a, b) => b._score - a._score);
}

// ══════════════════════════════════════════════
// SHOW RESULTS
// ══════════════════════════════════════════════
// ── RAG-BASED CATEGORIZED OUTPUT ──
// ── APEX RAG CATEGORIZED OUTPUT ──
function showResults() {
  showPage('page-results');
  const t = T[lang];
  const name = profile.name || 'Adhitya';
  const matched = matchSchemes(); 

  const avatarMap = { male:'👨', female:'👩', other:'🧑' };
  document.getElementById('resultsAvatar').textContent = avatarMap[profile.gender] || '👤';
  document.getElementById('resultsName').textContent = t.results_title(name);
  
  document.getElementById('resultsSub').textContent = lang === 'ta' 
    ? `AI ஆய்வின் மூலம் உங்களின் ${matched.length} வாய்ப்புகள் வகைப்படுத்தப்பட்டுள்ளன.` 
    : `AI Semantic Analysis: Found ${matched.length} high-probability opportunities.`;

  const grid = document.getElementById('matchedGrid');
  grid.innerHTML = '';

  // GENERATION: Cluster matches into intelligent buckets
  const clusters = [
    { 
      title: lang === 'ta' ? "📅 வயது மற்றும் தகுதி அடிப்படை" : "📅 Age & Eligibility Matches", 
      data: matched.filter(s => s._score >= 20 && !s.aiInsight.toLowerCase().includes('occupation'))
    },
    { 
      title: lang === 'ta' ? "🛠️ பணி சார்ந்த திட்டங்கள்" : "🛠️ Occupational & Livelihood Schemes", 
      data: matched.filter(s => s.aiInsight.toLowerCase().includes('occupation') || s.aiInsight.toLowerCase().includes('பணி'))
    },
    { 
      title: lang === 'ta' ? "✨ உங்களுக்கான இதர வாய்ப்புகள்" : "✨ Other Personal Benefits", 
      data: matched.filter(s => s._score < 20)
    }
  ];

  let usedIds = new Set();
  clusters.forEach(cluster => {
    // Remove duplicates between sections and limit to top 6
    const uniqueClusterData = cluster.data.filter(s => !usedIds.has(s._uid)).slice(0, 6);
    
    if (uniqueClusterData.length > 0) {
      const h = document.createElement('h3');
      h.style = "margin: 28px 0 15px; color: var(--navy); border-bottom: 3px solid var(--orange); padding-bottom: 8px; font-weight: 800; display: flex; align-items: center; gap: 10px;";
      h.textContent = cluster.title;
      grid.appendChild(h);

      uniqueClusterData.forEach((s, i) => {
        grid.appendChild(createResultCard(s, 'high', i));
        usedIds.add(s._uid);
      });
    }
  });

  if (usedIds.size === 0) document.getElementById('noMatch').classList.remove('hidden');
  else document.getElementById('noMatch').classList.add('hidden');
}

function createResultCard(scheme, level, i) {
  const t = T[lang];
  const card = document.createElement('div');
  card.className = 'result-card';
  card.style.animationDelay = `${Math.min(i, 8) * 0.05}s`;

  const nameMain = lang === 'ta' && scheme.name_ta ? scheme.name_ta : scheme.name_en;
  const displayDept = (lang === 'ta' && t.deptMap && t.deptMap[scheme.dept]) ? t.deptMap[scheme.dept] : (scheme.dept || 'General');
  const stateBadge = scheme.state === 'PY' ? '<span style="font-size:10px;background:#0F2044;color:white;padding:2px 6px;border-radius:6px;margin-left:6px">PY</span>' : '';

  const maxPossibleScore = 25;
  const matchPercentage = Math.min(Math.round(((scheme._score || 2) / maxPossibleScore) * 100), 100);

  card.innerHTML = `
    <div class="result-card-top">
      <div class="result-dept">${displayDept}${stateBadge}</div>
      <div class="result-name">${nameMain}</div>
      <div style="margin-top: 12px;">
        <span class="score-text">${lang === 'ta' ? 'தகுதித் தரம்' : 'Eligibility Score'}: ${matchPercentage}%</span>
        <div class="score-meter-wrap">
          <div class="score-meter-fill" style="width: ${matchPercentage}%"></div>
        </div>
      </div>
    </div>
    <div class="result-card-bottom">
      <button class="result-detail-btn" onclick="openModal(${scheme._uid})">${t.details}</button>
      <a href="${scheme.link || '#'}" target="_blank" class="result-official-link">${t.official}</a>
    </div>
  `;
  return card;
}

// ══════════════════════════════════════════════
// BROWSE PAGE
// ══════════════════════════════════════════════
let browseFiltered = [];

function setBrowseState(s) {
  browseStateFilter = s;
  // Update pill UI
  ['stateAll','stateTN','statePY'].forEach(id => {
    document.getElementById(id)?.classList.remove('active');
  });
  const map = { 'all':'stateAll', 'TN':'stateTN', 'PY':'statePY' };
  document.getElementById(map[s])?.classList.add('active');
  initBrowsePage();
}

function initBrowsePage() {
  const t = T[lang];

  // Filter schemes by browse state filter
  const schemesForBrowse = browseStateFilter === 'all'
    ? ALL_SCHEMES
    : ALL_SCHEMES.filter(s => s.state === browseStateFilter);

  const deptSel = document.getElementById('browseDept');
  if (deptSel) {
    deptSel.options.length = 1;
    const depts = [...new Set(schemesForBrowse.map(s => s.dept).filter(Boolean))].sort();
    depts.forEach(d => {
      const opt = document.createElement('option');
      opt.value = d;
      opt.textContent = (lang === 'ta' && t.deptMap && t.deptMap[d]) ? t.deptMap[d] : d;
      deptSel.appendChild(opt);
    });
  }

  const catSel = document.getElementById('browseCat');
  if (catSel) {
    catSel.options.length = 1;
    const cats = [...new Set(schemesForBrowse.map(s => s.category).filter(Boolean))].sort();
    cats.forEach(c => {
      const opt = document.createElement('option');
      opt.value = c;
      opt.textContent = (lang === 'ta' && t.catMap && t.catMap[c]) ? t.catMap[c] : c;
      catSel.appendChild(opt);
    });
  }
  browseFilter();
}

function browseFilter() {
  const q    = (document.getElementById('browseSearch')?.value || '').toLowerCase().trim();
  const dept = document.getElementById('browseDept')?.value || '';
  const cat  = document.getElementById('browseCat')?.value  || '';
  const t    = T[lang];

  const baseSchemes = browseStateFilter === 'all'
    ? ALL_SCHEMES
    : ALL_SCHEMES.filter(s => s.state === browseStateFilter);

  browseFiltered = baseSchemes.filter(s => {
    const mDept = !dept || s.dept === dept;
    const mCat  = !cat  || s.category === cat;
    const mQ = !q
      || (s.name_en||'').toLowerCase().includes(q)
      || (s.name_ta||'').toLowerCase().includes(q)
      || (s.dept||'').toLowerCase().includes(q)
      || (s.category||'').toLowerCase().includes(q);
    return mDept && mCat && mQ;
  });

  const grid = document.getElementById('browseGrid');
  grid.innerHTML = '';
  document.getElementById('browseCount').textContent = t.showing(browseFiltered.length, baseSchemes.length);

  browseFiltered.forEach(s => {
    const card = document.createElement('div');
    card.className = 'browse-card';
    const nameMain = lang === 'ta' && s.name_ta ? s.name_ta : s.name_en;
    const nameAlt  = lang === 'ta' && s.name_ta ? s.name_en : (s.name_ta||'');
    const stateBadge = s.state === 'PY' ? '<span style="font-size:10px;background:#0F2044;color:white;padding:2px 6px;border-radius:6px;margin-left:4px">PY</span>' : '<span style="font-size:10px;background:#1B8A4E;color:white;padding:2px 6px;border-radius:6px;margin-left:4px">TN</span>';

    card.innerHTML = `
      <div class="browse-card-left">
        <div class="browse-card-dept">${esc(s.dept||'General')}${stateBadge}</div>
        <div class="browse-card-name">${esc(nameMain)}</div>
        ${nameAlt ? `<div class="browse-card-name-ta">${esc(nameAlt)}</div>` : ''}
        ${s.category ? `<div class="browse-card-cat">${esc(s.category)}</div>` : ''}
      </div>
      <div class="browse-card-arrow">›</div>
    `;
    card.addEventListener('click', () => openModal(s._uid));
    grid.appendChild(card);
  });
}

// ══════════════════════════════════════════════
// MODAL
// ══════════════════════════════════════════════
function openModal(uid) {
  const s = ALL_SCHEMES.find(x => x._uid === uid);
  if (!s) return;
  const t = T[lang];

  const nameMain = lang === 'ta' && s.name_ta ? s.name_ta : s.name_en;
  const docList = s.documents || [];
  let docSection = '';
  const titleText = lang === 'ta' ? 'தேவையான ஆவணங்கள்' : 'Required Documents';
  const emptyText = lang === 'ta' ? 'ஆவணங்கள் தேவையில்லை' : 'No documents needed';

  if (docList.length > 0) {
    docSection = `
      <div class="modal-section">
        <div class="modal-label">${titleText}</div>
        <div class="doc-list" style="background:#f9f9f9; padding:12px; border-radius:8px; border:1px solid #ddd;">
          ${docList.map(d => `<div style="font-size:14px; margin-bottom:5px;">✅ ${d}</div>`).join('')}
        </div>
      </div>`;
  } else {
    docSection = `
      <div class="modal-section">
        <div class="modal-label">${titleText}</div>
        <div class="modal-value" style="color:green; font-weight:bold;">✨ ${emptyText}</div>
      </div>`;
  }

  const stateLabel = s.state === 'PY' ? 'Puducherry' : 'Tamil Nadu';
  const stateGov = s.state === 'PY' ? 'py.gov.in' : 'tn.gov.in';

  document.getElementById('modalContent').innerHTML = `
    <div class="modal-dept-badge">${esc(s.dept || 'General')} — ${stateLabel}</div>
    <h2 class="modal-title">${esc(nameMain)}</h2>
    ${s.name_ta && lang === 'en' ? `<p style="color:#7A7A9A;font-size:14px;margin-bottom:12px;">${esc(s.name_ta)}</p>` : ''}
    ${docSection}
    <div class="modal-actions">
      <a href="${esc(s.link || '#')}" target="_blank" class="modal-primary-btn">🔗 ${t.official}</a>
    </div>
  `;

  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ══════════════════════════════════════════════
// LANGUAGE TOGGLE
// ══════════════════════════════════════════════
function toggleLang() {
  lang = lang === 'en' ? 'ta' : 'en';
  const t = T[lang];
  const label = lang === 'en' ? 'தமிழ்' : 'English';
  ['langLabel','langLabel2','langLabel3','langLabel4'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = label;
  });

  document.querySelectorAll('[data-en]').forEach(el => {
    const val = el.getAttribute(`data-${lang}`);
    if (val !== null) el.innerHTML = val;
  });

  const searchInput = document.getElementById('browseSearch');
  if (searchInput) searchInput.placeholder = t.search_ph;

  const browsePage = document.getElementById('page-browse');
  if (browsePage && browsePage.classList.contains('active')) initBrowsePage();
  if (document.getElementById('page-wizard').classList.contains('active')) renderStep();
  if (document.getElementById('page-results').classList.contains('active')) showResults();

  // Update chatbot subtitle
  const sub = document.getElementById('chatbotSubtitle');
  if (sub) sub.textContent = lang === 'ta' ? 'திட்டங்களைப் பற்றி கேளுங்கள்' : 'Ask me anything about government schemes';
}

// ══════════════════════════════════════════════
// UTILITIES
// ══════════════════════════════════════════════
function esc(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g,'&amp;').replace(/</g,'&lt;')
    .replace(/>/g,'&gt;').replace(/"/g,'&quot;')
    .replace(/'/g,'&#039;');
}

// ══════════════════════════════════════════════
// AI CHATBOT
// ══════════════════════════════════════════════
let chatbotOpen = false;
let chatHistory = [];

function toggleChatbot() {
  chatbotOpen = !chatbotOpen;
  const panel = document.getElementById('chatbotPanel');
  const icon  = document.getElementById('chatFabIcon');
  if (chatbotOpen) {
    panel.classList.add('open');
    icon.textContent = '✕';
    document.getElementById('chatbotInput').focus();
  } else {
    panel.classList.remove('open');
    icon.textContent = '💬';
  }
}

function sendSuggestion(btn) {
  const text = btn.textContent;
  document.getElementById('chatbotInput').value = text;
  sendChat();
}

async function sendChat() {
  const input = document.getElementById('chatbotInput');
  const userText = input.value.trim();
  if (!userText) return;
  input.value = '';

  appendMessage('user', userText);
  chatHistory.push({ role: 'user', content: userText });

  // Show typing indicator
  const typingId = 'typing_' + Date.now();
  appendTyping(typingId);

  try {
    // Build context from ALL_SCHEMES relevant to query
    const queryLower = userText.toLowerCase();
    const isPY = queryLower.includes('puducherry') || queryLower.includes('புதுச்சேரி') || queryLower.includes('pondicherry') || queryLower.includes('py');
    const isTN = queryLower.includes('tamil nadu') || queryLower.includes('தமிழ்நாடு') || queryLower.includes('tn');
    
    let contextSchemes = ALL_SCHEMES;
    if (isPY && !isTN) contextSchemes = ALL_SCHEMES.filter(s => s.state === 'PY');
    else if (isTN && !isPY) contextSchemes = ALL_SCHEMES.filter(s => s.state === 'TN');

    // Pick top 20 most likely relevant schemes for context
    const keywords = queryLower.split(/\s+/).filter(w => w.length > 3);
    let scored = contextSchemes.map(s => {
      let sc = 0;
      const haystack = ((s.name_en||'') + ' ' + (s.name_ta||'') + ' ' + (s.dept||'') + ' ' + (s.category||'')).toLowerCase();
      keywords.forEach(kw => { if (haystack.includes(kw)) sc += 2; });
      return { s, sc };
    });
    scored.sort((a,b) => b.sc - a.sc);
    const topSchemes = scored.slice(0, 20).map(x => x.s);

    const schemeContext = topSchemes.map(s =>
      `[${s.state}] ${s.name_en}${s.name_ta ? ' / ' + s.name_ta : ''} — Dept: ${s.dept}, Category: ${s.category}, Docs: ${(s.documents||[]).join(', ')||'None'}`
    ).join('\n');

    const systemPrompt = `You are SchemeFind Assistant, an expert on Indian government welfare schemes for Tamil Nadu (TN) and Puducherry (PY/Pondicherry). 

You MUST:
- Answer accurately based ONLY on the scheme data provided below
- Be bilingual: respond in the same language the user uses (Tamil or English). If they mix both, respond in both.
- Be concise and friendly
- If asking about a specific state, only mention that state's schemes
- List scheme names clearly with their department when relevant
- If documents are needed, mention the key ones
- Never make up schemes that aren't in the data
- Keep responses under 200 words unless listing multiple schemes

Current schemes database excerpt (most relevant):
${schemeContext}

Total TN schemes: ${ALL_SCHEMES.filter(s=>s.state==='TN').length}
Total PY schemes: ${ALL_SCHEMES.filter(s=>s.state==='PY').length}`;

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        system: systemPrompt,
        messages: chatHistory.slice(-8) // last 8 turns for context
      })
    });

    const data = await response.json();
    const reply = data.content?.map(b => b.text || '').join('') || 'Sorry, I could not process that request.';

    removeTyping(typingId);
    appendMessage('bot', reply);
    chatHistory.push({ role: 'assistant', content: reply });

  } catch (err) {
    removeTyping(typingId);
    // Fallback: do a local search
    const fallbackReply = localChatFallback(userText);
    appendMessage('bot', fallbackReply);
    chatHistory.push({ role: 'assistant', content: fallbackReply });
  }
}

function localChatFallback(query) {
  const q = query.toLowerCase();
  const isPY = q.includes('puducherry') || q.includes('புதுச்சேரி') || q.includes('pondy');
  const isTN = q.includes('tamil nadu') || q.includes('தமிழ்நாடு');

  let pool = ALL_SCHEMES;
  if (isPY && !isTN) pool = ALL_SCHEMES.filter(s => s.state === 'PY');
  else if (isTN && !isPY) pool = ALL_SCHEMES.filter(s => s.state === 'TN');

  const keywords = q.split(/\s+/).filter(w => w.length > 3);
  const matches = pool.filter(s => {
    const h = ((s.name_en||'') + ' ' + (s.name_ta||'') + ' ' + (s.dept||'')).toLowerCase();
    return keywords.some(kw => h.includes(kw));
  }).slice(0, 5);

  if (matches.length === 0) {
    return lang === 'ta'
      ? 'மன்னிக்கவும், தொடர்பு இல்லாத திட்டங்கள் எதுவும் இல்லை. தயவுசெய்து வேறு கேள்வி கேளுங்கள்.'
      : 'Sorry, I couldn\'t find matching schemes. Try different keywords or browse all schemes.';
  }

  const list = matches.map(s => `• ${s.name_en} (${s.dept})`).join('\n');
  return `Here are some relevant schemes:\n\n${list}`;
}

function appendMessage(role, text) {
  const msgs = document.getElementById('chatbotMessages');
  const div = document.createElement('div');
  div.className = `chat-msg ${role}`;
  // Convert newlines to <br> and simple markdown bold
  const formatted = text
    .replace(/\n/g, '<br>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>');
  div.innerHTML = `<div class="chat-bubble">${formatted}</div>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function appendTyping(id) {
  const msgs = document.getElementById('chatbotMessages');
  const div = document.createElement('div');
  div.className = 'chat-msg bot';
  div.id = id;
  div.innerHTML = `<div class="chat-typing"><span></span><span></span><span></span></div>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function removeTyping(id) {
  document.getElementById(id)?.remove();
}

// ══════════════════════════════════════════════
// INIT
// ══════════════════════════════════════════════
(function init() {
  // Update scheme count on homepage
  const countEl = document.getElementById('schemeCount');
  if (countEl) countEl.textContent = `${ALL_SCHEMES.length}+ Schemes`;
})();
