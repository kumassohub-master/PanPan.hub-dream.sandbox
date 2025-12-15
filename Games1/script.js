// --- グローバル変数 ---
const START_SCREEN = document.getElementById('startScreen');
const GENDER_SCREEN = document.getElementById('genderScreen');
const BOY_GAME_SCREEN = document.getElementById('boyGameScreen');
const GIRL_GAME_SCREEN = document.getElementById('girlGameScreen');
const BOY_SCORE_SCREEN = document.getElementById('boyScoreScreen');
const GIRL_SCORE_SCREEN = document.getElementById('girlScoreScreen');

const startButton = document.getElementById('startButton');
const backButton = document.getElementById('backButton');
const girlButton = document.getElementById('girlButton');
const boyButton = document.getElementById('boyButton');

// スコアとゲーム状態
let gameMode = '';
let boyAttempts = 0;
let boyStartTime = 0;
let boyGameRunning = false;
let girlDodgeCount = 0; 
let girlGameTimeLeft = 60;
let girlGameRunning = false;
let girlGameTimerInterval;
let dickMovementInterval; 

// ゲーム要素
const countdownDisplay = document.getElementById('countdownDisplay');
const boyAsshole = document.getElementById('girlAsshole');
const boyDick = document.getElementById('boyDick');
const boyAttemptsDisplay = document.getElementById('boyAttempts');

const girlGameTimerDisplay = document.getElementById('girlGameTimer');
const girlDickTarget = document.getElementById('boyDickTarget');
const girlAss = document.getElementById('girlAss');
const girlDodgeCountDisplay = document.getElementById('girlDodgeCount');


// --- 画面切り替え関数 ---
function showScreen(screen) {
    const allScreens = [START_SCREEN, GENDER_SCREEN, BOY_GAME_SCREEN, GIRL_GAME_SCREEN, BOY_SCORE_SCREEN, GIRL_SCORE_SCREEN];
    allScreens.forEach(s => s.classList.remove('active-screen'));
    screen.classList.add('active-screen');
}

function resetGame() {
    boyAttempts = 0;
    boyStartTime = 0;
    boyGameRunning = false;
    girlDodgeCount = 0;
    girlGameTimeLeft = 60;
    girlGameRunning = false;

    boyAttemptsDisplay.textContent = '間違えた回数: 0回';
    girlDodgeCountDisplay.textContent = '耐えれた回数: 0';
    girlGameTimerDisplay.textContent = '残り時間: 60.00秒';

    boyDick.style.bottom = '-100px'; 
    
    clearInterval(girlGameTimerInterval);
    clearInterval(dickMovementInterval);
}

// ===================================
// --- スタート画面の初期処理 ---
// ===================================
function initializeStartScreen() {
    setTimeout(() => {
        startButton.style.opacity = 1; 
    }, 1500); 
}

startButton.addEventListener('click', () => {
    resetGame();
    showScreen(GENDER_SCREEN);
});

// --- ナビゲーション処理 ---
backButton.addEventListener('click', () => {
    showScreen(START_SCREEN);
    initializeStartScreen();
});

girlButton.addEventListener('click', () => {
    gameMode = 'girl';
    showScreen(GIRL_GAME_SCREEN);
    startGirlGame();
});

boyButton.addEventListener('click', () => {
    gameMode = 'boy';
    showScreen(BOY_GAME_SCREEN);
    startCountdown();
});

document.getElementById('boyScoreBackButton').addEventListener('click', () => {
    showScreen(START_SCREEN);
    initializeStartScreen();
});

document.getElementById('girlScoreBackButton').addEventListener('click', () => {
    showScreen(START_SCREEN);
    initializeStartScreen();
});


// ===================================
// --- 最低な男の子ゲームロジック ---
// ===================================

function startCountdown() {
    let count = 3;
    countdownDisplay.textContent = count;
    
    const countdownInterval = setInterval(() => {
        count--;
        if (count > 0) {
            countdownDisplay.textContent = count;
        } else if (count === 0) {
            countdownDisplay.textContent = 'START!!!';
            clearInterval(countdownInterval);
            setTimeout(() => {
                countdownDisplay.textContent = '';
                startGameBoy();
            }, 500);
        }
    }, 1000);
}

function startGameBoy() {
    boyGameRunning = true;
    boyStartTime = Date.now();
    
    animateGirlAsshole();

    BOY_GAME_SCREEN.addEventListener('mousedown', handleBoyTap);
    BOY_GAME_SCREEN.addEventListener('touchstart', handleBoyTap);
}

function animateGirlAsshole() {
    const gameArea = BOY_GAME_SCREEN.getBoundingClientRect();
    const targetSize = boyAsshole.offsetWidth;

    function moveAsshole() {
        if (!boyGameRunning) return;

        const newX = Math.random() * (gameArea.width * 0.9 - targetSize) + gameArea.width * 0.05;
        const newY = Math.random() * (gameArea.height * 0.9 - targetSize) + gameArea.height * 0.05;

        boyAsshole.style.left = `${newX}px`;
        boyAsshole.style.top = `${newY}px`;
        
        // 移動間隔: ユーザー要求に合わせて350ミリ秒に設定
        setTimeout(moveAsshole, 350); 
    }

    moveAsshole();
}

function handleBoyTap(event) {
    if (!boyGameRunning) return;
    
    const clientX = event.clientX || event.touches[0].clientX;
    const clientY = event.clientY || event.touches[0].clientY;

    boyDick.style.bottom = '100px'; 
    
    const assholeRect = boyAsshole.getBoundingClientRect();

    const isHit = clientX > assholeRect.left && 
                  clientX < assholeRect.right && 
                  clientY > assholeRect.top && 
                  clientY < assholeRect.bottom;

    if (isHit) {
        boyGameRunning = false;
        const finalTime = ((Date.now() - boyStartTime) / 1000).toFixed(2);
        showBoyScore(finalTime, boyAttempts);
        
        boyDick.style.bottom = '0'; 
        
    } else {
        boyAttempts++;
        boyAttemptsDisplay.textContent = `間違えた回数: ${boyAttempts}回`;
    }

    setTimeout(() => {
        boyDick.style.bottom = '-100px'; 
    }, 100);
    
    event.preventDefault();
}


function showBoyScore(time, attempts) {
    document.getElementById('boyFinalTime').textContent = `${time}秒`;
    document.getElementById('boyFinalAttempts').textContent = `${attempts}回`;
    showScreen(BOY_SCORE_SCREEN);
    BOY_GAME_SCREEN.removeEventListener('mousedown', handleBoyTap);
    BOY_GAME_SCREEN.removeEventListener('touchstart', handleBoyTap);
}


// ===================================
// --- 最低な女の子ゲームロジック --- (瞬間移動 + ケツ追尾)
// ===================================

function startGirlGame() {
    girlGameRunning = true;
    girlDodgeCount = 0;
    girlGameTimeLeft = 60;
    girlGameTimerDisplay.textContent = `残り時間: ${girlGameTimeLeft.toFixed(2)}秒`;
    girlDodgeCountDisplay.textContent = '耐えれた回数: 0';

    makeDraggable(girlAss);

    girlDickTarget.style.left = '50%';
    girlDickTarget.style.top = '0';
    girlDickTarget.style.transform = 'translate(-50%) rotate(0deg)';

    // アレの瞬間移動を開始
    startDickMovement(); 

    // タイマー開始
    girlGameTimerInterval = setInterval(() => {
        girlGameTimeLeft -= 0.01;
        if (girlGameTimeLeft <= 0) {
            endGirlGame();
        }
        girlGameTimerDisplay.textContent = `残り時間: ${girlGameTimeLeft.toFixed(2)}秒`;
    }, 10);
}

function makeDraggable(element) {
    let active = false;
    let currentX;
    let currentY;
    let initialX;
    let initialY;
    let xOffset = 0;
    let yOffset = 0;

    const gameContainer = element.parentElement;

    function dragStart(e) {
        if (!girlGameRunning) return;
        
        if (e.type === "touchstart") {
            initialX = e.touches[0].clientX - xOffset;
            initialY = e.touches[0].clientY - yOffset;
        } else {
            initialX = e.clientX - xOffset;
            initialY = e.clientY - yOffset;
        }

        active = true;
    }

    function dragEnd(e) {
        if (!girlGameRunning) return;
        initialX = currentX;
        initialY = currentY;
        active = false;
    }

    function drag(e) {
        if (!girlGameRunning || !active) return;
        
        e.preventDefault();

        if (e.type === "touchmove") {
            currentX = e.touches[0].clientX - initialX;
            currentY = e.touches[0].clientY - initialY;
        } else {
            currentX = e.clientX - initialX;
            currentY = e.clientY - initialY;
        }

        xOffset = currentX;
        yOffset = currentY;

        setTranslate(currentX, currentY, element);
    }

    function setTranslate(xPos, yPos, el) {
        el.style.transform = `translate3d(${xPos}px, ${yPos}px, 0)`;
    }

    gameContainer.addEventListener("touchstart", dragStart, false);
    gameContainer.addEventListener("touchend", dragEnd, false);
    gameContainer.addEventListener("touchmove", drag, false);

    gameContainer.addEventListener("mousedown", dragStart, false);
    gameContainer.addEventListener("mouseup", dragEnd, false);
    gameContainer.addEventListener("mousemove", drag, false);
}


function startDickMovement() {
    function moveDickInstantly() {
        if (!girlGameRunning) return;
        
        // 瞬間移動の前に、前回の位置で衝突判定を行い、避けきれたかチェックする
        checkGirlGameCollision();

        const gameArea = GIRL_GAME_SCREEN.getBoundingClientRect();
        const dickSize = girlDickTarget.offsetWidth;
        const assRect = girlAss.getBoundingClientRect(); 

        // ケツの移動で適用されたtranslate3dの値を取得 (ドラッグ中の正確な位置)
        const style = window.getComputedStyle(girlAss);
        const matrix = new DOMMatrixReadOnly(style.transform);
        
        // ケツの現在の中心座標を計算 (アレのターゲット位置)
        const assCenterX = assRect.left + assRect.width / 2 + matrix.m41;
        const assCenterY = assRect.top + assRect.height / 2 + matrix.m42;
        
        // --- 新しいターゲット位置を計算 (ケツ狙い) ---
        let targetX = assCenterX - dickSize / 2; 
        let targetY = assCenterY - dickSize / 2; 
        
        // ケツの「周り」を狙うようにブレ幅を追加 (±100px程度の範囲)
        const randomOffsetX = (Math.random() - 0.5) * 200; 
        const randomOffsetY = (Math.random() - 0.5) * 200; 
        
        targetX += randomOffsetX;
        targetY += randomOffsetY;

        // 画面端でクリップ (画面外に出ないようにする)
        targetX = Math.max(0, Math.min(gameArea.width - dickSize, targetX));
        targetY = Math.max(0, Math.min(gameArea.height - dickSize, targetY));


        // --- 瞬間移動実行 ---
        girlDickTarget.style.left = `${targetX}px`;
        girlDickTarget.style.top = `${targetY}px`;
        girlDickTarget.style.transform = `rotate(${Math.random() * 60 - 30}deg)`; 
    }
    
    moveDickInstantly();
    
    // 瞬間移動間隔: ユーザー要求に合わせて350ミリ秒に設定
    dickMovementInterval = setInterval(moveDickInstantly, 350); 
}

function checkGirlGameCollision() {
    if (!girlGameRunning) return;
    
    // この関数は瞬間移動のタイミングで実行される

    const assRect = girlAss.getBoundingClientRect();
    const dickRect = girlDickTarget.getBoundingClientRect();

    const style = window.getComputedStyle(girlAss);
    const matrix = new DOMMatrixReadOnly(style.transform);
    const assCurrentX = matrix.m41;
    const assCurrentY = matrix.m42;
    
    const assAbsLeft = assRect.left + assCurrentX;
    const assAbsRight = assRect.right + assCurrentX;
    const assAbsTop = assRect.top + assCurrentY;
    const assAbsBottom = assRect.bottom + assCurrentY;
    
    // 衝突判定 (アレとケツが重なっているか)
    const collision = !(dickRect.right < assAbsLeft || 
                        dickRect.left > assAbsRight || 
                        dickRect.bottom < assAbsTop || 
                        dickRect.top > assAbsBottom);

    if (!collision) {
        // 衝突がなかった、つまり**避けきれた**！
        girlDodgeCount++;
        girlDodgeCountDisplay.textContent = `耐えれた回数: ${girlDodgeCount}`;
        
        girlAss.style.boxShadow = '0 0 50px white';
        setTimeout(() => {
            girlAss.style.boxShadow = '0 0 30px #ff69b4';
        }, 100);
        
    } else {
        // 衝突した、つまり**刺された**！ 
        girlAss.style.boxShadow = '0 0 50px red';
        setTimeout(() => {
            girlAss.style.boxShadow = '0 0 30px #ff69b4';
        }, 100);
    }
}


function endGirlGame() {
    girlGameRunning = false;
    clearInterval(girlGameTimerInterval);
    clearInterval(dickMovementInterval); 
    showGirlScore(girlDodgeCount);
}

function showGirlScore(dodges) {
    document.getElementById('girlFinalDodges').textContent = dodges;
    showScreen(GIRL_SCORE_SCREEN);
}


// --- 初期画面表示 ---
document.addEventListener('DOMContentLoaded', () => {
    showScreen(START_SCREEN);
    initializeStartScreen();
});