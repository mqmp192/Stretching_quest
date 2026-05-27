// 1. 요청하신 10가지 스트레칭 액션을 한눈에 쏙 들어오도록 친근하게 요약한 미션 배열
const stretchMissions = [
    "🙆‍♂️ 목을 천천히 크게 360도 돌려주기! (10초)",
    "🔄 굳어있던 어깨 앞뒤로 시원하게 돌리기! (15초)",
    "🙌 두 팔 하늘 높이 기지개 쭉 켜기!",
    "🧘 상체 숙여서 발끝 터치 터치!",
    "🪑 발목 잡고 상체 앞뒤로 천천히 흔들기! (20초)",
    "✨ 의자 끝에 앉아 등 뒤 깍지 끼고 가슴 들기!",
    "👐 팔 정면으로 뻗고 손가락 몸 쪽으로 당기기!",
    "🤷‍♂️ 어깨 귀까지 쭉 올렸다가 탁! 내려놓기 10회",
    "👤 손가락으로 턱 밀어 목 뒷근육 늘리기! (20초)",
    "🕊️ 날개뼈끼리 마주 보듯 가슴 활짝 열어주기!"
];

// 2. HTML 요소를 자바스크립트 변수로 매핑
const missionText = document.getElementById("mission-text");
const nextBtn = document.getElementById("next-btn");
const completeBtn = document.getElementById("complete-btn");
const countNumber = document.getElementById("count-number");

// 3. 앱 내 상태 변수 설정 (완료 횟수 및 중복 방지 변수)
let completionCount = 0;
let lastMissionIndex = -1; // 바로 직전에 뽑힌 미션을 저장해 똑같은 미션이 연속으로 나오지 않게 제어합니다.

// 4. '새 미션 받기 ✨' 기능 함수
function generateRandomMission() {
    // 가이드용 흐린 스타일(placeholder-text)을 제거하여 본문 글씨를 선명하게 만듭니다.
    missionText.classList.remove("placeholder-text");

    let randomIndex;
    
    // 직전에 나왔던 인덱스와 겹치지 않는 새로운 랜덤 번호가 나올 때까지 반복하여 추출합니다.
    do {
        randomIndex = Math.floor(Math.random() * stretchMissions.length);
    } while (randomIndex === lastMissionIndex);

    // 새롭게 확정된 번호를 변수에 기록하고 화면에 텍스트를 뿌려줍니다.
    lastMissionIndex = randomIndex;
    missionText.innerText = stretchMissions[randomIndex];

    // 새로운 미션이 로드되었으므로 '미션 완료!' 버튼을 누를 수 있도록 잠금을 풉니다.
    completeBtn.disabled = false;
}

// 5. '미션 완료! 🎉' 기능 함수
function finishMission() {
    // 완료 카운트를 1 올리고 화면의 스코어판을 갱신합니다.
    completionCount++;
    countNumber.innerText = completionCount;

    // 미션이 완료 처리되었으므로 새로운 미션을 다시 받기 전까지 완료 버튼을 잠급니다.
    completeBtn.disabled = true;
    
    // 이용자에게 상쾌한 피드백을 전달하는 성취감 증진 문구를 제공합니다.
    missionText.innerText = "🍃 완벽해요! 몸에 맑은 에너지가 채워졌습니다. 리프레시 성공!";
    missionText.classList.add("placeholder-text");
}

// 6. 각 조작 버튼을 마우스로 클릭했을 때 위의 기능들이 실행되도록 연결(이벤트 리스너)해줍니다.
nextBtn.addEventListener("click", generateRandomMission);
completeBtn.addEventListener("click", finishMission);