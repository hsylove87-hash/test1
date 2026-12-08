import { CONDITIONS, DURATIONS, GOALS, generateRoutine } from './routines.js';

const STORAGE_KEY = 'condition_workout_app_v1';

function getTodayKey() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatKoreanDate(date = new Date()) {
  const weekdays = ['일', '월', '화', '수', '목', '금', '토'];
  return `${date.getMonth() + 1}월 ${date.getDate()}일 ${weekdays[date.getDay()]}요일`;
}

function formatCurrentTime(date = new Date()) {
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes} 기록`;
}

function loadPersistedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed.dateKey !== getTodayKey()) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function savePersistedState(state) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        dateKey: getTodayKey(),
        condition: state.condition,
        duration: state.duration,
        goal: state.goal,
        checkedIds: Array.from(state.checkedIds),
        completion: state.completion
      })
    );
  } catch {
    // localStorage 접근 불가 환경에서도 앱 동작 유지
  }
}

const persisted = loadPersistedState();

const state = {
  condition: CONDITIONS.some((c) => c.id === persisted?.condition) ? persisted.condition : 'normal',
  duration: DURATIONS.some((d) => d.id === persisted?.duration) ? persisted.duration : 60,
  goal: GOALS.some((g) => g.id === persisted?.goal) ? persisted.goal : 'stretching',
  checkedIds: new Set(persisted?.checkedIds || []),
  completion: persisted?.completion || null
};

const els = {
  todayDate: document.getElementById('todayDate'),
  headerStatusBadge: document.getElementById('headerStatusBadge'),
  headerStatusText: document.getElementById('headerStatusText'),
  completionBanner: document.getElementById('completionBanner'),
  completionTimeTag: document.getElementById('completionTimeTag'),
  completionSummary: document.getElementById('completionSummary'),
  resetCompletionBtn: document.getElementById('resetCompletionBtn'),
  conditionGroup: document.getElementById('conditionGroup'),
  durationGroup: document.getElementById('durationGroup'),
  goalGroup: document.getElementById('goalGroup'),
  conditionHint: document.getElementById('conditionHint'),
  durationHint: document.getElementById('durationHint'),
  goalHint: document.getElementById('goalHint'),
  summaryConditionChip: document.getElementById('summaryConditionChip'),
  summaryDurationChip: document.getElementById('summaryDurationChip'),
  summaryIntensityChip: document.getElementById('summaryIntensityChip'),
  routineTitle: document.getElementById('routineTitle'),
  cardProgressText: document.getElementById('cardProgressText'),
  routineAdvice: document.getElementById('routineAdvice'),
  routineCards: document.getElementById('routineCards'),
  completeWorkoutBtn: document.getElementById('completeWorkoutBtn'),
  completeBtnLabel: document.getElementById('completeBtnLabel')
};

function renderOptionButtons(container, items, selectedValue, onSelect, renderLabel) {
  container.innerHTML = '';
  items.forEach((item) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'option-btn';
    btn.setAttribute('role', 'radio');
    btn.setAttribute('aria-checked', String(item.id === selectedValue));
    btn.dataset.value = String(item.id);
    btn.innerHTML = renderLabel(item);
    btn.addEventListener('click', () => onSelect(item.id));
    container.appendChild(btn);
  });
}

function renderSelectors() {
  renderOptionButtons(
    els.conditionGroup,
    CONDITIONS,
    state.condition,
    (value) => {
      state.condition = value;
      savePersistedState(state);
      renderApp();
    },
    (item) => `<span class="option-emoji" aria-hidden="true">${item.emoji}</span><span>${item.label}</span>`
  );

  renderOptionButtons(
    els.durationGroup,
    DURATIONS,
    state.duration,
    (value) => {
      state.duration = value;
      savePersistedState(state);
      renderApp();
    },
    (item) => `<span>${item.label}</span>`
  );

  renderOptionButtons(
    els.goalGroup,
    GOALS,
    state.goal,
    (value) => {
      state.goal = value;
      savePersistedState(state);
      renderApp();
    },
    (item) => `<span class="option-emoji" aria-hidden="true">${item.icon}</span><span>${item.label}</span>`
  );

  const selectedCondition = CONDITIONS.find((c) => c.id === state.condition);
  const selectedDuration = DURATIONS.find((d) => d.id === state.duration);
  const selectedGoal = GOALS.find((g) => g.id === state.goal);

  els.conditionHint.textContent = selectedCondition?.subtitle || '';
  els.durationHint.textContent = selectedDuration?.subtitle || '';
  els.goalHint.textContent = selectedGoal?.focus || '';
}

function createExerciseCard(exercise, index) {
  const isChecked = state.checkedIds.has(exercise.id);

  const card = document.createElement('article');
  card.className = `exercise-card${isChecked ? ' is-checked' : ''}`;
  card.style.animationDelay = `${index * 45}ms`;

  const stepNum = String(exercise.order).padStart(2, '0');

  card.innerHTML = `
    <div class="card-top">
      <div class="card-step-wrap">
        <span class="step-badge">${stepNum}</span>
        <span class="area-tag">${exercise.area}</span>
      </div>
      <button
        type="button"
        class="card-check-btn${isChecked ? ' is-checked' : ''}"
        aria-pressed="${isChecked}"
        aria-label="${exercise.name} 완료 체크"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M20 6 9 17l-5-5" />
        </svg>
        <span>${isChecked ? '완료' : '체크'}</span>
      </button>
    </div>

    <h3 class="exercise-name">${exercise.name}</h3>

    <div class="exercise-metrics">
      <div class="metric-box">
        <span class="metric-label">운동 시간</span>
        <span class="metric-value">${exercise.durationText}</span>
      </div>
      <div class="metric-box">
        <span class="metric-label">반복 횟수</span>
        <span class="metric-value">${exercise.reps}</span>
      </div>
    </div>

    <p class="exercise-desc">${exercise.description}</p>
  `;

  const checkBtn = card.querySelector('.card-check-btn');
  checkBtn.addEventListener('click', () => {
    if (state.checkedIds.has(exercise.id)) {
      state.checkedIds.delete(exercise.id);
    } else {
      state.checkedIds.add(exercise.id);
    }
    savePersistedState(state);
    renderRoutine();
  });

  return card;
}

function renderRoutine() {
  const routine = generateRoutine(state.condition, state.duration, state.goal);

  els.summaryConditionChip.className = `meta-chip ${routine.conditionMeta.badgeClass}`;
  els.summaryConditionChip.textContent = `${routine.conditionMeta.emoji} 컨디션 ${routine.conditionMeta.label}`;
  els.summaryDurationChip.textContent = `⏱ ${routine.durationLabel}`;
  els.summaryIntensityChip.textContent = routine.intensityLabel;

  els.routineTitle.textContent = routine.title;
  els.routineAdvice.textContent = routine.conditionMeta.advice;

  const doneCount = routine.exercises.filter((ex) => state.checkedIds.has(ex.id)).length;
  els.cardProgressText.textContent = `${doneCount} / ${routine.exercises.length} 완료`;

  els.routineCards.innerHTML = '';
  routine.exercises.forEach((exercise, idx) => {
    els.routineCards.appendChild(createExerciseCard(exercise, idx));
  });
}

function renderCompletionUI() {
  const isCompleted = Boolean(state.completion);
  const currentKey = `${state.condition}-${state.duration}-${state.goal}`;
  const isSameRoutine = state.completion?.routineKey === currentKey;

  if (isCompleted) {
    els.headerStatusBadge.classList.remove('is-pending');
    els.headerStatusBadge.classList.add('is-done');
    els.headerStatusText.textContent = '오늘 운동 완료';

    els.completionBanner.classList.remove('hidden');
    els.completionTimeTag.textContent = state.completion.timeLabel;
    els.completionSummary.textContent = `${state.completion.routineTitle} (컨디션: ${state.completion.conditionLabel})을 마쳤어요.`;

    els.completeWorkoutBtn.classList.add('is-done');
    els.completeBtnLabel.textContent = isSameRoutine
      ? '오늘 운동 완료!'
      : '이 루틴으로 완료 기록 변경';
  } else {
    els.headerStatusBadge.classList.remove('is-done');
    els.headerStatusBadge.classList.add('is-pending');
    els.headerStatusText.textContent = '오늘 운동 전';

    els.completionBanner.classList.add('hidden');
    els.completeWorkoutBtn.classList.remove('is-done');
    els.completeBtnLabel.textContent = '오늘 운동 완료하기';
  }
}

function handleCompleteWorkout() {
  const routine = generateRoutine(state.condition, state.duration, state.goal);

  // 현재 루틴의 모든 운동 카드를 체크 상태로 반영
  routine.exercises.forEach((ex) => state.checkedIds.add(ex.id));

  state.completion = {
    routineKey: `${state.condition}-${state.duration}-${state.goal}`,
    routineTitle: routine.title,
    conditionLabel: routine.conditionMeta.label,
    timeLabel: formatCurrentTime(new Date())
  };

  savePersistedState(state);
  renderRoutine();
  renderCompletionUI();

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function handleResetCompletion() {
  state.completion = null;
  savePersistedState(state);
  renderCompletionUI();
}

function renderApp() {
  els.todayDate.textContent = formatKoreanDate(new Date());
  renderSelectors();
  renderRoutine();
  renderCompletionUI();
}

els.completeWorkoutBtn.addEventListener('click', handleCompleteWorkout);
els.resetCompletionBtn.addEventListener('click', handleResetCompletion);

renderApp();
