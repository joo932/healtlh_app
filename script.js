const MISSIONS = [
    "✋ 두 손바닥을 가슴 앞에 마주 대고, 손목이 펴지도록 아래로 천천히 내리며 10초 유지하기",
    "✊ 두 손을 앞으로 쭉 뻗은 후 주먹을 쥐고 안쪽으로 5번, 바깥쪽으로 5번 천천히 돌리기",
    "👇 한쪽 팔을 앞으로 뻗고, 반대 손으로 손가락 끝을 몸쪽으로 당겨 아래 방향으로 10초 늘려주기",
    "👆 한쪽 팔을 앞으로 뻗고, 손바닥이 앞을 보게 한 뒤 손가락을 몸쪽으로 당겨 10초 늘려주기",
    "🙌 양손의 손가락을 서로 교차해 깍지를 끼고, 손바닥이 앞을 향하도록 쭉 뻗으며 10초 유지하기",
    "🔄 깍지 낀 손을 힘을 빼고 부드럽게 물결 모양으로 치듯 움직이며 10초간 풀어주기",
    "🥋 양손을 가볍게 달걀 쥔 모양으로 만들고, 허공에 대고 털탈탈 10초 동안 힘 빼고 털어주기",
    "👍 양손 엄지손가락을 위로 세운 뒤, 엄지만 바깥쪽 방향으로 크게 5바퀴 돌려주기",
    "🧘 책상 위에 손등이 아래로 가도록 올려두고, 몸을 살짝 앞으로 숙여 손목 반대면을 5초간 늘리기",
    "🧱 벽이나 책상 측면에 손바닥을 대고 팔꿈치를 편 상태에서 몸을 반대로 돌려 10초 버티기",
    "🤏 엄지손가락 끝을 검지, 중지, 약지, 새끼손가락과 차례대로 강하게 맞부딪히며 손가락 깨우기",
    "✊ 두 손을 힘주어 꽉 쥐었다가 손가락을 쫙 펴는 '잼잼' 동작을 천천히 10회 반복하기"
];

const TODAY_KEY = (() => {
    const d = new Date();
    return `wrist-rest-${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
})();
const TOTAL_KEY = "wrist-rest-total";

let todayCount  = parseInt(localStorage.getItem(TODAY_KEY) || "0", 10);
let totalCount  = parseInt(localStorage.getItem(TOTAL_KEY)  || "0", 10);
let currentIndex = -1;
let missionActive = false;

const missionDisplay = document.getElementById("mission-display");
const missionText    = document.getElementById("mission-text");
const nextBtn        = document.getElementById("next-btn");
const completeBtn    = document.getElementById("complete-btn");
const todayEl        = document.getElementById("today-count");
const totalEl        = document.getElementById("total-count");

function renderCounters() {
    todayEl.textContent = todayCount + "개";
    totalEl.textContent = totalCount + "번";
}

function popAnimate(el) {
    el.classList.remove("pop");
    void el.offsetWidth;
    el.classList.add("pop");
    setTimeout(() => el.classList.remove("pop"), 250);
}

function setDisplayState(state, html) {
    missionDisplay.className = "mission-display state-" + state + " fade-in";
    missionDisplay.innerHTML = html;
    void missionDisplay.offsetWidth;
}

function showAllDone() {
    setDisplayState("all-done", `
        <span class="all-done-trophy">🏆</span>
        <p class="all-done-title">오늘 스트레칭 미션 완료!</p>
        <p class="all-done-sub">12개 미션을 모두 마쳤어요.<br>손목이 정말 고마워할 거예요!</p>
    `);
    nextBtn.disabled    = true;
    completeBtn.disabled = true;
    missionActive = false;
}

function handleDraw() {
    if (todayCount >= MISSIONS.length) return;

    let idx;
    do { idx = Math.floor(Math.random() * MISSIONS.length); }
    while (idx === currentIndex);
    currentIndex = idx;
    missionActive = true;

    setDisplayState("active", `<p id="mission-text" class="fade-in">${MISSIONS[idx]}</p>`);
    completeBtn.disabled = false;
}

function handleComplete() {
    if (!missionActive) return;
    missionActive = false;
    completeBtn.disabled = true;

    todayCount++;
    localStorage.setItem(TODAY_KEY, todayCount);
    renderCounters();
    popAnimate(todayEl);

    if (todayCount >= MISSIONS.length) {
        totalCount++;
        localStorage.setItem(TOTAL_KEY, totalCount);
        renderCounters();
        popAnimate(totalEl);
        showAllDone();
        return;
    }

    setDisplayState("done", `<p id="mission-text" class="mission-done-text fade-in">🎉 스트레칭 성공! 손목이 한결 가벼워졌어요. 잠시 후 새로운 미션을 뽑아보세요!</p>`);
}

nextBtn.addEventListener("click", handleDraw);
completeBtn.addEventListener("click", handleComplete);

renderCounters();

if (todayCount >= MISSIONS.length) {
    showAllDone();
}
