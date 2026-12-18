// ==================== SLIDE 2: 6 ACADEMIC SUBJECTS ====================
// Cara mengisi: ubah name, score, insight, detail, dan focus pada setiap objek di bawah ini
const subjects = [
  {
    num: '01',
    name: 'SOFTWARE ENGINEERING ',
    score: 'A',
    insight: 'Understanding the software development.',
    focus: 'Create simple websites, UI/UX design, and databases. Understand the software development life cycle and project management.',
    detail: 'Learn how to build simple websites, UI/UX design, and databases. Understand the software development life cycle and project management.'
  },
  {
    num: '02',
    name: 'English Language',
    score: 'A',
    insight: 'Improving communication skills and understanding of literary texts.',
    focus: 'Grammar, vocabulary, and reading comprehension.',
    detail: 'Learn grammar, vocabulary, and reading comprehension. Practice writing essays and analyzing literary works.'
  },
  {
    num: '03',
    name: 'Arabic Language',
    score: 'A',
    insight: 'Learning the Arabic language and its cultural context.',
    focus: 'Reading, writing, speaking, and listening skills in Arabic.',
    detail: 'Develop proficiency in Arabic language through immersive learning experiences.'
  },
  {
    num: '04',
    name: 'Aqidah Akhlak',
    score: 'A',
    insight: 'Understanding the principles of Islamic beliefs and ethics.',
    focus: 'Key concepts in Aqidah and Akhlak.',
    detail: 'Learn about the fundamentals of Islamic creed and moral values.'
  },
  {
    num: '05',
    name: 'Al-Qur\'an Hadits',
    score: 'A',
    insight: 'Understanding the teachings of the Quran and Hadith.',
    focus: 'Key verses and authentic hadiths.',
    detail: 'Learn about the fundamental teachings of the Quran and authentic hadiths.'
  },
  {
    num: '06',
    name: 'Informatics',
    score: 'A',
    insight: 'Gaining knowledge in computer science and information technology.',
    focus: 'Google Docs, Google Slides, and Google Sheets.',
    detail: 'Learn how to use these tools effectively for academic and professional purposes.'
  }
];

let selectedSubjectIndex = 0;
const subjectsGrid = document.getElementById('subjectsGrid');
const previewTitle = document.getElementById('previewTitle');
const previewScore = document.getElementById('previewScore');
const previewDesc = document.getElementById('previewDesc');
const previewMeta = document.getElementById('previewMeta');
const openAcademicModalBtn = document.getElementById('openAcademicModalBtn');

// Modal Elements
const infoModal = document.getElementById('infoModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalBadge = document.getElementById('modalBadge');
const modalTitle = document.getElementById('modalTitle');
const modalHighlight = document.getElementById('modalHighlight');
const modalBody = document.getElementById('modalBody');
const modalNotes = document.getElementById('modalNotes');

function openModal({ badge, title, highlight, body, notes }) {
  modalBadge.textContent = badge;
  modalTitle.textContent = title;
  modalHighlight.textContent = highlight;
  modalBody.textContent = body;
  modalNotes.innerHTML = notes.map(n => `<div>• ${n}</div>`).join('');
  infoModal.classList.add('show');
  infoModal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  infoModal.classList.remove('show');
  infoModal.setAttribute('aria-hidden', 'true');
}

closeModalBtn.addEventListener('click', closeModal);
infoModal.addEventListener('click', (e) => {
  if (e.target === infoModal) closeModal();
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && infoModal.classList.contains('show')) {
    closeModal();
  }
});

function updateAcademicPreview(index) {
  selectedSubjectIndex = index;
  const item = subjects[index];

  document.querySelectorAll('.subject-card').forEach((card, idx) => {
    card.classList.toggle('selected', idx === index);
  });

  previewTitle.textContent = `${item.num} — ${item.name}`;
  previewScore.textContent = item.score;
  previewDesc.textContent = item.detail;
  previewMeta.innerHTML = `
    <span>Focus: ${item.focus}</span>
    <span>Insight: ${item.insight}</span>
  `;
}

subjects.forEach((item, index) => {
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'subject-card' + (index === 0 ? ' selected' : '');
  card.innerHTML = `
    <span class="num">${item.num}</span>
    <div>
      <h3>${item.name}</h3>
      <div class="score">${item.score}</div>
    </div>
    <div class="insight">${item.insight}</div>
  `;

  card.addEventListener('click', () => {
    updateAcademicPreview(index);
    openModal({
      badge: `ACADEMIC REPORT • ${item.num}`,
      title: item.name,
      highlight: `Score: ${item.score}`,
      body: item.detail,
      notes: [`Focus: ${item.focus}`, `Short Insight: ${item.insight}`]
    });
  });

  subjectsGrid.appendChild(card);
});

updateAcademicPreview(0);

openAcademicModalBtn.addEventListener('click', () => {
  const item = subjects[selectedSubjectIndex];
  openModal({
    badge: `ACADEMIC REPORT • ${item.num}`,
    title: item.name,
    highlight: `Score: ${item.score}`,
    body: item.detail,
    notes: [`Focus: ${item.focus}`, `Short Insight: ${item.insight}`]
  });
});

// ==================== SLIDE 3: TECHNICAL LEARNING ====================
// Firebase & Hosting removed
const skillsData = [
  {
    name: 'CMD',
    level: 'Command Line Interface',
    desc: 'Navigating directories, managing files, and running essential Windows shell commands.',
    notes: ['Basic commands: cd, dir, mkdir, cls', 'Hands-on terminal practice']
  },
  {
    name: 'PowerShell',
    level: 'Scripting & Shell',
    desc: 'Running structured commands and basic automation scripts in PowerShell.',
    notes: ['Command pipelines & script execution', 'Faster system workflows']
  },
  {
    name: 'HTML',
    level: 'Markup & Structure',
    desc: 'Building semantic page layouts, sections, forms, and structured content.',
    notes: ['Semantic tags & clean document structure', 'Foundation of every web page']
  },
  {
    name: 'CSS',
    level: 'Styling & Responsive UI',
    desc: 'Designing visual themes, CSS Grid, Flexbox, gradients, and responsive layouts.',
    notes: ['Custom properties, transitions, & media queries', 'Adapted for desktop and mobile screens']
  },
  {
    name: 'JavaScript',
    level: 'Interactive Scripting',
    desc: 'Adding interactivity, slide navigation, DOM updates, and modal dialogs.',
    notes: ['DOM manipulation & event listeners', 'Dynamic UI behavior']
  },
  {
    name: 'PHP',
    level: 'Server-Side Scripting',
    desc: 'Handling server-side logic, form processing, and connecting web pages to databases.',
    notes: ['Backend request handling', 'Database integration practice']
  },
  {
    name: 'Database',
    level: 'Data Fundamentals',
    desc: 'Understanding tables, relationships, and how application data is structured.',
    notes: ['Structured data & table relationships', 'Core concepts for data-driven apps']
  },
  {
    name: 'MySQL',
    level: 'Relational Database',
    desc: 'Writing basic SQL queries to create, read, update, and delete records.',
    notes: ['CRUD operations & SQL queries', 'Relational data management']
  }
];

let selectedSkillIndex = 0;
const skillsList = document.getElementById('skillsList');
const techPreviewTitle = document.getElementById('techPreviewTitle');
const techPreviewLevel = document.getElementById('techPreviewLevel');
const techPreviewDesc = document.getElementById('techPreviewDesc');
const openTechModalBtn = document.getElementById('openTechModalBtn');

function updateTechPreview(index) {
  selectedSkillIndex = index;
  const skill = skillsData[index];
  document.querySelectorAll('.skill-item-btn').forEach((btn, idx) => {
    btn.classList.toggle('selected', idx === index);
  });
  techPreviewTitle.textContent = skill.name;
  techPreviewLevel.textContent = skill.level;
  techPreviewDesc.textContent = skill.desc;
}

skillsData.forEach((skill, index) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'skill-item-btn' + (index === 0 ? ' selected' : '');
  btn.innerHTML = `
    <span>${skill.name}</span>
    <span class="skill-code-pill">&lt;/&gt;</span>
  `;

  btn.addEventListener('click', () => {
    updateTechPreview(index);
    openModal({
      badge: 'TECHNICAL LEARNING',
      title: skill.name,
      highlight: skill.level,
      body: skill.desc,
      notes: skill.notes
    });
  });

  skillsList.appendChild(btn);
});

updateTechPreview(0);

openTechModalBtn.addEventListener('click', () => {
  const skill = skillsData[selectedSkillIndex];
  openModal({
    badge: 'TECHNICAL LEARNING',
    title: skill.name,
    highlight: skill.level,
    body: skill.desc,
    notes: skill.notes
  });
});

// ==================== SLIDE 4: WORSHIP REPORT ====================
// Cara ganti persentase: ubah angka pada `value` di `worshipData`
// Cara ganti sunnah prayer: ubah `sunnahCount` dan `sunnahNote` di bawah ini
const worshipData = [
  { label: 'SUBUH', value: 85 },
  { label: 'ZUHUR', value: 87 },
  { label: 'ASAR', value: 88 },
  { label: 'MAGRIB', value: 90 },
  { label: 'ISYA', value: 89 }
];

const sunnahCount = '5×';
const sunnahNote = 'Average of 5 sunnah prayers per day';

document.getElementById('sunnahNumber').textContent = sunnahCount;
document.getElementById('sunnahDesc').textContent = sunnahNote;

const barsContainer = document.getElementById('barsContainer');
worshipData.forEach(item => {
  const row = document.createElement('div');
  row.className = 'bar-row';
  row.innerHTML = `
    <div class="bar-header">
      <span>${item.label}</span>
      <span>${item.value}%</span>
    </div>
    <div class="bar-track">
      <div class="bar-fill" data-target="${item.value}"></div>
    </div>
  `;
  barsContainer.appendChild(row);
});

function animateBars(active) {
  document.querySelectorAll('.bar-fill').forEach(bar => {
    const target = Number(bar.dataset.target);
    bar.style.width = active ? `${target}%` : '0%';
  });
}

// ==================== SLIDE 6: BEYOND THE CLASSROOM ====================
const classroomActivities = [
  {
    num: '01',
    title: 'Alhidayah Berdaya',
    subtitle: 'empowered for the community',
    desc: 'In this program, we learn how we can empower our surrounding community by assisting UMKM located near the school.',
    notes: ['Event category: AIS Experience', 'Edit description in script.js']
  },
  {
    num: '02',
    title: 'Alhidayah Menyapa',
    subtitle: 'Social & Outreach Program',
    desc: 'In this program, we learn how to engage with our community through various social and outreach initiatives.',
    notes: ['Event category: AIS Experience', 'Edit description in script.js']
  },
  {
    num: '03',
    title: 'Alhidayah Cooking',
    subtitle: 'Culinary & Teamwork',
    desc: 'In this program, we learn how to prepare delicious meals while working collaboratively with our peers.',
    notes: ['Event category: AIS Experience', 'Edit description in script.js']
  },
  {
    num: '04',
    title: 'Booktalk',
    subtitle: 'Reading & Discussion',
    desc: 'In this program, we learn how to discuss books and share our thoughts and reflections.',
    notes: ['Event category: AIS Experience', 'Edit description in script.js']
  },
  {
    num: '05',
    title: 'Mission Impossible',
    subtitle: 'Team Challenge & Problem Solving',
    desc: 'In this program, we learn how to work together to overcome challenges and solve problems.',
    notes: ['Event category: AIS Experience', 'Edit description in script.js']
  },
  {
    num: '06',
    title: 'Coconut Cup',
    subtitle: 'Sports & Competition',
    desc: 'In this program, we learn how to participate in sports events and competitions.',
    notes: ['Event category: AIS Experience', 'Edit description in script.js']
  }
];

const activitiesPills = document.getElementById('activitiesPills');
if (activitiesPills) {
  classroomActivities.forEach(act => {
    const pill = document.createElement('button');
    pill.type = 'button';
    pill.className = 'activity-pill';
    pill.style.width = '100%';
    pill.style.textAlign = 'left';
    pill.style.cursor = 'pointer';
    pill.innerHTML = `<span>${act.num}</span> ${act.title}`;

    pill.addEventListener('click', () => {
      openModal({
        badge: `BEYOND THE CLASSROOM • ${act.num}`,
        title: act.title,
        highlight: act.subtitle,
        body: act.desc,
        notes: act.notes
      });
    });

    activitiesPills.appendChild(pill);
  });
}

// ==================== SLIDE NAVIGATION ====================
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;
const pageIndicator = document.getElementById('pageIndicator');
let currentSlide = 0;

function goToSlide(index) {
  if (index < 0 || index >= totalSlides) return;
  currentSlide = index;

  slides.forEach((slide, i) => {
    slide.classList.remove('active', 'prev');
    if (i === currentSlide) {
      slide.classList.add('active');
    } else if (i < currentSlide) {
      slide.classList.add('prev');
    }
  });

  const currentStr = String(currentSlide + 1).padStart(2, '0');
  const totalStr = String(totalSlides).padStart(2, '0');
  pageIndicator.innerHTML = `${currentStr} <span>/ ${totalStr}</span>`;

  animateBars(currentSlide === 3);
}

document.getElementById('nextBtn').addEventListener('click', () => goToSlide(currentSlide + 1));
document.getElementById('prevBtn').addEventListener('click', () => goToSlide(currentSlide - 1));
document.getElementById('restartBtn').addEventListener('click', () => goToSlide(0));

document.getElementById('fullscreenBtn').addEventListener('click', () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(() => {});
  } else {
    document.exitFullscreen();
  }
});

window.addEventListener('keydown', (e) => {
  if (infoModal.classList.contains('show')) return;
  if (e.key === 'ArrowRight' || e.key === ' ') {
    goToSlide(currentSlide + 1);
  } else if (e.key === 'ArrowLeft') {
    goToSlide(currentSlide - 1);
  }
});

let touchStartX = 0;
window.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
});
window.addEventListener('touchend', (e) => {
  const diff = e.changedTouches[0].screenX - touchStartX;
  if (diff < -50) goToSlide(currentSlide + 1);
  if (diff > 50) goToSlide(currentSlide - 1);
});